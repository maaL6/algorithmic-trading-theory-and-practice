import { num } from '../../core/format.js';
import { BAN, CAN, MAT } from './canh.js';
import { E_BOT, XAC_NHAN } from './mo-phong.js';

export const CHU = [
  `Tin giả: giá rơi trong 3 phút rồi hồi hết. Bot bán ngay thì khớp khi giá đã rơi ${num(BAN, 1)}%, sau đó phải mua lại, mất ${num(-MAT.ban.gia, 1)} triệu. Ai chờ thì không mất gì.`,
  `Tin thật: giá không hồi nữa. Bán ngay vẫn chỉ mất ${num(-MAT.ban.that, 1)} triệu. Chờ nguồn thứ hai thì giá đã rơi ${num(XAC_NHAN, 1)}%, mất ${num(-MAT.cho.that, 1)} triệu.`,
  `Vậy tin phải chắc tới đâu mới nên bán ngay? Bot khớp ở mức rơi ${num(E_BOT[0], 1)}% thì cần ${CAN[0]} trong 100 tin là thật. Bot chậm, khớp ở ${num(E_BOT[2], 1)}%, thì cần tới ${CAN[1]} tin.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: bán ngay theo tin hay chờ xác nhận', gia: 'Nếu tin giả, giá thay đổi %', that: 'Nếu tin thật, giá thay đổi %', ban: 'bot bán', nguonHai: 'nguồn thứ hai', banNgay: 'Bán ngay', cho: 'Chờ nguồn thứ hai',
  trieu: (x) => `${x} triệu`, can: (n) => `Cần ${n} tin thật`, nhanh: 'thì bot nhanh mới đáng bán ngay', cham: 'thì bot chậm mới đáng bán ngay', motO: 'Mỗi ô là một tin, tất cả 100 tin',
};
