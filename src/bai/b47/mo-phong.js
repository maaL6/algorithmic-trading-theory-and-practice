// Gác cổng tín hiệu: beta trôi tới đâu, và cú sập ba phiên lấy đi bao nhiêu.
import { rng, normal } from '../../core/rng.js';

export const NAC = 0.2, SAP = -0.05, SO_SAP = 3;
const tron = (x) => Math.round(x * 10) / 10;
export const lo3 = (b) => 1 - (1 + b * SAP) ** SO_SAP; // mất bao nhiêu phần vốn khi thị trường rơi 5% ba phiên liền
export const hetVon = (b) => 1 / b; // thị trường giảm chừng này thì vốn về 0

// Chặng 1: ba tuần êm ả, 12 tín hiệu xếp sẵn. 1 là mua, −1 là bán. Mỗi tín hiệu nhận vào cho thêm 0,2% vốn.
export const TIN = [1, 1, -1, 1, 1, 1, 1, -1, 1, 1, 1, 1];
export const LAI_TIN = 0.002;
export function gac(chon, dau = 1) { // chon: mảng true/false
  let b = dau, nhan = 0; const duong = [dau];
  chon.forEach((c, i) => { if (c) { b = tron(b + TIN[i] * NAC); nhan++; } duong.push(b); });
  const truoc = (1 + LAI_TIN) ** nhan;
  return { beta: b, nhan, duong, truoc, sau: truoc * (1 - lo3(b)) };
}
export const nhanDuoc = (b, s, san, tran) => { const m = tron(b + s * NAC); return (m >= san && m <= tran) || (m > tran && s < 0) || (m < san && s > 0); };
export function gacTheoLuat(san, tran) { let b = 1; return TIN.map((s) => { const c = nhanDuoc(b, s, san, tran); if (c) b = tron(b + s * NAC); return c; }); }

// Chặng 2: 1.000 tài khoản, mỗi tài khoản 60 phiên, mỗi phiên một tín hiệu, sáu phần mười là mua.
export const SO_TK = 1000, SO_PHIEN = 60, ALPHA = 0.001, TROI = 0.0003, DD = 0.012, P_MUA = 0.6;
export const KHONG_SAN = -5; // beta không xuống dưới mức này, nên đặt sàn ở đây cũng như không đặt
export const LUAT = { het: [KHONG_SAN, 5], rong: [0.5, 1.5], hep: [0.8, 1.2], khong: [-0.2, 0.2] };
let nen;
function taoNen(seed = 4700, tk = SO_TK) {
  const r = rng(seed), n = tk * SO_PHIEN, tin = new Int8Array(n), gia = new Float64Array(n), sap = new Uint8Array(tk);
  for (let i = 0; i < n; i++) { tin[i] = r() < P_MUA ? 1 : -1; gia[i] = TROI + DD * normal(r); }
  for (let i = 0; i < tk; i++) sap[i] = 10 + Math.floor(r() * (SO_PHIEN - 10 - SO_SAP));
  return { tin, gia, sap, tk };
}
const phanVi = (a, q) => a[Math.floor(q * (a.length - 1))];
const kho = new Map(); // kéo thanh thì hỏi lại cùng một vùng nhiều lần
export function chay(san, tran) {
  const k = `${san}|${tran}`;
  if (!kho.has(k)) kho.set(k, tinh(san, tran, nen ??= taoNen()));
  return kho.get(k);
}
function tinh(san, tran, nen) {
  const { tk } = nen, em = [], co = [], luc = []; let bo = 0, lnEm = 0, lnCo = 0;
  for (let k = 0; k < tk; k++) {
    let b = tron(Math.max(san, Math.min(tran, 1))), a = 1, c = 1;
    for (let t = 0; t < SO_PHIEN; t++) {
      const i = k * SO_PHIEN + t, s = nen.tin[i], nhan = nhanDuoc(b, s, san, tran);
      if (nhan) b = tron(b + s * NAC); else bo++;
      if (t === nen.sap[k]) luc.push(b);
      const al = nhan ? ALPHA : 0, trongSap = t >= nen.sap[k] && t < nen.sap[k] + SO_SAP;
      a *= Math.max(1e-9, 1 + b * nen.gia[i] + al); c *= Math.max(1e-9, 1 + b * (trongSap ? SAP : nen.gia[i]) + al);
    }
    em.push(a - 1); co.push(c - 1); lnEm += Math.log(a); lnCo += Math.log(c);
  }
  for (const x of [em, co, luc]) x.sort((p, q) => p - q);
  return { bo: bo / (tk * SO_PHIEN), em: phanVi(em, 0.5), co: phanVi(co, 0.5), te: phanVi(co, 0.05), luc, beta: phanVi(luc, 0.5), nua: co.filter((x) => x < -0.5).length, lnEm: lnEm / tk, lnCo: lnCo / tk };
}
// Cú sập phải thưa cỡ nào thì nhận hết mới đáng? So bằng tốc độ tăng kép, đơn vị là kỳ 60 phiên.
// Hai luật lúc êm chỉ hơn nhau chừng 1 điểm, nên 1.000 tài khoản là quá ít để tính con số này. bai.test.js tính lại trên 100.000.
export const NAM_THUA = 4;
export function namThua(seed, tk) { const n = taoNen(seed, tk); return (thuaCo(tinh(...LUAT.het, n), tinh(...LUAT.rong, n)) * SO_PHIEN) / 250; }
export function thuaCo(a, b) { const loi = a.lnEm - b.lnEm, hai = b.lnCo - a.lnCo; return (loi + hai) / loi; }
