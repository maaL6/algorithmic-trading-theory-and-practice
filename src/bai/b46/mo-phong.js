// Ba thuật toán chung một tài khoản. Vốn đo bằng số hợp đồng mà tài khoản đủ tiền ký quỹ.
import { rng, normal } from '../../core/rng.js';

export const TOI_DA = 40, TACH = 3 * TOI_DA;
export const SACH = { A: 20, B: -30, C: 0 }; // tr. 180: 20 mua, 30 bán, chưa có gì
export const rong = (vt) => Object.values(vt).reduce((a, b) => a + b, 0);
export const vonSach = (vt) => Math.abs(rong(vt)) + Object.values(vt).reduce((a, b) => a + TOI_DA - Math.abs(b), 0); // tr. 181
export const loiTrenVon = (loi, K) => (loi * TACH) / K; // tr. 182

// Mỗi năm 1.000 lượt xem lại vị thế. Độ mạnh tín hiệu đi theo chuỗi tự hồi quy 0,9.
// rho là phần chung giữa ba thuật toán: 0 là không liên quan, 0,9 là ba phiên bản na ná nhau.
export const BUOC_NAM = 1000, SO_NAM = 100, HE_SO = 0.9;
export const MUC = [40, 50, 60, 70, 80, 90, 100, 110, 120];
export const KIEU = { khac: { rho: 0, hat: 46 }, giong: { rho: 0.9, hat: 55 } };
export const DAI_DOAN = 80, DOAN = { khac: 1880, giong: 1880 }; // đoạn 20 phiên đem ra vẽ
const LAI = 0.2, SUT = 0.12; // giả định khi đủ vốn 120: mỗi năm lãi 20%, sụt sâu nhất trong năm trung bình 12%

function taoTinHieu({ rho, hat }) {
  const n = BUOC_NAM * SO_NAM, r = rng(hat), b = Math.sqrt(1 - HE_SO ** 2), chung = Math.sqrt(rho), rieng = Math.sqrt(1 - rho);
  let m = normal(r); const z = [normal(r), normal(r), normal(r)];
  const muon = [new Int8Array(n), new Int8Array(n), new Int8Array(n)], tong = new Float32Array(n), nhieu = new Float32Array(n);
  for (let t = 0; t < n; t++) {
    m = HE_SO * m + b * normal(r);
    for (let i = 0; i < 3; i++) {
      z[i] = HE_SO * z[i] + b * normal(r);
      const s = chung * m + rieng * z[i];
      muon[i][t] = Math.max(-TOI_DA, Math.min(TOI_DA, Math.round(s * 2.5) * 10));
      tong[t] += s;
    }
    nhieu[t] = normal(r);
  }
  return { muon, tong, nhieu, n };
}

// Nhận tín hiệu nếu vị thế ròng mới nằm trong vốn, hoặc nếu nó làm vị thế ròng nhỏ đi. Không thì bỏ, giữ vị thế cũ.
export function dieuPhoi(th, K, tu = 0, den = th.n) {
  const g = [0, 0, 0], cu = [0, 0, 0], r = new Int16Array(den - tu), cam = [];
  let tin = 0, lo = 0, cungPhia = 0;
  for (let t = tu; t < den; t++) {
    for (let i = 0; i < 3; i++) {
      const w = th.muon[i][t];
      if (w === cu[i]) continue;
      cu[i] = w;
      if (w === g[i]) continue;
      tin++;
      const co = g[0] + g[1] + g[2], moi = co - g[i] + w;
      if (Math.abs(moi) <= K || Math.abs(moi) <= Math.abs(co)) g[i] = w;
      else { lo++; cam.push(t - tu); const d = Math.sign(moi); if (th.muon.every((x) => Math.sign(x[t]) === d)) cungPhia++; }
    }
    r[t - tu] = g[0] + g[1] + g[2];
  }
  return { tin, lo, r, cam, cungPhia };
}

const kho = {};
export function chay(kieu) {
  if (kho[kieu]) return kho[kieu];
  const th = taoTinHieu(KIEU[kieu]), kq = MUC.map((K) => ({ K, ...dieuPhoi(th, K) })), du = kq.at(-1).r;
  // Phần lãi: giá nhích theo tổng độ mạnh của ba tín hiệu, cộng nhiễu. Chỉnh hai hệ số để vốn 120 ra đúng 20% và 12%.
  let thoi = 0;
  for (let t = 0; t < th.n; t++) thoi += du[t] * th.tong[t];
  const c = (LAI * TACH * SO_NAM) / thoi;
  const sut = (r, s) => {
    let tongSut = 0;
    for (let y = 0; y < SO_NAM; y++) { let e = 0, p = 0, x = 0; for (let t = y * BUOC_NAM; t < (y + 1) * BUOC_NAM; t++) { e += r[t] * (c * th.tong[t] + s * th.nhieu[t]); if (e > p) p = e; if (p - e > x) x = p - e; } tongSut += x; }
    return tongSut / SO_NAM;
  };
  let a = 0, b = 1;
  for (let k = 0; k < 24; k++) { const s = (a + b) / 2; if (sut(du, s) / TACH > SUT) b = s; else a = s; }
  const tu = DOAN[kieu], den = tu + DAI_DOAN, cat = (x) => Array.from(x.subarray(tu, den));
  kho[kieu] = { muon: cat(du), theo: kq.map(({ K, tin, lo, r, cam, cungPhia }) => {
    let lai = 0; for (let t = 0; t < th.n; t++) lai += r[t] * th.tong[t];
    const goc = (c * lai) / SO_NAM / TACH;
    return { K, lo: lo / tin, tin: tin / SO_NAM, cungPhia: lo ? cungPhia / lo : 0, giu: cat(r), cam: [...new Set(cam.filter((t) => t >= tu && t < den).map((t) => t - tu))], goc, lai: loiTrenVon(goc, K), sut: sut(r, a) / K };
  }) };
  return kho[kieu];
}
export const taiMuc = (kieu, K) => chay(kieu).theo[MUC.indexOf(K)];
export const nhoNhat = (kieu, loToiDa = 0.05) => chay(kieu).theo.find((x) => x.lo <= loToiDa).K;
