// Lệnh mua chờ trong hai thị trường. Máy chấm thấy từng giao dịch và cả hàng người chờ;
// người học chỉ thấy giá cuối của mỗi lần cập nhật, như dữ liệu ngoài đời.
import { rng } from '../../core/rng.js';
import { CODE, TEN_CHO, TEST } from './chu.js';

export const NHIP = 40, SO_LENH = 1000;
// an: số giao dịch ẩn trong một lần cập nhật. kl: khối lượng lớn nhất của một giao dịch. cho: hàng chờ trước bạn, nhiều nhất.
// duoi: đặt thấp hơn giá hiện tại mấy bước giá.
export const CHO = {
  vang: { ten: TEN_CHO.vang, an: 1, kl: 20, cho: 2000, duoi: 2, goc: 25_000, buoc: 50, hat: 33 },
  dong: { ten: TEN_CHO.dong, an: 10, kl: 60, cho: 1000, duoi: 5, goc: 1200, buoc: 0.1, hat: 34 },
};
function motLenh(r, c) {
  const X = -c.duoi, truoc = Math.floor(r() * (c.cho + 1)), gia = [], kl = [];
  let p = 0, hang = truoc, that = false, taiX = 0;
  for (let t = 0; t < NHIP; t++) {
    let v = 0;
    for (let s = 0; s < c.an; s++) {
      const u = r(), q = 1 + Math.floor(r() * c.kl);
      p += u < 0.25 ? -1 : u < 0.5 ? 1 : 0;
      v += q;
      if (that) continue;
      if (p < X) that = true;                         // giá xuyên qua: cả hàng ở X đã khớp
      else if (p === X) { hang -= q; taiX += q; if (hang <= 0) that = true; }
    }
    gia.push(p); kl.push(v);
  }
  const day = Math.min(...gia);
  // cuoi: giá sau 40 lần cập nhật so với giá đặt, tính bằng bước giá. Cũng là lãi lỗ nếu mua được.
  return { gia, kl, truoc, taiX, that, cham: day <= X, xuyen: day < X, cuoi: gia[NHIP - 1] - X };
}
export function chayCho(k, n = SO_LENH, hat = CHO[k].hat, doi = {}) { const r = rng(hat), c = { ...CHO[k], ...doi }; return Array.from({ length: n }, () => motLenh(r, c)); }
// Tính trên 60.000 lệnh, cổ phiếu vắng: lãi mỗi cổ phiếu của lệnh khớp thật (đồng), và số lần mua được trong 100 lần chỉ chạm
// khi hàng chờ trước bạn trung bình 50 lô. bai.test.js tính lại.
export const NHIEU_LENH = { that: -49, choNgan: 35 };
const nho = {};
export const lenhCua = (k) => (nho[k] ??= chayCho(k));

const tb = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);
// So một luật khớp với khớp thật. bao(o, i): luật có báo khớp lệnh thứ i không.
export function cham(ds, bao) {
  const b = ds.map(bao), ma = ds.filter((o, i) => b[i] && !o.that), khop = ds.filter((_, i) => b[i]);
  return { khop: khop.length, ma: ma.length, sot: ds.filter((o, i) => !b[i] && o.that).length, lai: tb(khop.map((o) => o.cuoi)), laiMa: tb(ma.map((o) => o.cuoi)) };
}
export const LUAT = { cham: (o) => o.cham, xuyen: (o) => o.xuyen, that: (o) => o.that };
export const chiCham = (ds) => ds.filter((o) => o.cham && !o.xuyen);
export const giaThat = (k, p) => CHO[k].goc + p * CHO[k].buoc;

