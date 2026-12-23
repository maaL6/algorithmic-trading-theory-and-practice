// Một ngày 300 nhịp của một con bot nhỏ. Sàn giả có ba thứ khó chịu của sàn thật: mạng đứt, lệnh bị từ chối, và cả hai đều không báo.
// Bản JS dưới đây chỉ để vẽ; test chạy đúng mã Python trong MAU và so từng lệnh với bản JS.
import { rng, normal } from '../../core/rng.js';
import { PHI_THAT, TRUOT_THAT } from '../../sim/ban.js';
import { CODE, SAN_NOI, TEST } from './chu.js';

export const N = 20, NHIP = 300;
export const HAO = Math.round((PHI_THAT + TRUOT_THAT) * 100) / 100; // điểm cho một vòng mua rồi bán
export const HAT = 54582, BUOC = 1.6; // giá đi ngẫu nhiên, không có xu hướng; hạt giống được chọn để một ngày gặp đủ sự cố
const day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export const MAT = day(120, 124);                        // những nhịp mạng đứt
export const TU_CHOI = [...day(60, 75), ...day(200, 212)]; // những nhịp máy chủ bận, lệnh bị từ chối

export function taoGia(hat = HAT) {
  const r = rng(hat), g = []; let p = 1900;
  for (let i = 0; i < NHIP; i++) { p += BUOC * normal(r); g.push(Math.round(p * 10) / 10); }
  return g;
}
export const GIA = taoGia();

const tb21 = (g) => g.slice(-N - 1).reduce((s, x) => s + x, 0) / N;
const tb20 = (g) => (g.length < N ? null : g.slice(-N).reduce((s, x) => s + x, 0) / N);
// kieu: 'goc' là mã thực tập sinh gửi; 'b' là chỉ chữa dòng B; 'dung' là lời giải.
export function chayBot(kieu, gia = GIA, mat = MAT, tuChoi = TU_CHOI) {
  const ds = [], tb = [], lenh = []; let nghi = 0, that = 0, chet = null;
  for (let n = 1; n <= gia.length; n++) {
    if (mat.includes(n)) { if (kieu === 'dung') { tb.push(tb[tb.length - 1] ?? null); continue; } chet = n; break; }
    const p = gia[n - 1]; ds.push(p);
    const t = kieu === 'goc' ? tb21(ds) : tb20(ds); tb.push(t);
    if (t === null) continue;
    if (kieu === 'dung') nghi = that;
    const chieu = p > t && nghi === 0 ? 1 : p < t && nghi === 1 ? -1 : 0;
    if (!chieu) continue;
    const khop = tuChoi.includes(n) ? 0 : 1;
    lenh.push([n, chieu, khop]); that += chieu * khop; nghi += chieu;
  }
  return { lenh, chet, tb };
}
// Tài khoản thật sau từng nhịp, suy từ các lệnh đã khớp. Bot chết rồi thì vị thế vẫn nằm đó.
export function taiKhoan(lenh) {
  const v = new Array(NHIP + 1).fill(0);
  for (const [n, chieu, khop] of lenh) if (khop) for (let i = n; i <= NHIP; i++) v[i] += chieu;
  return v;
}
export function tomTat({ lenh, chet }, gia = GIA) {
  const v = taiKhoan(lenh), khop = lenh.filter((l) => l[2]);
  let lai = 0; for (let n = 1; n < NHIP; n++) lai += v[n] * (gia[n] - gia[n - 1]);
  lai -= (HAO / 2) * (khop.length + Math.abs(v[NHIP])); // cuối ngày còn giữ thì tính như phải đóng
  return { song: chet ? chet - 1 : NHIP, gui: lenh.length, tuChoi: lenh.length - khop.length, thap: Math.min(...v), cao: Math.max(...v), cuoi: v[NHIP], lai };
}

// ------------------------------------------------------------------ Phần Python
// Tên trong code là tiếng Anh và giống nhau ở hai bản, để nháp viết ở bản này chạy được ở bản kia.
const chuoi = JSON.stringify; // chuỗi JSON cũng là chuỗi Python hợp lệ
export const MAU = `N = 20  # ${CODE.n}

class Bot:
    def __init__(self, exchange):
        self.exchange = exchange
        self.prices = []
        self.position = 0  # ${CODE.nho}

    def step(self):
        p = self.exchange.get_price()  # A
        self.prices.append(p)
        avg = sum(self.prices[-N-1:]) / N  # B
        if p > avg and self.position == 0:
            self.exchange.send("BUY", 1)  # C
            self.position = 1  # D
        elif p < avg and self.position == 1:
            self.exchange.send("SELL", 1)
            self.position = 0
`;

export const LOI_GIAI = `N = 20  # ${CODE.n}

class Bot:
    def __init__(self, exchange):
        self.exchange = exchange
        self.prices = []

    def step(self):
        try:
            p = self.exchange.get_price(timeout=2)
        except TimeoutError:
            print(${chuoi(CODE.boQua)})
            return
        self.prices.append(p)
        if len(self.prices) < N:
            return  # ${CODE.chuaDu}
        avg = sum(self.prices[-N:]) / N
        position = self.exchange.position()  # ${CODE.hoi}
        if p > avg and position == 0:
            self.exchange.send("BUY", 1)
        elif p < avg and position == 1:
            self.exchange.send("SELL", 1)
`;

