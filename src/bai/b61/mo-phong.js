// Thuật toán SMA chạy theo tick. Giá tính bằng phần mười điểm (số nguyên) nên cộng bao nhiêu cũng không lệch.
// Bài 64 dùng lại bộ máy này.
import { normal, rng } from '../../core/rng.js';
import { CODE, TEST } from './chu.js';

export const NGAY = 14_400; // 240 phút khớp liên tục, coi như mỗi giây một tick
export const GOC = 10_400;  // 1.040,0 điểm, quanh mức giá trong nhật ký của sách

// Giá đi ngẫu nhiên, mỗi tick lắc khoảng 0,1 điểm. troi: phần nghiêng mỗi tick, tính bằng phần mười điểm.
export function duongGia(hat, so = NGAY, troi = null) {
  const r = rng(hat), g = new Int32Array(so);
  let p = GOC, du = 0;
  for (let t = 0; t < so; t++) {
    if (t) { du += normal(r) + (troi ? troi(t) : 0); const b = Math.round(du); p += b; du -= b; }
    g[t] = p;
  }
  return g;
}
// Tổng cộng dồn: C[k] là tổng của k giá đầu.
export function congDon(g) { const c = new Float64Array(g.length + 1); for (let i = 0; i < g.length; i++) c[i + 1] = c[i] + g[i]; return c; }
// Tổng các giá mà hàm cộng ở tick t. dem = n là đúng, dem = n + 1 là công thức in ở tr. 241 của bản tiếng Việt.
export const tongO = (c, t, dem) => (t + 1 >= dem ? c[t + 1] - c[t + 1 - dem] : null);

// Tín hiệu ở tick t: 1 mua, -1 bán, 0 không có. So bằng tổng để khỏi chia, nên không dính sai số thập phân.
export function tinHieu(g, c, t, n, dem = n) {
  const a = t ? tongO(c, t - 1, dem) : null;
  if (a === null) return 0;
  const b = tongO(c, t, dem), truoc = g[t - 1] * n, nay = g[t] * n;
  if (truoc < a && nay >= b) return 1;
  if (truoc > a && nay <= b) return -1;
  return 0;
}
export function moiTinHieu(g, n, dem = n, tu = 0) {
  const c = congDon(g), ra = [];
  for (let t = Math.max(1, tu); t < g.length; t++) { const h = tinHieu(g, c, t, n, dem); if (h) ra.push([t, h]); }
  return ra;
}
// Chạy một ngày: tối đa ba vòng, đóng khi lãi đủ loi hoặc lỗ tới lo (phần mười điểm), hết ngày thì đóng nốt.
export function chayNgay(g, { n, dem = n, loi = 30, lo = 30, vong = 3, tu = 0 }) {
  const c = congDon(g), ra = [];
  let vt = null;
  for (let t = Math.max(1, tu); t < g.length && (vt || ra.length < vong); t++) {
    if (vt) {
      const lai = (g[t] - vt.gia) * vt.h;
      if (lai >= loi || lai <= -lo || t === g.length - 1) { ra.push({ ...vt, ra: t, giaRa: g[t], lai }); vt = null; }
    } else { const h = tinHieu(g, c, t, n, dem); if (h && t < g.length - 1) vt = { t, h, gia: g[t] }; }
  }
  return ra;
}

// ------------------------------------------------------------ Buổi sáng của bài 61
export const SANG = 6000, N0 = 2000, HAT = 11;
export const CO_N = [2000, 500, 200, 20, 5];
const nho = {};
export const sang = (hat = HAT) => (nho[hat] ??= duongGia(hat, SANG));
export const diem = (x) => x / 10;