// ------------------------------------------------------------ Mã Python
// Tên trong code là tiếng Anh và giống nhau ở hai bản, để nháp viết ở bản này chạy được ở bản kia.
const chuoi = JSON.stringify; // chuỗi JSON cũng là chuỗi Python hợp lệ
export const MAU = `def fill(order, tick):
    """${CODE.mau}
    """
    if tick["price"] <= order["price"]:
        return order["remaining"]
    return 0
`;
export const KIEM = `def _order(side="BUY", remaining=3):
    return {"side": side, "price": 1199.5, "remaining": remaining, "placed_at": 100}
def _tick(price, volume=10, time=104):
    return {"price": price, "volume": volume, "time": time}

kiem(${chuoi(TEST.xuyen)}, lambda: fill(_order(), _tick(1199.4)), 3)
kiem(${chuoi(TEST.cham)}, lambda: fill(_order(), _tick(1199.5)), 0,
     goi_y=${chuoi(TEST.chamGoiY)})
kiem(${chuoi(TEST.motPhan)}, lambda: fill(_order(), _tick(1199.3, volume=2)), 2)
kiem(${chuoi(TEST.giaCu)}, lambda: fill(_order(), _tick(1198.0, time=99)), 0,
     goi_y=${chuoi(TEST.giaCuGoiY)})
kiem(${chuoi(TEST.cungGiay)}, lambda: fill(_order(), _tick(1198.0, time=100)), 0,
     goi_y=${chuoi(TEST.cungGiayGoiY)})
kiem(${chuoi(TEST.ban)}, lambda: fill(_order("SELL"), _tick(1199.6)), 3)
kiem(${chuoi(TEST.banChuaToi)}, lambda: [fill(_order("SELL"), _tick(p)) for p in (1199.5, 1199.2)], [0, 0])
`;
export const LOI_GIAI = `def fill(order, tick):
    if tick["time"] <= order["placed_at"]:
        return 0  # ${CODE.coTruoc}
    if order["side"] == "BUY":
        through = tick["price"] < order["price"]
    else:
        through = tick["price"] > order["price"]
    if not through:
        return 0  # ${CODE.chiCham}
    return min(order["remaining"], tick["volume"])
`;

// Đưa hai thị trường vào Python: mỗi giá là một ký tự, mỗi khối lượng là một ký tự.
const LECH = 78;
export const goiChuoi = (ds) => ds.map((o) => o.gia.map((p, t) => String.fromCharCode(LECH + Math.max(-40, Math.min(40, p)), 48 + Math.min(70, o.kl[t]))).join('')).join('');
// Hàm của người học có print thì chữ in ra bị nuốt đi, để không làm trôi mất kết quả.
export const DO = () => `

import contextlib as _ctx, io as _io, json as _json
def _do(chuoi, goc, buoc, duoi):
    ra = []
    for i in range(0, len(chuoi), ${NHIP * 2}):
        doan, lenh = chuoi[i:i + ${NHIP * 2}], {"side": "BUY", "price": round(goc - duoi * buoc, 1), "remaining": 1, "placed_at": 0}
        ra.append("1" if any(fill(dict(lenh), {"price": round(goc + (ord(doan[k]) - ${LECH}) * buoc, 1), "volume": ord(doan[k + 1]) - 48, "time": k // 2 + 1}) for k in range(0, len(doan), 2)) else "0")
    return "".join(ra)
with _ctx.redirect_stdout(_io.StringIO()):
    _kq = [${['vang', 'dong'].map((k) => `_do(${JSON.stringify(goiChuoi(lenhCua(k)))}, ${CHO[k].goc}, ${CHO[k].buoc}, ${CHO[k].duoi})`).join(', ')}]
print("\\n@@" + _json.dumps(_kq))
`;
// Trả về { vang: [báo khớp, lệnh ma, bỏ sót, lãi trung bình tính bằng bước giá], dong: … }.
export function docDo(chu) {
  const dong = String(chu).split('\n').filter((d) => d.startsWith('@@')).pop();
  try {
    const x = JSON.parse(dong.slice(2));
    if (!Array.isArray(x) || x.length !== 2 || !x.every((s) => new RegExp(`^[01]{${SO_LENH}}$`).test(s))) return null;
    return Object.fromEntries(['vang', 'dong'].map((k, i) => { const c = cham(lenhCua(k), (_, j) => x[i][j] === '1'); return [k, [c.khop, c.ma, c.sot, Math.round(c.lai * 100) / 100]]; }));
  } catch { return null; }
}
