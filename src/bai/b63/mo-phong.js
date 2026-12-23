// Đọc log in ở tr. 249 và 257 (bản tiếng Anh: p. 239 và 247), rồi chạy lại phần quản lý vị thế của code ở tr. 251–255
// (p. 241–245) trên một đoạn giá mô phỏng. Số trang ghi trong file này là của bản tiếng Việt.
import { CODE, TEST } from './chu.js';

export const N = 2000, TRAN = 1124.2, SAN = 977.2; // giá của lệnh mua trần, bán sàn trong log tr. 258–259
export const GIA_NAY = 1038.7; // giá ở mọi dòng dùng trong bài, trừ hai dòng cuối là 1.038,6
// Giá mới đã biết, nên giá cũ xa nó nhất là khi nằm ở giá trần (giá sàn gần hơn, chỉ cách 61,5 điểm).
export const BIEN = Math.round(Math.max(TRAN - GIA_NAY, GIA_NAY - SAN) * 10) / 10;
export const NHICH = BIEN / N;
export const nhich = (lech) => lech / N;

// Chín dòng chép nguyên từ sách, bỏ một dòng in lặp ở cả hai trang. Đơn vị SMA là điểm.
export const NHAT_KY = [
  ['09:55:25', 1042.39, 1042.12, 249], ['09:55:25', 1042.22, 1042.16, 249], ['09:55:25', 1042.16, 1042.81, 249],
  ['09:55:27', 1042.11, 1042.61, 249], ['09:55:27', 1042.16, 1042.14, 249],
  ['09:55:27', 1042.61, 1042.42, 257], ['09:55:26', 1042.12, 1042.22, 257], ['09:55:26', 1042.12, 1042.13, 257], ['09:55:26', 1042.13, 1042.83, 257],
].map(([gio, truoc, nay, trang], i) => {
  const doi = Math.round((nay - truoc) * 100) / 100;
  // Hai số in ra đều đã làm tròn, nên mức đổi thật có thể nhỏ hơn 0,01.
  return { id: `d${i}`, gio, truoc, nay, trang, doi, can: Math.round(Math.abs(doi) * N), vo: Math.abs(doi) - 0.01 > NHICH };
});
export const VO_LY = NHAT_KY.filter((d) => d.vo).map((d) => d.id);
export const NAM_DONG = NHAT_KY.slice(0, 5);
// SMA này của dòng trước phải là SMA trước của dòng sau. Đếm số cặp liền nhau ở tr. 249 không nối được.
export const DUT = NAM_DONG.slice(1).filter((d, i) => d.truoc !== NAM_DONG[i].nay).length;

// ------------------------------------------------------------ Một buổi với 3 hợp đồng
// Sàn khớp chậm: 1 hợp đồng sau 2 tick, phần còn lại sau 3 tick.
export const SO = 3, CAT = 3, CHOT = 4;
export const BUOI = [
  [1040, 'BUY'], [1040], [1040], [1040], [1038], [1036.8], [1036.6], [1036.4], [1036.2], [1035],
  [1034, 'SELL'], [1034], [1034], [1034], [1031.5], [1030], [1029.8], [1029.6], [1029.4], [1028],
].map(([gia, th], i) => ({ gio: `10:${String(12 + i).padStart(2, '0')}`, gia, th: th ?? null }));

const dau = (c) => (c === 'BUY' ? 1 : -1);
// sua = false: chép luật từ sách, chỉ thêm tham số còn thiếu để code khỏi dừng. sua = true: bản đã sửa.
export function chayBuoi(sua, buoi = BUOI, so = SO) {
  let san = 0, tien = 0, lenh = [];
  const m = { chieu: null, qty: 0, gia: null, cho: 0 };
  const ra = buoi.map((b, t) => {
    for (const l of lenh) {
      const k = t === l.t + 2 ? Math.min(1, l.so) : t === l.t + 3 ? l.so - Math.min(1, l.so) : 0;
      if (!k) continue;
      san += k * dau(l.c); tien -= k * dau(l.c) * b.gia;
      if (sua) {
        m.cho -= k;
        if (m.qty && l.c !== m.chieu) { m.qty -= k; if (!m.qty) m.chieu = null; }
        else { m.gia = ((m.gia ?? 0) * m.qty + b.gia * k) / (m.qty + k); m.qty += k; m.chieu = l.c; }
      } else { m.qty = Math.abs(m.qty - k); m.chieu = m.qty ? l.c : null; m.gia = b.gia; m.cho = 0; }
    }
    lenh = lenh.filter((l) => t < l.t + 3);
    let gui = null;
    const dat = (c, k) => { gui = [c, k]; lenh.push({ t, c, so: k }); m.cho = k; };
    if (!(sua && m.cho)) {
      if (m.qty) { const lai = (b.gia - m.gia) * dau(m.chieu); if (lai >= CHOT || lai <= -CAT) dat(m.chieu === 'BUY' ? 'SELL' : 'BUY', m.qty); }
      else if (b.th) dat(b.th, so);
    }
    return { ...b, gui, san, may: m.qty * (m.chieu ? dau(m.chieu) : 0) };
  });
  return { dong: ra, san, lai: Math.round((tien + san * buoi.at(-1).gia) * 10) / 10 };
}

