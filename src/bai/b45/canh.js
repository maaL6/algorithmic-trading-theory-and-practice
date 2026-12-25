// Cảnh của bài 45. Bước 1: một cặp thắng thua ở leverage 5 lần, rồi lặp 1.500 cặp. Bước 2 và 3: kéo leverage từ 1 lên Kelly rồi lên 5,
// 200 desk là 200 chấm, nét trắng là đường đi của desk điển hình.
import { doan, em, giua } from '../../core/nhip.js';
import { desks, EX, kellyInvest, LOST, pairReturn, typicalReturn } from '../../sim/kelly.js';

export const GIAY = [6, 4.5, 5];
export const CAO = 5, KELLY = kellyInvest(EX.p, EX.loss, EX.win), CAP = EX.trades / 2;
export const THANG = 1 + EX.win * CAO, THUA = 1 - EX.loss * CAO;
export const dienHinh = (L) => 1 + typicalReturn(L);

export function khung(t) {
  const [a, b, c] = GIAY;
  if (t <= a) { // đúng ranh giới thì vẫn là khung cuối của bước trước, để dừng ở đó đọc được
    const n = Math.round(CAP * em(doan(t, 3.2, a - 0.7)));
    const von = n ? (1 + pairReturn(CAO)) ** n : t < 1.5 ? giua(1, THANG, em(doan(t, 0.5, 1.2))) : giua(THANG, THANG * THUA, em(doan(t, 1.6, 2.3)));
    return { cap: true, von, n };
  }
  const L = t <= a + b ? giua(1, KELLY, em(doan(t, a + 0.7, a + b - 0.8))) : giua(KELLY, CAO, em(doan(t, a + b + 0.2, a + b + c - 0.9)));
  const von = desks(L);
  return { cap: false, L, von, lo: von.filter((x) => x < LOST).length, ro: doan(t, a, a + 0.4) };
}