// Đường SMA của hàm cũ (cộng n + 1 giá, chia n) và mấy con số đi kèm.
export function banChep(n, dem = n + 1, g = sang()) {
  const c = congDon(g), gia = [], sma = [];
  let tren = 0, co = 0;
  for (let t = 0; t < g.length; t++) {
    const s = tongO(c, t, dem);
    if (s !== null) { co++; if (s > g[t] * n) tren++; }
    if (t % 40 === 0 || t === g.length - 1) { gia.push([t, diem(g[t])]); if (s !== null) sma.push([t, diem(s / n)]); }
  }
  return { gia, sma, tren: tren / co, tinHieu: moiTinHieu(g, n, dem).length };
}
// So hai bản trên một buổi: số tín hiệu, bao nhiêu cái trùng cả giây lẫn chiều, và các vòng đã giao dịch.
export function soHaiBan(g = sang(), n = N0) {
  const a = moiTinHieu(g, n), b = moiTinHieu(g, n, n + 1), co = new Set(a.map(String));
  return { dung: a.length, chep: b.length, trung: b.filter((x) => co.has(String(x))).length, vongDung: chayNgay(g, { n }), vongChep: chayNgay(g, { n, dem: n + 1 }) };
}
export const tongLai = (v) => v.reduce((s, x) => s + x.lai, 0);
export const gio = (t) => { const s = 9 * 3600 + t; return [s / 3600, (s % 3600) / 60, s % 60].map((x) => String(Math.floor(x)).padStart(2, '0')).join(':'); };

// ------------------------------------------------------------ Sáu giá cộng tay
export const SAU = [1040, 1041, 1042, 1043, 1044, 1045];
export const TONG_CHEP = SAU.reduce((s, x) => s + x, 0);

// ------------------------------------------------------------ Bảy tick làm thay máy
export const N5 = 5, LOI = 4, LO = 3;
export const DAU = [1041, 1042, 1042, 1043, 1044];
export const TICK = [1045, 1044, 1042, 1039, 1041, 1043, 1045];
const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length;
// Trạng thái trước mỗi tick, việc đúng phải làm, và vì sao.
export const BAY = (() => {
  const day = [...DAU], ra = [];
  let vt = null;
  for (const [i, p] of TICK.entries()) {
    const giaTruoc = day.at(-1), smaTruoc = tb(day.slice(-N5));
    day.push(p);
    const cua = day.slice(-N5), sma = tb(cua), roi = day.at(-1 - N5);
    let viec, lai = null;
    if (vt) { lai = (p - vt.gia) * vt.h; viec = lai >= LOI || lai <= -LO ? 'dong' : 'giu'; }
    else viec = giaTruoc < smaTruoc && p >= sma ? 'mua' : giaTruoc > smaTruoc && p <= sma ? 'ban' : 'cho';
    ra.push({ i, p, giaTruoc, smaTruoc, sma, cua, roi, vt, lai, viec });
    if (viec === 'mua' || viec === 'ban') vt = { h: viec === 'mua' ? 1 : -1, gia: p };
    if (viec === 'dong') vt = null;
  }
  return ra;
})();

