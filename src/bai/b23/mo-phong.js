// Băng khớp lệnh mô phỏng, người mua lén chia lệnh đều nhịp, và máy dò nhịp bằng cách gấp băng theo chu kỳ.
import { rng } from '../../core/rng.js';
import { binomTail } from '../../core/stats.js';

export const GIO = 3600;                       // một giờ, tính bằng giây
export const CO = [100, 200, 300, 500, 1000];  // năm cỡ lệnh máy dò đem ra thử
export const NHIP = Array.from({ length: 33 }, (_, i) => 20 + 5 * i); // 20, 25, …, 180 giây
export const DAI = 4;                          // bề rộng của dải trên hình gấp, giây
const NEN = 0.25;                              // lệnh của người khác: trung bình 0,25 lệnh mỗi giây
const TRONG = [[100, 0.4], [200, 0.2], [300, 0.12], [500, 0.12], [1000, 0.1], [400, 0.03], [2000, 0.02], [5000, 0.01]];

// Lệnh của người khác trong một khoảng thời gian: đến ngẫu nhiên, cỡ bốc theo trọng số.
function lenhNen(r, tu, den) {
  const ra = [];
  for (let t = tu - Math.log(1 - r()) / NEN; t < den; t -= Math.log(1 - r()) / NEN) {
    let u = r(), kl = 100;
    for (const [c, p] of TRONG) { if (u < p) { kl = c; break; } u -= p; }
    ra.push({ t, kl, len: false });
  }
  return ra;
}
// Người mua lén: cứ "nhip" giây một lệnh "co" cổ phiếu. lech: lệch giờ tối đa, tính bằng phần của nhịp. doi: đổi cỡ tối đa mấy lô.
export function lenhLen(r, { nhip, co, lech = 0, doi = 0 }, tu, den) {
  const ra = [];
  for (let i = 0; (i + 1) * nhip <= den - tu + 1e-9; i++) {
    const t = tu + (i + 0.5) * nhip + (2 * r() - 1) * lech * nhip;
    const kl = co + 100 * (Math.floor(r() * (2 * doi + 1)) - doi);
    ra.push({ t, kl, len: true });
  }
  return ra;
}
// Băng một giờ (cộng thêm phần tiếp theo nếu dai > 1 giờ). ke = null là không có ai.
export function bang(seed, ke, den = GIO) {
  const r = rng(seed * 7717 + 3), r2 = rng(seed * 7717 + 4);
  const ds = [...lenhNen(r, 0, den), ...(ke ? lenhLen(r2, ke, 0, den) : [])];
  return ds.sort((a, b) => a.t - b.t);
}

// Gấp băng theo chu kỳ P: lệnh cách nhau đúng P giây rơi vào cùng một chỗ.
// Lấy từng lệnh làm tâm một dải 4 giây, trả dải đông nhất.
export function daiDong(gio, P) {
  const n = gio.length;
  if (!n) return { dem: 0, tu: 0, cho: 0, z: 0 };
  const f = gio.map((t) => ((t % P) + P) % P).sort((a, b) => a - b), nua = DAI / 2;
  const o = (i) => f[((i % n) + n) % n] + Math.floor(i / n) * P; // nối vòng: hết vòng này sang vòng sau
  let dem = 0, tam = 0;
  for (let i = 0, a = -n, b = 0; i < n; i++) {
    while (f[i] - o(a) > nua) a++;
    if (b < i) b = i;
    while (o(b + 1) - f[i] <= nua && b + 1 - a < n) b++;
    if (b - a + 1 > dem) { dem = b - a + 1; tam = f[i]; }
  }
  const p = DAI / P, cho = n * p;
  return { dem, tu: (tam - nua + P) % P, cho, z: (dem - cho) / Math.sqrt(cho * (1 - p)) };
}
// Người mua lén chiếm bao nhiêu phần khối lượng của băng.
export const phanLen = (ds) => { const tong = (a) => a.reduce((s, x) => s + x.kl, 0); return tong(ds.filter((x) => x.len)) / tong(ds); };
export const gioCua = (ds, co, tu = 0, den = GIO) => ds.filter((l) => l.kl === co && l.t >= tu && l.t < den).map((l) => l.t);

// Quét hết năm cỡ lệnh và 33 nhịp, trả cặp đáng ngờ nhất.
export function quet(ds, tu = 0, den = GIO) {
  let nhat = { z: -Infinity };
  for (const co of CO) {
    const g = gioCua(ds, co, tu, den);
    if (g.length < 10) continue;
    for (const P of NHIP) { const d = daiDong(g, P); if (d.z > nhat.z) nhat = { co, nhip: P, ...d }; }
  }
  return nhat;
}

// Giá đi ngẫu nhiên từng bước 100 đồng, không dính gì tới người mua lén.
export function giaBang(seed, n) {
  const r = rng(seed * 31 + 9);
  let g = 520;
  return Array.from({ length: n }, () => { const u = r(); g += u < 0.06 ? 1 : u < 0.12 ? -1 : 0; return g * 100; });
}

// Hai băng để điều tra. Băng 2 trống: nghi phạm máy tìm ra hiếm cỡ giữa bảng so với 300 băng trống.
export const BANG1 = { seed: 22, ke: { nhip: 60, co: 300 } };
export const BANG2 = { seed: 49, ke: null };
export const trongDai = (t, P, tu) => (((t % P) - tu + P) % P) <= DAI;
export const SO_DAI = CO.length * NHIP.reduce((s, P) => s + P / DAI, 0); // số dải máy đã nhìn khi quét hết

// Đổi vai: lệch giờ (phần của 60 giây) và đổi cỡ (số lô). BAT đếm trên 300 băng, test tính lại.
export const LECH = [0, 0.05, 0.1, 0.2, 0.4];
export const DOI = [0, 1, 2];
export const SO_BANG = 300;
export const NGUONG = 5.85; // 5% băng trống có nghi phạm vượt mức này
export const BAT = [[300, 300, 289, 33, 21], [288, 158, 37, 24, 21], [201, 74, 31, 29, 18]];
export const OAN = 17;      // số băng bị buộc oan trên 300 băng trống khác
export const demBat = (ke, dau) => { let c = 0; for (let s = 1; s <= SO_BANG; s++) if (quet(bang(dau + s, ke)).z > NGUONG) c++; return c; };
// "Một phần mấy": tính riêng cho một dải, như thể máy chỉ nhìn đúng dải ấy.
export const hiem = (ds, q) => 1 / binomTail(gioCua(ds, q.co).length, q.dem, DAI / q.nhip);
export const HIEM_1000 = 300;  // trên 300 băng trống, bao nhiêu băng có nghi phạm hiếm tới 1 phần 1.000
export const HIEM_10000 = 167; // hiếm tới 1 phần 10.000
export const DAT = 0.15; // giấu tới mức bị bắt dưới 15% số băng là đủ kín
