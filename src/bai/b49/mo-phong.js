// Máy vẽ giá ngẫu nhiên, và phép xáo thứ tự các phiên để hỏi: khoản lãi này có cần tới thứ tự giá không?
// Giá thật là giá đóng cửa của FPT (Hình 04, tr. 47) và NSC (Hình 06, tr. 52), đã đọc lại ở bài 14 và 16.
import { normal, rng, shuffled } from '../../core/rng.js';
import { FPT } from '../b14/gia-fpt.js';
import { NSC } from '../b16/gia-nsc.js';

export const PHIEN = 60, LECH = 0.15, SIGMA = 0.07 / 3, BIEN = 0.07; // 7% là ba lần độ lệch chuẩn, như trục của Hình 22
export const PHI = 0.0035; // thuế và phí hai chiều của cổ phiếu, tr. 32
export const SO_XAO = 1000, LO = 400;

// Mức thay đổi mỗi phiên. da = 0: máy không nhớ gì về phiên trước. da > 0: phiên sau giữ lại một phần mức thay đổi của phiên trước.
export function mayVe(seed, n = PHIEN, da = 0) {
  const r = rng(seed), out = [];
  let x = 0;
  for (let i = 0; i < n; i++) {
    let z;
    do z = SIGMA * normal(r) + da * x; while (Math.abs(z) > BIEN);
    out.push(x = z);
  }
  return out;
}
export const cuoi = (r) => r.reduce((v, x) => v * (1 + x), 1) - 1;
export const duong = (r) => { const p = [100]; for (const x of r) p.push(p[p.length - 1] * (1 + x)); return p; };
export const thayDoi = (nen) => nen.slice(1).map((x, i) => x[3] / nen[i][3] - 1);
export const doLech = (r) => { const m = r.reduce((a, b) => a + b, 0) / r.length; return Math.sqrt(r.reduce((a, b) => a + (b - m) ** 2, 0) / r.length); };

export const TRAM = Array.from({ length: 100 }, (_, i) => mayVe(LO + 1 + i));
export const loai = (r) => { const c = cuoi(r); return c > LECH ? 'up' : c < -LECH ? 'down' : ''; };
export const DEM = { up: TRAM.filter((r) => loai(r) === 'up').length, down: TRAM.filter((r) => loai(r) === 'down').length };
DEM.tong = DEM.up + DEM.down;

// Sáu hình lên bàn. Bốn seed được chọn cho hình có dáng: leo dốc, trượt dài, bật mạnh cuối kỳ, lên rồi xuống.
export const SAU = [{ seed: 21 }, { seed: 45 }, { ma: 'NSC' }, { seed: 31 }, { ma: 'FPT' }, { seed: 60 }];

export const KHUNG = [68, 138]; // khung dọc chung của sáu hình

export const THAT = { FPT: thayDoi(FPT), NSC: thayDoi(NSC) };

// Ba luật, mỗi luật trả lời: sau phiên i có giữ cổ phiếu qua phiên i + 1 không.
export const LUAT = {
  mot: (r, i) => r[i] > 0,
  muoi: (r, i) => i >= 9 && cuoi(r.slice(i - 9, i + 1)) > 0,
  giam: (r, i) => r[i] < 0,
};
export function chayLuat(r, k, phi = PHI) {
  let v = 1, giu = false, vong = 0;
  for (let i = 0; i < r.length - 1; i++) {
    const m = LUAT[k](r, i);
    if (giu && !m) v *= 1 - phi;
    if (!giu && m) vong++;
    if (m) v *= 1 + r[i + 1];
    giu = m;
  }
  return { lai: (giu ? v * (1 - phi) : v) - 1, vong };
}

// Xáo thứ tự 1.000 lần: mọi phiên còn nguyên, chỉ mất cái "phiên nào đi sau phiên nào".
export function xao(ma, k) {
  const r = THAT[ma], that = chayLuat(r, k).lai;
  const ds = Array.from({ length: SO_XAO }, (_, s) => chayLuat(shuffled(r, s + 1), k).lai).sort((a, b) => a - b);
  return { that, ds, hon: ds.filter((x) => x >= that).length, giua: ds[SO_XAO / 2], moc: ds[SO_XAO * 0.95] };
}

// Đoán bừa 2 trong 6 hình: cơ hội trúng 0, 1, 2 mã thật.
export const DOAN_BUA = [6 / 15, 8 / 15, 1 / 15];

// Phép xáo nhận ra mẫu hình có thật mấy lần trong 300 mã máy vẽ (bai.test.js đếm lại).
// Mã có đà: mỗi phiên giữ lại 15% mức thay đổi của phiên trước. Nhận ra nghĩa là vượt 95% số lần xáo.
export const DA_THAT = 0.15, SO_MA = 300;
export const NHAN_RA = { 60: 65, 250: 163, 1000: 291 };
export function demNhanRa(n, da = DA_THAT) {
  let k = 0;
  for (let t = 0; t < SO_MA; t++) {
    const r = mayVe(9000 + t, n, da), g = chayLuat(r, 'mot').lai;
    let v = 0;
    for (let x = 0; x < 199; x++) if (chayLuat(shuffled(r, t * 1000 + x), 'mot').lai < g) v++;
    if (v >= 190) k++;
  }
  return k;
}

export const giaCua = (h) => duong(h.ma ? THAT[h.ma] : mayVe(h.seed));

// Cột đếm cho hình của phép xáo. Mép cột đặt đúng ở mức lãi thật, nên các cột bên phải cộng lại đúng bằng số lần xáo hơn.
export const RONG_COT = 0.02;
export function chiaCot({ ds, that }) {
  const o = new Map();
  for (const x of ds) { const k = Math.floor((x - that) / RONG_COT + 1e-9); o.set(k, (o.get(k) ?? 0) + 1); }
  const ks = [...o.keys()], a = Math.min(...ks), b = Math.max(...ks);
  return Array.from({ length: b - a + 1 }, (_, i) => ({ k: a + i, tu: that + (a + i) * RONG_COT, n: o.get(a + i) ?? 0 }));
}