// Sàn giả. _Hang không thuộc Exception để "except Exception" không che được; cờ treo vẫn bật nếu mã bắt cả BaseException.
// _run trả về (sàn, vị thế sau từng nhịp, bot dừng vì đâu). Lỗi nào không phải TimeoutError thì kèm cả câu báo lỗi, vì người học cần đọc nó.
export const SAN = `
class _Hang(BaseException):
    pass

class _Exchange:
    def __init__(self, prices, down=(), busy=()):
        self._prices, self._down, self._busy = prices, set(down), set(busy)
        self._n, self._held, self._orders, self._hung = 0, 0, [], False

    def get_price(self, timeout=None):
        if self._n in self._down:
            if timeout is None:
                self._hung = True
                raise _Hang()
            raise TimeoutError(${chuoi(SAN_NOI.quaHan)}.format(timeout=timeout))
        return self._prices[self._n - 1]

    def send(self, side, qty=1):
        sign = {"BUY": 1, "SELL": -1}.get(str(side).upper())
        if sign is None or not isinstance(qty, int) or qty < 1:
            raise ValueError(${chuoi(SAN_NOI.lenhSai)})
        filled = self._n not in self._busy
        self._orders.append([self._n, sign * qty, int(filled)])
        if filled:
            self._held += sign * qty

    def position(self):
        return self._held

def _run(prices, down=(), busy=()):
    ex, trail, dead = _Exchange(prices, down, busy), [], None
    bot = Bot(ex)
    for i in range(1, len(prices) + 1):
        ex._n = i
        try:
            bot.step()
        except _Hang:
            pass
        except Exception as e:
            if not trail:
                raise
            dead = (i, type(e).__name__ if isinstance(e, TimeoutError) else type(e).__name__ + ': ' + str(e))
        if ex._hung:
            dead = (i, None)
        if dead:
            break
        trail.append(ex._held)
    return ex, trail, dead
`;

const dsGia = `[${GIA.join(', ')}]`;
const caNgay = (n, a, b) => TEST.caNgay.replace('{n}', n).replace('{a}', a).replace('{b}', b);
export const KIEM = `${SAN}
_DAY = (${dsGia}, range(${MAT[0]}, ${MAT[MAT.length - 1] + 1}), [${TU_CHOI.join(', ')}])

def _where(dead):
    if dead[1] is None:
        return ${chuoi(TEST.treo)}.format(n=dead[0])
    return ${chuoi(TEST.dung)}.format(n=dead[0], loi=dead[1])

def _early():
    ex, trail, dead = _run([100 + i % 3 for i in range(19)])
    return _where(dead) if dead else len(ex._orders)

def _average():
    ex, trail, dead = _run([200] + [100] * 19 + [101, 90])
    return _where(dead) if dead else trail[-2:]

def _network():
    ex, trail, dead = _run([100] * 25 + [101], down=range(21, 26))
    return _where(dead) if dead else ${chuoi(TEST.songDu)}.format(giu=trail[-1])

def _rejected():
    ex, trail, dead = _run([100] * 20 + [101, 90, 90], busy=[21])
    return _where(dead) if dead else trail[-3:]

def _whole_day():
    ex, trail, dead = _run(*_DAY)
    if dead:
        return _where(dead) + ${chuoi(TEST.bo)}.format(giu=trail[-1] if trail else 0)
    return ${chuoi(TEST.caNgay)}.format(n=len(trail), a=min(trail), b=max(trail))

kiem(${chuoi(TEST.som)}, _early, 0, goi_y=${chuoi(TEST.somGoiY)})
kiem(${chuoi(TEST.trungBinh)}, _average, [1, 0],
     goi_y=${chuoi(TEST.trungBinhGoiY)})
kiem(${chuoi(TEST.mang)}, _network, ${chuoi(TEST.songDu.replace('{giu}', 1))},
     goi_y=${chuoi(TEST.mangGoiY)})
kiem(${chuoi(TEST.tuChoi)}, _rejected, [0, 0, 0],
     goi_y=${chuoi(TEST.tuChoiGoiY)})
kiem(${chuoi(TEST.chayLai.replace('{n}', NHIP))}, _whole_day, ${chuoi(caNgay(NHIP, 0, 1))})
`;

// Chạy bot của người học cả ngày, in các lệnh ra một dòng JSON để đặt cạnh hai con bot kia.
export const DO = `
${SAN}
import json as _json
_s, _v, _c = _run(${dsGia}, range(${MAT[0]}, ${MAT[MAT.length - 1] + 1}), [${TU_CHOI.join(', ')}])
print("\\n@@" + _json.dumps(_s._orders[:300]))
`;
export const lenhHop = (x) => Array.isArray(x) && x.length <= NHIP && x.every((l) => Array.isArray(l) && l.length === 3 && l.every(Number.isInteger) && l[0] >= 1 && l[0] <= NHIP && Math.abs(l[1]) >= 1 && Math.abs(l[1]) <= 9 && (l[2] === 0 || l[2] === 1));
export function docDo(chu) {
  try {
    const x = JSON.parse(String(chu).split('\n').filter((d) => d.startsWith('@@')).pop().slice(2));
    return lenhHop(x) ? x : null;
  } catch { return null; }
}

// Bốn chỗ dừng khi phát lại ngày đầu của bot gốc, cộng hết phiên.
export const DUNG = [1, 21, 119, 120, NHIP];