// ------------------------------------------------------------ Mã Python
// Tên trong code là tiếng Anh và giống nhau ở hai bản, để nháp viết ở bản này chạy được ở bản kia.
const chuoi = JSON.stringify; // chuỗi JSON cũng là chuỗi Python hợp lệ
export const MAU = `def sma(prices, n):
    """${CODE.sma}"""
    total = 0
    for k in range(n + 1):          # P(t), P(t-1), ..., P(t-n)
        total += prices[-1 - k]
    return total / n


def signal(prices, n):
    """${CODE.signal}"""
    return None                     # ${CODE.chuaViet}


def should_close(side, entry, price, take_profit, stop_loss):
    """${CODE.dong}"""
    return price >= entry + take_profit or price <= entry - stop_loss
`;
export const KIEM = `_six = [1040, 1041, 1042, 1043, 1044, 1045]
kiem(${chuoi(TEST.sau)}, lambda: sma(_six, 5), 1043.0)
kiem(${chuoi(TEST.dungYen)}, lambda: sma([1040] * 50, 20), 1040,
     goi_y=${chuoi(TEST.dungYenGoiY)})
kiem(${chuoi(TEST.thieu)}, lambda: [sma(_six[:4], 5), sma(_six[:5], 5)], [None, 1042.0])
kiem(${chuoi(TEST.xuong)}, lambda: signal([1041, 1042, 1042, 1043, 1044, 1045, 1044, 1042], 5), "SELL")
kiem(${chuoi(TEST.len)}, lambda: signal([1044, 1044, 1042, 1040, 1042], 4), "BUY",
     goi_y=${chuoi(TEST.lenGoiY)})
kiem(${chuoi(TEST.vanTren)}, lambda: signal([1041, 1042, 1042, 1043, 1044, 1045, 1044], 5), None)
kiem(${chuoi(TEST.votThem)}, lambda: signal([1040, 1040, 1040, 1041, 1060], 4), None,
     goi_y=${chuoi(TEST.votThemGoiY)})
kiem(${chuoi(TEST.chuaCo)}, lambda: signal([1044, 1043, 1041, 1040, 1045], 5), None)
kiem(${chuoi(TEST.long)}, lambda: [should_close("BUY", 1040, p, 4, 3) for p in (1039, 1037, 1044)], [False, True, True])
kiem(${chuoi(TEST.short)}, lambda: [should_close("SELL", 1040, p, 4, 3) for p in (1037, 1043, 1036)], [False, True, True],
     goi_y=${chuoi(TEST.shortGoiY)})
`;
export const LOI_GIAI = `def sma(prices, n):
    if len(prices) < n:
        return None
    return sum(prices[-n:]) / n  # ${CODE.dungN}


def signal(prices, n):
    before, now = sma(prices[:-1], n), sma(prices, n)
    if before is None:
        return None
    if prices[-2] < before and prices[-1] >= now:
        return "BUY"
    if prices[-2] > before and prices[-1] <= now:
        return "SELL"
    return None


def should_close(side, entry, price, take_profit, stop_loss):
    profit = price - entry if side == "BUY" else entry - price
    return profit >= take_profit or profit <= -stop_loss
`;

// Chạy ba hàm của người học trên cả buổi sáng. Mỗi tick chỉ đưa n + 1 giá cuối cho nhẹ máy.
const LECH = 78;
export const DO = (g = sang(), n = N0) => {
  let chu = '';
  for (let i = 1; i < g.length; i++) chu += String.fromCharCode(LECH + Math.max(-30, Math.min(30, g[i] - g[i - 1])));
  return `

import contextlib as _ctx, io as _io, json as _json
def _do():
    p, g = ${g[0]}, [${g[0]} / 10]
    for c in "${chu}":
        p += ord(c) - ${LECH}
        g.append(p / 10)
    co, vong, vt = [], [], None
    for t in range(${n}, len(g)):
        h = signal(g[t - ${n}:t + 1], ${n})
        if h:
            co.append(t if h == "BUY" else -t)
        if vt:
            if should_close(vt[1], vt[2], g[t], 3, 3) or t == len(g) - 1:
                vong.append([vt[0], 1 if vt[1] == "BUY" else -1, t, round((g[t] - vt[2]) * (10 if vt[1] == "BUY" else -10))])
                vt = None
        elif h and len(vong) < 3 and t < len(g) - 1:
            vt = (t, h, g[t])
    return [co, vong]
with _ctx.redirect_stdout(_io.StringIO()):
    _kq = _do()
print("\\n@@" + _json.dumps(_kq))
`;
};
// { so, trung, vong: [[giây vào, chiều, giây ra, lãi phần mười điểm], …] }. trung: số tín hiệu giống hệt máy chấm.
export function docDo(chu, g = sang(), n = N0) {
  try {
    const [co, vong] = JSON.parse(String(chu).split('\n').filter((d) => d.startsWith('@@')).pop().slice(2));
    const dung = new Set(moiTinHieu(g, n).map(([t, h]) => t * h));
    if (!co.every(Number.isInteger) || !vong.every((v) => v.length === 4 && v.every(Number.isInteger))) return null;
    return { so: co.length, trung: co.filter((x) => dung.has(x)).length, vong };
  } catch { return null; }
}
