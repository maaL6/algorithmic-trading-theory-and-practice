// Ba luật của desk (src/sim/ban.js), cùng tham số và cùng phí, chạy trên ba kiểu thị trường mô phỏng.
import { KIEU as CHU } from './chu.js';
import { rng, normal } from '../../core/rng.js';
import { maxDrawdown } from '../../core/stats.js';
import { DAU, DIEM, GIA_THUYET, NGUONG, NS, PHI_THAT, TRUOT_THAT, chay, viThe } from '../../sim/ban.js';

export const LUAT = ['quan-tinh', 'hoi-quy', 'luoi'];
export const N = NS[DAU.i], LECH = NGUONG[DAU.j]; // 12 phiên, 0,5%
export const PHI = PHI_THAT + TRUOT_THAT; // điểm, mỗi vòng mua rồi bán
export const NONG = 30, NAM = 250; // 30 phiên lấy đà để có trung bình, rồi đủ một năm
export const SO_TT = 200, HE = 60; // mỗi kiểu 200 thị trường; phần chưa biết kiểu cho xem trước 60 phiên

// Đi ngang: giá bị kéo về một mức. Có xu hướng: có lực đẩy ẩn đổi chậm. Giật mạnh: chỉ có nhiễu lớn, không hướng, không mốc.
export const KIEU = {
  ngang: { ...CHU.ngang, vol: 0.004, trend: 0, giu: 0, lech: 0.0085, ve: 0.8 },
  xuhuong: { ...CHU.xuhuong, vol: 0.008, trend: 0.003, giu: 0.97, lech: 0, ve: 0.8 },
  manh: { ...CHU.manh, vol: 0.02, trend: 0, giu: 0, lech: 0, ve: 0.8 },
};
export const KIEUS = Object.keys(KIEU);

// Giống thiTruongBan nhưng cho đổi kiểu giữa chừng. doan: [{ tu: phiên bắt đầu, kieu }]
export function thiTruong(seed, doan, days = NONG + NAM) {
  const r = rng(seed), prices = new Float64Array(days), returns = new Float64Array(days);
  let nen = DIEM, mu = 0, y = 0;
  prices[0] = nen;
  for (let t = 1; t < days; t++) {
    const k = KIEU[doan.findLast((d) => d.tu <= t - NONG)?.kieu ?? doan[0].kieu];
    mu = k.giu * mu + k.trend * Math.sqrt(1 - k.giu ** 2) * normal(r);
    nen *= 1 + mu + k.vol * normal(r);
    y = k.ve * y + k.lech * normal(r);
    prices[t] = nen * Math.exp(y);
    returns[t] = prices[t] / prices[t - 1] - 1;
  }
  return { prices, returns };
}

export function tha(tt, luat, tu = 0, den = NAM) {
  const G = GIA_THUYET[luat], pos = viThe(tt.prices, N, LECH, G.viThe);
  const m = chay(tt.returns, pos, G.qua, PHI / DIEM, NONG + tu, NONG + den);
  return { ret: m.ret, lenh: m.lenh, mdd: maxDrawdown(m.equity).mdd, equity: m.equity, pos: pos.slice(NONG + tu, NONG + den) };
}

const nho = new Map();
const mot = (khoa, f) => { if (!nho.has(khoa)) nho.set(khoa, f()); return nho.get(khoa); };
export const tranDau = (seed, kieu) => mot(`t${seed}${kieu}`, () => {
  const tt = thiTruong(seed, [{ tu: 0, kieu }]);
  return { gia: tt.prices.slice(NONG), kq: Object.fromEntries(LUAT.map((l) => [l, tha(tt, l)])) };
});

export const phanVi = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(p * (s.length - 1))]; };
// Lãi lỗ của một luật trên 200 thị trường cùng kiểu.
export const loat = (luat, kieu) => mot(`l${luat}${kieu}`, () => Array.from({ length: SO_TT }, (_, i) => tranDau(i + 1, kieu).kq[luat].ret));
export const lai = (a) => a.filter((x) => x > 0).length;
export const daSoLai = (luat, kieu) => lai(loat(luat, kieu)) > SO_TT / 2;

