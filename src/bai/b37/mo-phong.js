// Mười năm giá mô phỏng, mỗi năm một kiểu thị trường, và một thuật toán price momentum đã khóa luật chạy qua cả mười năm.
// Luật vào lệnh lấy nguyên từ src/sim/ban.js: giá hôm qua lệch khỏi trung bình 12 phiên quá 1% thì đi theo, cuối phiên đóng hết,
// mỗi vòng mua bán trừ 0,95 điểm trên 1.200 điểm. Lãi từng năm là chạy ra, không gõ tay.
import { rng, normal } from '../../core/rng.js';
import { viThe, chay, GIA_THUYET } from '../../sim/ban.js';
import { NGAN, NHOM as TEN_NHOM, TEN, THE as CHU_THE } from './chu.js';

export { NGAN, TEN };

export const NAM = 250, DEM = 30, N = 12, NGUONG = 0.01, PHI = 0.95 / 1200;
export const DAI = ['len', 'ngang', 'len', 'xuong', 'ngang', 'ngang', 'ngang', 'len', 'xuong', 'len'];
const KIEU = {
  len: { mu: 0.0013, trend: 0.0027, vol: 0.0085, lech: 0 },
  xuong: { mu: -0.0013, trend: 0.0027, vol: 0.0085, lech: 0 },
  ngang: { mu: 0, trend: 0, vol: 0.0045, lech: 0.006 },
};
const GIU = 0.95, VE = 0.8;

// Giá đóng cửa: DEM phiên đệm để có trung bình 12 phiên, rồi mỗi năm 250 phiên.
export function sinhGia(kieu, seed) {
  const r = rng(seed), out = [1000];
  let nen = 1000, x = 0, y = 0;
  for (let i = 0; i < DEM; i++) { nen *= 1 + 0.008 * normal(r); out.push(nen); }
  for (const k of kieu) {
    const c = KIEU[k];
    for (let t = 0; t < NAM; t++) {
      x = GIU * x + c.trend * Math.sqrt(1 - GIU ** 2) * normal(r);
      nen *= 1 + c.mu + x + c.vol * normal(r);
      y = VE * y + c.lech * normal(r);
      out.push(nen * Math.exp(y));
    }
  }
  return Float64Array.from(out);
}

// Trả về hàm tính lãi của đoạn [tu, den), đếm từ phiên đầu của năm 1.
export function chayGia(gia) {
  const ret = new Float64Array(gia.length);
  for (let t = 1; t < gia.length; t++) ret[t] = gia[t] / gia[t - 1] - 1;
  const pos = viThe(gia, N, NGUONG, GIA_THUYET['quan-tinh'].viThe);
  return (tu, den) => chay(ret, pos, 'phien', PHI, DEM + 1 + tu, DEM + 1 + den).ret;
}
export const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const lai10 = (gia) => { const f = chayGia(gia); return DAI.map((_, i) => f(i * NAM, (i + 1) * NAM)); };

// Hạt giống này được dò trong 6.000 hạt cho tới khi cách chia 7/3 đẹp mà dời một năm là không đạt. Màn hình nói rõ điều đó.
export const HAT = 4515, MUC = 0.1; // mức đạt của bài: out-of-sample lãi từ 10% mỗi năm
export const GIA = sinhGia(DAI, HAT);
export const LAI = lai10(GIA);
export const cat = (k, lai = LAI) => { const trong = tb(lai.slice(0, k)), ngoai = tb(lai.slice(k)); return { trong, ngoai, dat: ngoai >= MUC }; };
export const VET = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Trên 200 thị trường cùng kiểu, không chọn (hạt 1–200): bao nhiêu thị trường mà dời vạch từ năm 7 sang năm 6 hoặc 8 là đổi kết luận.
export function demDoi(n = 200, goc = 0) {
  let doi = 0;
  for (let s = 1; s <= n; s++) { const l = lai10(sinhGia(DAI, goc + s)); if (new Set([6, 7, 8].map((k) => cat(k, l).dat)).size > 1) doi++; }
  return doi;
}
export const DOI = 69; // demDoi(), test đếm lại

// 200 năm thứ 11. Kiểu của năm bốc theo đúng tỷ lệ đã gặp trong mười năm: 4 lên, 2 xuống, 4 đi ngang.
export const SO_NAM = 200, GHI_SO = 40;
// bo = 0 là bộ hiện trên màn hình; bo = 1, 2, … là các bộ 200 năm khác để xem kết quả xê dịch bao nhiêu.
export function tuongLai(bo = 0) {
  const r = rng(bo ? 1000 + bo : 37), goc = bo ? bo * 100000 : 9000, out = [];
  for (let s = 1; s <= SO_NAM; s++) {
    const kieu = DAI[Math.floor(r() * DAI.length)], f = chayGia(sinhGia([kieu], goc + s));
    const so = f(0, GHI_SO); // kết quả paper trading của 40 phiên đầu
    out.push({ kieu, ngay: f(0, NAM), so, sau: so > 0 ? f(GHI_SO, NAM) : null });
  }
  return out;
}
export const KHAC = { bo: 12, ngay: [85, 102], giay: [10, 26] }; // số năm lỗ thấp nhất và cao nhất trong 12 bộ khác, test tính lại
export function tomTat(ds) {
  const xau = (a) => a.slice().sort((x, y) => x - y)[Math.round(a.length / 10) - 1];
  const ngay = ds.map((d) => d.ngay), giay = ds.map((d) => d.sau ?? 0), ngoai = ds.filter((d) => d.sau === null);
  return {
    ngay: { lo: ngay.filter((x) => x < 0).length, tb: tb(ngay), xau: xau(ngay) },
    giay: { lo: giay.filter((x) => x < 0).length, tb: tb(giay), xau: xau(giay), ngoai: ngoai.length, tranh: ngoai.filter((d) => d.ngay < 0).length, lo_co_hoi: ngoai.filter((d) => d.ngay >= 0).length },
  };
}

export const NHOM = ['trong', 'sach', 'toi', 'lo'].map((id) => ({ id, ten: TEN_NHOM[id][0], y: TEN_NHOM[id][1] }));
export const THE = [['chinh', 'trong'], ['mai', 'toi'], ['sua', 'lo'], ['ket', 'sach'], ['nho', 'lo'], ['taikhoan', 'toi'], ['chong', 'lo']]
  .map(([id, nhom]) => ({ id, nhom, chu: CHU_THE[id][0], loi: CHU_THE[id][1] }));
