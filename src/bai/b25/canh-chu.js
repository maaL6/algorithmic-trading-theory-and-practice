import { num, pct } from '../../core/format.js';
import { N1, N2, TANG, TB } from './canh.js';
import { DAO, LECH, MOC, NGUOC, SO_TT } from './mo-phong.js';

const p = (n) => pct(NGUOC[n] / SO_TT, NGUOC[n] < 10 ? 1 : 0);
export const CHU = [
  `Mỗi ô là một lần giá đã tăng năm phiên liền, đặt theo kết quả năm phiên sau đó. ${N1} lần đầu có ${TANG} lần tăng tiếp, trung bình +${num(TB[0], 1)}%. Nhìn vậy ai cũng muốn mua theo đà.`,
  `Xem tiếp tới ${N2} lần thì số trung bình lùi sang bên kia vạch 0, còn −${num(-TB[1], 1)}%. Sự thật chỉ lệch có ${num(LECH, 1)}%, mà mỗi lần dao động cỡ ${DAO}%, nên ít lần quá thì không thấy được.`,
  `Làm lại ở ${num(SO_TT)} thị trường. Xem ${N1} lần thì ${p(N1)} số thị trường cho kết luận sai hướng. Xem ${MOC[2]} lần còn ${p(MOC[2])}, xem ${N2} lần thì chỉ còn ${p(N2)}.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: vì sao 20 lần tương tự là quá ít', lan: (n) => `${n} lần tương tự`, tang: (n) => `${n} lần tăng tiếp`, tb: (x) => `trung bình ${x}`,
  nghin: (a, n) => `${a} thị trường, mỗi nơi xem ${n} lần`, sai: 'sai hướng', dung: 'đúng hướng',
};
