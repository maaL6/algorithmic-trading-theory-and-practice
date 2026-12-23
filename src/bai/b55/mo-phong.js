// Sống bằng desk giao dịch: đầu năm có W tỷ, cả năm lãi r, cuối năm rút tiền sống C; C tăng theo lạm phát.
// Lãi mỗi năm r ~ chuẩn(lãi kỳ vọng, dao động). Vốn về 0 là cạn. Vẽ theo giá trị hôm nay, tức đã chia cho lạm phát cộng dồn.
import { rng, normal } from '../../core/rng.js';
import { DIEU_KIEN } from './chu.js';

export const LAM_PHAT = 0.07, NAM = 20, SO_DOI = 10_000, MOC_CAN = 0.05;
export const SACH = { chi: 25, lai: 15, dao: 20 }; // triệu một tháng, % một năm; dao động 20% là giả định của bài
export const vonToiThieu = (chiThang, lai, lamPhat = LAM_PHAT) => (chiThang * 12) / 1000 / (lai - lamPhat); // tỷ đồng

export function motDoi({ von, chi, lai, dao }, z) {
  const W = [von], R = [];
  let w = von, C = (chi * 12) / 1000, g = 1, can = null;
  for (let t = 0; t < NAM; t++) {
    const r = lai / 100 + (dao / 100) * z[t];
    R.push(r);
    if (can === null) {
      w = w * (1 + r) - C;
      if (w <= 0) { w = 0; can = t + 1; }
    }
    C *= 1 + LAM_PHAT; g *= 1 + LAM_PHAT;
    W.push(w / g);
  }
  return { von: W, lai: R, can };
}

export function xucXac(seed) { const r = rng(seed); return Float64Array.from({ length: NAM }, () => normal(r)); }
export const DOI_DAU = 5500; // seed của các cuộc đời xem từng cái một, đánh số liên tiếp
export const doiThu = (i, ts) => motDoi(ts, xucXac(DOI_DAU + i));

let kho = null; // 10.000 × 20 số ngẫu nhiên dùng chung cho mọi cài đặt, để kéo thanh nào cũng so trên cùng những cuộc đời đó
function khoSo() {
  if (!kho) { const r = rng(2026); kho = Float64Array.from({ length: SO_DOI * NAM }, () => normal(r)); }
  return kho;
}
// Mỗi đời có một con số: số vốn ban đầu vừa đủ để rút đủ 20 năm. Vốn sau năm t là A·(W − tổng C/A), với A là lãi cộng dồn,
// nên cạn tiền đúng khi W không vượt tổng C/A. Trả về dãy ấy đã xếp tăng dần; năm nào mất trắng thì không vốn nào đủ.
export function vonCan({ chi, lai, dao }) {
  const z = khoSo(), out = new Float64Array(SO_DOI);
  for (let i = 0; i < SO_DOI; i++) {
    let A = 1, C = (chi * 12) / 1000, s = 0;
    for (let t = 0; t < NAM; t++) {
      const g = 1 + lai / 100 + (dao / 100) * z[i * NAM + t];
      if (g <= 0) { s = Infinity; break; }
      A *= g; s += C / A; C *= 1 + LAM_PHAT;
    }
    out[i] = s;
  }
  return out.sort();
}
export function tyLeCan(can, von) { // phần số đời có số vốn cần từ mức von trở lên
  let a = 0, b = can.length;
  while (a < b) { const m = (a + b) >> 1; if (can[m] < von) a = m + 1; else b = m; }
  return 1 - a / can.length;
}
export const vonAnToan = (can, moc = MOC_CAN) => can[Math.ceil((1 - moc) * can.length) - 1];

// Lãi trung bình và dao động một năm của một dãy lãi từng phiên, rồi số vốn để 95 trong 100 đời sống đủ 20 năm.
export function tuBan(daily, chi = SACH.chi) {
  const n = daily.length, tb = daily.reduce((s, x) => s + x, 0) / n;
  const lai = tb * 250, dao = Math.sqrt((daily.reduce((s, x) => s + (x - tb) ** 2, 0) / n) * 250);
  return { lai, dao, can: vonAnToan(vonCan({ chi, lai: lai * 100, dao: dao * 100 })) };
}

// Phễu bảy điều kiện, tr. 215–218. Mỗi tỷ lệ là phỏng đoán của tác giả, tính trên số người còn lại, theo thứ tự của DIEU_KIEN.
export const PHEU = [0.05, 0.03, 0.25, 0.10, 0.35, 0.50, 0.20].map((p, i) => [DIEU_KIEN[i], p]);
export const NGUOI_SACH = 2_500_000;
export function pheu(nguoi, he = 1) {
  let n = nguoi;
  return PHEU.map(([ten, p]) => { const q = Math.min(1, p * he); n *= q; return { ten, q, con: n }; });
}
