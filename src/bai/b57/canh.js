// Cảnh bài 57: đặt từng mã lên cân, bên phải là mua ròng, bên trái là bán ròng. Lấy ba mã ngoài rổ VN30 ra thì cân nghiêng sang bên kia.
import { buocCua, doan, em } from '../../core/nhip.js';
import { cong, DUNG, ID_MA, lenh, MA, rong } from './mo-phong.js';

export const GIAY = [5, 4, 4.5];
// Thứ tự đặt lên cân cũng là thứ tự chồng từ dưới lên, nên ba mã ngoài rổ nằm trên cùng.
export const XEP = ['c', 'b', 'a', 'e', 'd', 'g', 'f', 'h', 'k'];
const BO = { h: [1, 0.6], g: [2, 0.5], k: [2, 1.9] }; // bước nào, giây nào thì nhấc ra
export const TONG = [cong(ID_MA), cong(ID_MA.filter((x) => x !== 'h')), cong(DUNG)];
export const LENH = TONG.map(lenh);
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const ma = XEP.map((id, j) => {
    const vao = i ? 1 : em(doan(s, 0.4 + j * 0.36, 0.9 + j * 0.36)), b = BO[id], bo = b && i >= b[0] ? (i > b[0] ? 1 : em(doan(s, b[1], b[1] + 1.1))) : 0;
    return { id, rong: rong(id), vao, bo, ngoai: !DUNG.includes(id) };
  });
  return { i, ma, tong: ma.reduce((a, m) => a + m.rong * m.vao * (1 - m.bo), 0) };
}
export const tenMa = Object.fromEntries(MA.map((m) => [m.id, m.ten]));
