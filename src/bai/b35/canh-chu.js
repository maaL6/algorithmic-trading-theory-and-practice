import { num } from '../../core/format.js';
import { CHON, DINH, NEN, THEM } from './canh.js';
import { GIEO, TOI_DA } from './mo-phong.js';

const s2 = (x) => num(x, 2), c = THEM.find((b) => b.j === CHON);
export const CHU = [
  `Thuật toán đã có hai luật thật, Sharpe trên training set là ${s2(NEN.hl)}. Máy thử thêm từng luật trong ${THEM.length} luật vô nghĩa rồi lấy luật cao điểm nhất. Thử nhiều như vậy thì kiểu gì cũng có một luật tình cờ hợp: ${s2(c.hl)}.`,
  `Vẫn ${THEM.length} luật đó, chạy sang năm sau. Chúng vô nghĩa nên thêm luật nào cũng chỉ làm Sharpe giảm. Luật vừa được chọn kéo Sharpe từ ${s2(NEN.ns)} xuống ${s2(c.ns)}: nó chỉ hợp với noise của training set.`,
  `Trung bình ${num(GIEO.SO_VAN)} lượt, thêm đủ ${TOI_DA} luật thì Sharpe trên training set lên ${s2(GIEO.hl[TOI_DA - 1])}. Còn năm sau thì cao nhất ở ${DINH + 1} luật, ${s2(GIEO.ns[DINH])}, rồi tụt xuống ${s2(GIEO.ns[TOI_DA - 1])}. Khoảng hở đó là overfitting.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: vì sao thêm luật thì bị overfit', dau: ['Chấm trên training set', 'Chạy tiếp sang năm sau', 'Càng nhiều luật, hai đường càng xa nhau'], chon: (x) => `Máy chọn luật “${x}”`, truoc: (x) => `trước khi thêm ${x}`,
  truc: ['Sharpe sau khi thêm từng luật', 'Sharpe năm sau của từng luật', 'Sharpe theo số luật'], training: 'training set', namSau: 'năm sau',
};
