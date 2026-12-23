// Hai cách chia tiền theo P/E, viết lại bằng JS để vẽ. Mã Python của ô viết code cũng nằm ở đây để test chạy thật được.
import { CODE, TEST } from './chu.js';

export const MA = ['A', 'B', 'C', 'D', 'E'];
export const SACH = { A: 5, B: 7, C: 10, D: 13, E: 15 }; // bảng tr. 67
export const CA_E = [15, 40, 60, -3];                     // P/E của E trong bốn tình huống
export const PHI_VONG = 0.0035;                           // thuế phí một vòng mua rồi bán cổ phiếu, tr. 32
export const TIEN = 1e9;

// Cách trong bảng của sách (A là 15/50, E là 5/50): mã rẻ nhất nhận P/E của mã đắt nhất, rồi chia cho tổng.
export function hoanDoi(pe) {
  const ma = Object.keys(pe).sort((a, b) => pe[a] - pe[b]);
  const doi = Object.values(pe).sort((a, b) => b - a), tong = doi.reduce((s, x) => s + x, 0);
  return Object.fromEntries(ma.map((m, i) => [m, doi[i] / tong]));
}
// Chia theo 1 ÷ P/E, công ty lỗ thì bằng 0.
export function nghichDao(pe) {
  const d = Object.entries(pe).map(([m, x]) => [m, x > 0 ? 1 / x : 0]), tong = d.reduce((s, [, x]) => s + x, 0);
  return Object.fromEntries(d.map(([m, x]) => [m, tong ? x / tong : 0]));
}
export const voiE = (e) => ({ ...SACH, E: e });
export const phiNam = (lan, thay = 0.5) => lan * thay * PHI_VONG;

// Tên trong code là tiếng Anh và giống nhau ở hai bản, để nháp viết ở bản này chạy được ở bản kia.
const chuoi = JSON.stringify; // chuỗi JSON cũng là chuỗi Python hợp lệ
export const MAU = `def weights(pe):
    """${CODE.mau}"""
    tickers = sorted(pe, key=pe.get)             # ${CODE.reDau}
    flipped = sorted(pe.values(), reverse=True)  # ${CODE.datDau}
    total = sum(flipped)
    return {t: x / total for t, x in zip(tickers, flipped)}


book = {"A": 5, "B": 7, "C": 10, "D": 13, "E": 15}
for t, w in weights(book).items():
    print(t, f"{w:.1%}")
`;

export const KIEM = `_BOOK = {"A": 5, "B": 7, "C": 10, "D": 13, "E": 15}
def _w(**changes):
    return weights({**_BOOK, **changes})

kiem(${chuoi(TEST.tong)}, lambda: sum(_w().values()), 1)
kiem(${chuoi(TEST.thuTu)}, lambda: [round(_w()[t], 3) for t in "ABCDE"],
     lambda v: all(a > b for a, b in zip(v, v[1:])), can=${chuoi(TEST.thuTuCan)})
kiem(${chuoi(TEST.tinE)}, lambda: round(max(abs(_w(E=40)[t] - _w()[t]) for t in "ABCD"), 3),
     lambda v: v <= 0.1, can=${chuoi(TEST.tinECan)})
kiem(${chuoi(TEST.loE)}, lambda: _w(E=-3).get("E", 0), 0)
kiem(${chuoi(TEST.loConLai)}, lambda: [round(_w(E=-3)[t], 3) for t in "ABCD"],
     lambda v: min(v) >= 0 and abs(sum(v) - 1) < 0.01, can=${chuoi(TEST.loConLaiCan)})
kiem(${chuoi(TEST.loHet)}, lambda: sum(weights({t: -2 for t in "ABCDE"}).values()), 0,
     goi_y=${chuoi(TEST.loHetGoiY)})
`;

export const LOI_GIAI = `def weights(pe):
    # ${CODE.diem}
    score = {t: 1 / x if x > 0 else 0 for t, x in pe.items()}
    total = sum(score.values())
    if total == 0:
        return score  # ${CODE.tienMat}
    return {t: s / total for t, s in score.items()}
`;

// Chạy lại đúng hàm người học vừa viết trên bốn tình huống, in ra một dòng JSON để vẽ cạnh hàm cũ.
export const DO = `

import json as _json
print("\\n@@" + _json.dumps([[round(float(weights({"A": 5, "B": 7, "C": 10, "D": 13, "E": e}).get(m, 0)), 4) for m in "ABCDE"] for e in (${CA_E.join(', ')})]))
`;
export function docDo(chu) {
  const dong = String(chu).split('\n').filter((d) => d.startsWith('@@')).pop();
  try {
    const x = JSON.parse(dong.slice(2));
    return bangHop(x) ? x : null;
  } catch { return null; }
}
export const bangHop = (x) => Array.isArray(x) && x.length === CA_E.length && x.every((h) => Array.isArray(h) && h.length === MA.length && h.every((v) => typeof v === 'number' && Math.abs(v) <= 5));
