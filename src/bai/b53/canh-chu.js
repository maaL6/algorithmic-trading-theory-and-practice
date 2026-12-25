import { num } from '../../core/format.js';
import { DOC, LECH, TIN } from './canh.js';
import { LUOT, SO_PHIEN } from './mo-phong.js';

export const CHU = [
  'Lệnh mua khớp, hai bên cùng ghi 1 hợp đồng. Tới lệnh bán thì không khớp, nhưng phần mềm cứ gửi xong là coi như đã bán. Nó ghi 0, còn tài khoản vẫn giữ 1.',
  `Không ai báo lại cho phần mềm nên chỗ lệch cứ nằm đó rồi cộng dồn. Hết ${LUOT} round trip, ${TIN.hutMua} lệnh mua và ${TIN.hutBan} lệnh bán bị hụt, tài khoản đang short ${num(-TIN.cuoi)}. Chạy ${SO_PHIEN} phiên thì ${LECH} phiên lệch như vậy.`,
  `Vẫn phiên đó, giờ phần mềm hỏi tài khoản đang giữ gì trước mỗi lệnh rồi chỉ gửi phần còn thiếu. Vẫn có ${DOC.hutMua + DOC.hutBan} lệnh hụt, nhưng chỗ lệch không còn cộng dồn và cuối phiên tài khoản về đúng 0.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: phần mềm nghĩ một đằng, tài khoản giữ một nẻo', nghi: 'Phần mềm ghi', that: 'Tài khoản giữ', mua: 'Mua 1', ban: 'Bán 1', hut: '✕ không khớp', hoi: 'Đang giữ mấy?', khop: 'khớp nhau', lech: 'lệch nhau',
  truc: 'Tài khoản sau mỗi round trip', luot: (n, m) => `${n} trên ${m}`, vach: 'vạch vàng: đúng ra phải về 0',
};
