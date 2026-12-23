// Máy thêm luật: 16 luật có/không, chỉ hai luật dính tới giá, mười bốn luật còn lại là tung đồng xu.
// Mỗi luật là một phiếu mua hoặc bán mỗi ngày; thuật toán đi theo bên nhiều phiếu hơn, hòa phiếu thì đứng ngoài.
import { normal, rng } from '../../core/rng.js';
import { sharpe } from '../../core/stats.js';
import { TEN } from './chu.js';

export { TEN };
export const SO_LUAT = TEN.length, VO_LY = 3, TOI_DA = 8;
export const NGAY = [500, 250, 250]; // huấn luyện, hiệu chỉnh, năm sau
const LUC = 0.1; // mỗi luật thật đẩy lợi suất trung bình của ngày đi 0,1 lần độ lệch chuẩn của nhiễu
export const DONG = 15; // cỡ lệnh đặt sao cho Sharpe 1 ứng với lãi 15 triệu một năm trên 100 triệu

export function sinh(seed) {
  const r = rng(seed), n = NGAY.reduce((a, b) => a + b, 0), phieu = [], y = new Float64Array(n);
  for (let t = 0; t < n; t++) {
    const v = Array.from({ length: SO_LUAT }, () => (r() < 0.5 ? -1 : 1));
    phieu.push(v);
    y[t] = LUC * (v[0] + v[1]) + normal(r);
  }
  // Tên đi với tín hiệu nào là do gieo; hai tín hiệu thật (0 và 1) không bao giờ rơi vào ba luật vô lý.
  const q = rng(seed + 90000), hop = [...Array(SO_LUAT - VO_LY).keys()], ten = Array(SO_LUAT);
  for (const k of [0, 1]) ten[k] = hop.splice(Math.floor(q() * hop.length), 1)[0];
  const con = [...hop, 13, 14, 15];
  for (let k = 2; k < SO_LUAT; k++) ten[k] = con.splice(Math.floor(q() * con.length), 1)[0];
  return { phieu, y, ten };
}

const nam = (x) => sharpe(x);
function cham(d, tong) {
  const p = []; let o = 0;
  for (const L of NGAY) { const x = []; for (let t = o; t < o + L; t++) x.push(Math.sign(tong[t]) * d.y[t]); o += L; p.push(nam(x)); }
  return p;
}
const diemHuanLuyen = (d, tong, j, g) => { const x = []; for (let t = 0; t < NGAY[0]; t++) x.push(Math.sign(tong[t] + (j < 0 ? 0 : g * d.phieu[t][j])) * d.y[t]); return nam(x); };

// Trạng thái sau khi nhận lần lượt các luật trong `chon`; chiều của mỗi luật là chiều đẹp hơn trên tập huấn luyện.
export function dung(d, chon) {
  const tong = new Float64Array(d.y.length), buoc = [];
  for (const j of chon) {
    const g = diemHuanLuyen(d, tong, j, 1) >= diemHuanLuyen(d, tong, j, -1) ? 1 : -1;
    for (let t = 0; t < tong.length; t++) tong[t] += g * d.phieu[t][j];
    const [hl, hc, ns] = cham(d, tong);
    buoc.push({ j, g, hl, hc, ns, that: j < 2 });
  }
  return { tong, buoc };
}
// Luật máy đề nghị kế tiếp: luật chưa dùng, chưa bị bỏ, làm Sharpe huấn luyện cao nhất.
export function deNghi(d, chon, bo = []) {
  const { tong } = dung(d, chon);
  let tot = null;
  for (let j = 0; j < SO_LUAT; j++) if (!chon.includes(j) && !bo.includes(j)) for (const g of [1, -1]) {
    const hl = diemHuanLuyen(d, tong, j, g);
    if (!tot || hl > tot.hl) tot = { j, g, hl };
  }
  return tot;
}
// Máy đi tiếp một mình tới đủ 8 luật, nhận hết mọi đề nghị.
export function choDu(d, chon, bo = [], toi = TOI_DA) {
  const ds = [...chon];
  while (ds.length < toi) { const x = deNghi(d, ds, bo); if (!x) break; ds.push(x.j); }
  return ds;
}
export const dinh = (buoc, k) => buoc.reduce((m, x, i) => (x[k] > buoc[m][k] ? i : m), 0);
export const trieu = (sh) => sh * DONG;

// Lượt 1 và 2 chọn sẵn vì lộ rõ; từ lượt 3 gieo lần lượt 1, 2, 3…
export const seedCua = (i) => [114, 186][i] ?? i - 1;

// Bảng 03, tr. 129: [trong mẫu, ngoài mẫu].
export const BAN_SACH = [
  { lai: [2.03, 1.07], sharpe: [0.86, 0.52] },
  { lai: [2.72, 1.67], sharpe: [1.11, 0.54] },
  { lai: [3.38, 0.69], sharpe: [1.09, 0.16] },
];

// Đếm sẵn trên 1.000 ván (seed 1–1000), nhận hết mọi đề nghị. bai.test.js tính lại từ đầu.
// Chỉ 200 ván thì số ván lỗ còn nhảy theo seed (seed 1–200 cho 29 và 28, các đợt 1.000 ván cho khoảng 13% và 20%).
export const GIEO = {
  SO_VAN: 1000,
  hl: [2.07, 2.55, 2.79, 2.95, 3.1, 3.12, 3.24, 3.19],
  hc: [1.21, 1.41, 1.08, 1.09, 0.88, 0.92, 0.76, 0.82],
  ns: [1.24, 1.42, 1.08, 1.11, 0.9, 0.97, 0.83, 0.88],
  dungDinh: 1.33, hon: 618, kem: 306, loDung: 137, lo8: 189,
};
