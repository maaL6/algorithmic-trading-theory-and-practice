// Bốn thuật toán ứng viên đi qua các bước của Hình 02. Lợi suất mỗi phiên = lợi thế + nhiễu 1%.
// Cỡ lệnh giữ nguyên nên lãi lỗ cộng dồn, không nhân lên. Mọi con số là giả định của bài. Chữ nằm ở chu.js.
import { normal, rng } from '../../core/rng.js';
import { maxDrawdown } from '../../core/stats.js';
import { TA } from './chu.js';

export const NAM = 250, TRONG = 350, NGOAI = 150, GIAY = 42, NHO = 42, THAT = 250;
export const SIGMA = 0.01, DIEM_PC = 1 / 1250; // một điểm VN30 bằng 0,08% giá trị hợp đồng
export const BO = 500; // số bộ tham số Rồng đã thử
export const CUA = [4, 5, 6, 7, 8];

// mu: lợi thế mỗi phiên theo cách tính của hồ sơ. phi: thuế phí mỗi phiên mà hồ sơ bỏ quên.
// lenh: số lệnh mỗi phiên. gia: trượt giá đã tính (điểm mỗi lệnh). that: trượt giá đo được khi có tiền thật.
export const CON = {
  tho: { ...TA.tho, mu: 0.0020, phi: 0.0024, lenh: 8, gia: 0.2, that: 0.2 },
  rong: { ...TA.rong, mu: 0, phi: 0, lenh: 1, gia: 0.2, that: 0.3 },
  seu: { ...TA.seu, mu: 0.0013, phi: 0, lenh: 3, gia: 0.2, that: 0.9 },
  rua: { ...TA.rua, mu: 0.0010, phi: 0, lenh: 1, gia: 0.2, that: 0.3 },
};
export const IDS = Object.keys(CON);
export const truotThem = (id) => (CON[id].that - CON[id].gia) * CON[id].lenh * DIEM_PC;
export const loiTheThat = (id) => CON[id].mu - CON[id].phi - truotThem(id); // mỗi phiên, sau mọi chi phí

const tong = (a) => a.reduce((s, x) => s + x, 0);
export const lai = (r) => tong(r); // lãi của cả đoạn, so với vốn
export const laiNam = (r) => (tong(r) / r.length) * NAM;
export const duongVon = (r, von = 100) => { let s = 0; return [von, ...r.map((x) => von * (1 + (s += x)))]; };
export const sut = (r) => maxDrawdown(duongVon(r)).mdd;

// Một ván: đường đi của cả bốn con, từ quá khứ tới hết năm chạy thật.
export function van(seed) {
  const out = {};
  IDS.forEach((id, k) => {
    const c = CON[id], r = rng(seed * 1009 + k * 97), dai = (n, mu) => Array.from({ length: n }, () => mu + SIGMA * normal(r));
    let trong, canh;
    if (id === 'rong') {
      const bo = Array.from({ length: BO }, () => dai(TRONG, 0));
      const i = bo.reduce((b, x, j) => (tong(x) > tong(bo[b]) ? j : b), 0);
      trong = bo[i];
      canh = Array.from({ length: 9 }, (_, d) => laiNam(bo[(i + d - 4 + BO) % BO]));
    } else {
      trong = dai(TRONG, c.mu);
      // Bộ tham số kế bên gần như cùng một thuật toán, nên kết quả lệch dần chứ không nhảy lung tung.
      canh = Array.from({ length: 9 }, (_, d) => laiNam(trong) * (1 - 0.018 * (d - 4) ** 2) + (d === 4 ? 0 : 0.015 * normal(r)));
    }
    const ngoai = dai(NGOAI, c.mu), giay = dai(GIAY, c.mu), nho = dai(NHO, c.mu), that = dai(THAT, c.mu);
    const tru = (a, x) => a.map((y) => y - x);
    out[id] = {
      hoSo: trong, trong: tru(trong, c.phi), canh: canh.map((x) => x - c.phi * NAM),
      ngoai: tru(ngoai, c.phi), giay: tru(giay, c.phi),
      nho: tru(nho, c.phi + truotThem(id)), that: tru(that, c.phi + truotThem(id)),
      giayTien: tru(giay, c.phi + truotThem(id)), // nếu đem tiền thật chạy ngay trong hai tháng giấy
    };
  });
  return out;
}

// Vốn 100 triệu từ thứ Hai tuần sau: 42 phiên giấy, 42 phiên tài khoản nhỏ, rồi 250 phiên thật.
// ds: các con được giao tiền, chia đều. tu: phiên bắt đầu giao đủ vốn (0 là ngay thứ Hai).
// nho: các con chạy tài khoản nhỏ 30 triệu trong 42 phiên trước khi giao đủ vốn.
export const CHO = GIAY + NHO;
export function tienCuaBan(v, ds, tu, nho = []) {
  const ngay = (id) => [...v[id].giayTien, ...v[id].nho, ...v[id].that];
  const d = Object.fromEntries(IDS.map((id) => [id, ngay(id)]));
  let tien = 100;
  const out = [[0, tien]];
  for (let t = 0; t < CHO + THAT; t++) {
    if (t >= tu && ds.length) tien += ds.reduce((s, id) => s + 100 * d[id][t], 0) / ds.length;
    else if (t >= GIAY && t < CHO && nho.length) tien += nho.reduce((s, id) => s + 10 * d[id][t], 0) / nho.length;
    out.push([t + 1, tien]);
  }
  return out;
}

// Nhiều ván, chấm bằng một luật máy móc: qua cửa 4 khi còn lãi sau phí; cửa 6 khi còn ít nhất nửa mức lãi trong mẫu;
// cửa 7 và 8 khi không lỗ. Chỉ cần tổng của từng đoạn nên không phải dựng từng phiên.
export function nhieuVan(N = 2000, seed = 11) {
  const r = rng(seed), doan = (n, mu) => mu * n + SIGMA * Math.sqrt(n) * normal(r);
  const kq = Object.fromEntries(IDS.map((id) => [id, { c4: 0, c6: 0, c8: 0, loNam: 0 }]));
  let dep = 0; // số ván mà cả bốn con cùng lộ đúng cửa như ván chọn sẵn
  for (let i = 0; i < N; i++) { const o = {}; for (const id of IDS) {
    const c = CON[id], k = kq[id], gop = c.mu - c.phi, that = loiTheThat(id);
    let trong = doan(TRONG, gop);
    if (id === 'rong') for (let j = 1; j < BO; j++) trong = Math.max(trong, doan(TRONG, 0));
    const ngoai = doan(NGOAI, gop), giay = doan(GIAY, gop), nho = doan(NHO, that), nam = doan(THAT, that);
    const c4 = trong > 0, c6 = c4 && ngoai / NGOAI >= 0.5 * (trong / TRONG);
    k.c4 += c4; k.c6 += c6; k.c8 += c6 && giay > 0 && nho > 0; k.loNam += nam < 0;
    o[id] = !c4 ? 4 : !c6 ? 6 : giay <= 0 ? 7 : nho <= 0 ? 8 : 9;
  } dep += o.tho === 4 && o.rong === 6 && o.seu === 8 && o.rua === 9; }
  for (const id of IDS) for (const f of Object.keys(kq[id])) kq[id][f] /= N;
  return { ...kq, dep: dep / N };
}