// Thị trường vẽ ra mặc định là cái đứng gần giữa nhất cho cả ba luật, không chọn cái đẹp.
export const seedGiua = (kieu) => mot(`g${kieu}`, () => {
  const giua = LUAT.map((l) => phanVi(loat(l, kieu), 0.5));
  let at = 1, best = Infinity;
  for (let s = 1; s <= SO_TT; s++) {
    const d = LUAT.reduce((a, l, i) => a + Math.abs(tranDau(s, kieu).kq[l].ret - giua[i]), 0);
    if (d < best) { best = d; at = s; }
  }
  return at;
});

// Năm tới là kiểu gì thì không biết: 600 năm, mỗi kiểu 200. "chia" là ba tài khoản nhỏ bằng nhau.
export const GIAO = [...LUAT, 'chia'];
export const namLa = (g) => mot(`n${g}`, () => (g === 'chia'
  ? namLa('luoi').map((x, i) => (x + namLa('quan-tinh')[i] + namLa('hoi-quy')[i]) / 3)
  : KIEUS.flatMap((k) => loat(g, k))));

// Thị trường chưa biết kiểu: ba thị trường, một trong ba đổi kiểu giữa chừng.
export function boGiau(bo) {
  const r = rng(bo * 1009 + 7), ds = [...KIEUS];
  for (let i = 2; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ds[i], ds[j]] = [ds[j], ds[i]]; }
  const doi = Math.floor(r() * 3);
  return ds.map((kieu, i) => {
    const doan = [{ tu: 0, kieu }];
    if (i === doi) { const khac = KIEUS.filter((k) => k !== kieu); doan.push({ tu: HE + 20 + Math.floor(r() * 61), kieu: khac[Math.floor(r() * 2)] }); }
    const seed = bo * 100 + i + 1, tt = thiTruong(seed, doan);
    return { doan, gia: tt.prices.slice(NONG), kq: Object.fromEntries(LUAT.map((l) => [l, tha(tt, l, HE).ret])), truoc: Object.fromEntries(LUAT.map((l) => [l, tha(tt, l, 0, HE).ret])) };
  });
}

// Máy chọn hộ: lấy luật lãi nhất trong 60 phiên đầu, cả ba đều lỗ thì đứng ngoài. Đếm trên n bộ, bắt đầu từ bộ tu.
export const mayChon = (n = 200, tu = 1) => mot(`m${n}-${tu}`, () => {
  const o = { giu: { vao: 0, lai: 0 }, doi: { vao: 0, lai: 0 } };
  for (let b = tu; b < tu + n; b++) for (const t of boGiau(b)) {
    const l = LUAT.reduce((a, x) => (t.truoc[x] > t.truoc[a] ? x : a));
    if (t.truoc[l] <= 0) continue;
    const k = t.doan.length > 1 ? 'doi' : 'giu';
    o[k].vao++; if (t.kq[l] > 0) o[k].lai++;
  }
  return o;
});

// Tính sẵn từ mayChon(2000, 3001), vì chạy trên máy người học thì phải chờ. bai.test.js tính lại để đối chiếu.
export const MAY_LON = { bo: 2000, tu: 3001, giu: 0.67, doi: 0.3 };

// Bộ đầu tiên chọn sẵn cho dễ đọc: thị trường đi ngang rất rõ rồi mới đổi kiểu, còn thị trường biến động mạnh thì giá lên xuống
// cả hai chiều chứ không trông như một xu hướng. Các bộ sau lấy lần lượt 1, 2, 3… (tối đa 199, nên không trùng bộ đầu).
const DAU_BO = 21808;
export const soBo = (i) => (i === 0 ? DAU_BO : i);

// Đoạn giá ngắn để xem ba luật làm gì mỗi ngày.
export const THUOC = (() => {
  const { gia, kq } = tranDau(3, 'ngang'), tb = [], day = thiTruong(3, [{ tu: 0, kieu: 'ngang' }]).prices;
  for (let i = 0; i < HE; i++) tb.push(day.slice(NONG + i - N + 1, NONG + i + 1).reduce((a, b) => a + b, 0) / N);
  return { gia: Array.from(gia.slice(0, HE)), tb, pos: Object.fromEntries(LUAT.map((l) => [l, kq[l].pos.slice(0, HE)])) };
})();
