// Mua 60.000 cổ phiếu trong một ngày, chia vào năm khung giờ dài bằng nhau (45 phút).
// Giá, khối lượng và mức đẩy giá đều là giả định của bài học, không lấy từ sách. Khối lượng tính bằng nghìn cổ phiếu.
import { rng, normal } from '../../core/rng.js';

export const KHUNG = ['9:15 – 10:00', '10:00 – 10:45', '10:45 – 11:30', '13:00 – 13:45', '13:45 – 14:30'];
export const N = KHUNG.length, GIA = 20_000, LENH = 60, DAY = 0.02, DAO_DONG = 0.02;
export const THUONG = [190, 100, 70, 90, 150]; // người khác khớp mỗi khung trong một ngày thường
export const CACH = { dau: [60, 0, 0, 0, 0], deu: [12, 12, 12, 12, 12], kl: [19, 10, 7, 9, 15], cuoi: [0, 0, 0, 0, 60] };
export const SEED = 29, SO_NGAY = 1000;

// Một ngày: giá của người khác và khối lượng của họ ở từng khung.
export function ngay(seed) {
  const r = rng(seed), gia = [], kl = [];
  let P = GIA;
  for (let i = 0; i < N; i++) {
    if (i) P *= 1 + (DAO_DONG / Math.sqrt(N)) * normal(r);
    gia.push(P);
    kl.push(Math.round(THUONG[i] * Math.exp(0.35 * normal(r) - 0.06125)));
  }
  return { gia, kl };
}

// Bạn chiếm phần càng lớn của khung thì giá khớp càng xấu: đẩy giá = 2% × căn bậc hai của phần bạn chiếm.
export const giaKhop = (P, q, v) => P * (1 + DAY * Math.sqrt(q / (v + q)));

// la: một outlier trade { khung, kl, gia } của người khác, khớp ở giá bất thường.
export function cham({ gia, kl }, q, la = null) {
  let tien = 0, so = 0, tatCaTien = 0, tatCaKl = 0, ngoaiTien = 0, ngoaiKl = 0, tw = 0;
  const khop = [];
  let goc = 0; // tiền phải trả nếu lệnh của bạn không đẩy giá
  for (let i = 0; i < N; i++) {
    const f = giaKhop(gia[i], q[i], kl[i]), x = la?.khung === i ? la : { kl: 0, gia: 0 };
    khop.push(q[i] ? f : null);
    tien += f * q[i]; so += q[i]; goc += gia[i] * q[i];
    const nT = gia[i] * kl[i] + x.gia * x.kl, nK = kl[i] + x.kl;
    ngoaiTien += nT; ngoaiKl += nK;
    tatCaTien += nT + f * q[i]; tatCaKl += nK + q[i];
    tw += (nT + f * q[i]) / (nK + q[i]);
  }
  const tb = tien / so, vwap = tatCaTien / tatCaKl, twap = tw / N, ngoai = ngoaiTien / ngoaiKl;
  return { khop, tb, day: tb - goc / so, vwap, twap, ngoai, soV: tb / vwap - 1, soT: tb / twap - 1, soN: tb / ngoai - 1 };
}

const phan = (a, f) => a[Math.min(a.length - 1, Math.floor(a.length * f))];
// Nhiều ngày: điểm so với VWAP của từng cách chia, và số ngày mỗi cách đứng nhất trong các cách đem so.
export function nhieuNgay(cach) {
  const ten = Object.keys(cach), diem = Object.fromEntries(ten.map((k) => [k, []])), nhat = Object.fromEntries(ten.map((k) => [k, 0]));
  for (let i = 0; i < SO_NGAY; i++) {
    const d = ngay(5000 + i);
    let tot = null;
    for (const k of ten) { const s = cham(d, cach[k]).soV; diem[k].push(s); if (tot === null || s < diem[tot][i]) tot = k; }
    nhat[tot]++;
  }
  return Object.fromEntries(ten.map((k) => {
    const a = diem[k].slice().sort((x, y) => x - y);
    return [k, { tb: a.reduce((s, x) => s + x, 0) / SO_NGAY, dep: phan(a, 0.1), xau: phan(a, 0.9), nhat: nhat[k] }];
  }));
}

export const LENH_LA = { khung: 3, kl: 900, gia: 19_000 };
export const GAP = 10;
// Điểm theo sách (tr. 157–158): dương là tốn thêm. chieu: 1 khi mua, −1 khi bán.
export const diem = (chieu, tb, chuan) => (chieu * (tb - chuan)) / chuan;