// ------------------------------------------------------------ Code Python
// Tên trong code là tiếng Anh và giống nhau ở hai bản, để nháp viết ở bản này chạy được ở bản kia.
const chuoi = JSON.stringify; // chuỗi JSON cũng là chuỗi Python hợp lệ
export const MAU = `class Trader:
    """${CODE.lop}"""

    def __init__(self, send, size=1, cut_loss=3, take_profit=4):
        self.send, self.size = send, size
        self.cut_loss, self.take_profit = cut_loss, take_profit
        self.side, self.qty = None, 0
        self.entry, self.pending = 0, 0

    def send_order(self, side, order_type, qty, closing):
        self.pending = qty
        self.send(side, qty)

    def on_price(self, price, signal=None):
        """${CODE.gia}"""
        if self.qty > 0:
            is_long = self.side == "BUY"
            profit = price - self.entry if is_long else self.entry - price
            if profit >= self.take_profit or profit <= -self.cut_loss:
                opposite = "SELL" if is_long else "BUY"
                self.send_order(opposite, "LO", self.qty)
        elif signal:
            self.send_order(signal, "LO", self.size)

    def on_fill(self, side, qty, price):
        """${CODE.khop}"""
        self.pending -= qty
        self.qty = abs(self.qty - qty)
        self.side = side if self.qty > 0 else None
        self.entry = price
`;
export const KIEM = `_BUOI = ${JSON.stringify(BUOI.map((b) => [b.gia, b.th])).replaceAll('null', 'None')}
def _tao(size=1):
    ds = []
    return Trader(lambda c, k: ds.append((c, k)), size), ds
def _mot():
    m, ds = _tao(); m.on_price(1040, "BUY"); return ds
def _hai():
    m, ds = _tao(); m.on_price(1040, "BUY"); m.on_price(1040.2, "BUY"); return len(ds)
def _ba():
    m, ds = _tao(); m.on_price(1040, "BUY"); m.on_fill("BUY", 1, 1040)
    for g in (1036.8, 1036.5, 1036.1): m.on_price(g)
    return ds
def _bon():
    m, _ = _tao(3); m.on_price(1040, "BUY"); m.on_fill("BUY", 1, 1040); m.on_fill("BUY", 2, 1040); return m.qty, m.side
def _nam():
    m, _ = _tao(3); m.on_price(1040, "BUY"); m.on_fill("BUY", 3, 1040); m.on_price(1036); m.on_fill("SELL", 1, 1036)
    return m.qty, m.side, m.entry
def _sau():
    m, ds = _tao(); m.on_price(1040, "SELL"); m.on_fill("SELL", 1, 1040); m.on_price(1036); m.on_fill("BUY", 1, 1036)
    return ds, m.qty, m.side
def _buoi():
    hang, san, lech, dem = [], 0, 0, 0
    def gui(c, k):
        nonlocal dem
        dem += 1; hang.append([t, c, k])
    m, t = Trader(gui, ${SO}), 0
    for t, (g, th) in enumerate(_BUOI):
        for l in list(hang):
            k = min(1, l[2]) if t == l[0] + 2 else l[2] - min(1, l[2]) if t == l[0] + 3 else 0
            if k:
                san += k if l[1] == "BUY" else -k
                m.on_fill(l[1], k, g)
        m.on_price(g, th)
        lech += san != (m.qty if m.side == "BUY" else -m.qty)
        if dem > 40: break
    return {"orders": dem, "mismatched_ticks": lech, "final_position": san}
kiem(${chuoi(TEST.mot)}, _mot, [("BUY", 1)],
     goi_y=${chuoi(TEST.motGoiY)})
kiem(${chuoi(TEST.hai)}, _hai, 1)
kiem(${chuoi(TEST.ba)}, _ba, [("BUY", 1), ("SELL", 1)],
     goi_y=${chuoi(TEST.baGoiY)})
kiem(${chuoi(TEST.bon)}, _bon, (3, "BUY"),
     goi_y=${chuoi(TEST.bonGoiY)})
kiem(${chuoi(TEST.nam)}, _nam, (2, "BUY", 1040),
     goi_y=${chuoi(TEST.namGoiY)})
kiem(${chuoi(TEST.sau)}, _sau, ([("SELL", 1), ("BUY", 1)], 0, None))
kiem(${chuoi(TEST.buoi)}, _buoi, {"orders": 4, "mismatched_ticks": 0, "final_position": 0},
     goi_y=${chuoi(TEST.buoiGoiY)})
`;
export const LOI_GIAI = `class Trader:
    def __init__(self, send, size=1, cut_loss=3, take_profit=4):
        self.send, self.size = send, size
        self.cut_loss, self.take_profit = cut_loss, take_profit
        self.side, self.qty = None, 0
        self.entry, self.pending = 0, 0

    def send_order(self, side, order_type, qty):
        self.pending = qty
        self.send(side, qty)

    def on_price(self, price, signal=None):
        if self.pending > 0:                  # ${CODE.cho}
            return
        if self.qty > 0:
            is_long = self.side == "BUY"
            profit = price - self.entry if is_long else self.entry - price
            if profit >= self.take_profit or profit <= -self.cut_loss:
                opposite = "SELL" if is_long else "BUY"
                self.send_order(opposite, "LO", self.qty)
        elif signal:
            self.send_order(signal, "LO", self.size)

    def on_fill(self, side, qty, price):
        self.pending -= qty
        if self.qty > 0 and side != self.side:  # ${CODE.dong}
            self.qty -= qty
            if self.qty == 0:
                self.side = None
        else:                                   # ${CODE.mo}
            total = self.entry * self.qty + price * qty
            self.qty += qty
            self.entry = total / self.qty
            self.side = side
`;
