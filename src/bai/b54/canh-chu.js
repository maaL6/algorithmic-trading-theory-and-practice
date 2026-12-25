import { num } from '../../core/format.js';
import { HAO, KHACH2, LAI_CAO, TIEN_BOT } from './canh.js';

const [moi, cu] = KHACH2, sau = (k, n) => num(Math.abs(k.moi * n), Math.abs(k.moi * n) < 10 ? 1 : 0);
export const CHU = [
  `Mỗi ô là một lệnh, ô to hay nhỏ theo số tiền. Tự bấm tay nửa năm, người mới vào ${moi.tay} lệnh, lệnh nào cũng lỗ một chút tiền phí, mất ${sau(moi, moi.tay)} triệu. Nhà đầu tư 12 năm vào ${cu.tay} lệnh, trung bình lãi ${sau(cu, cu.tay)} triệu.`,
  `Giao cho bot thì chỉ có số lệnh tăng lên. Người mới có ${num(moi.bot)} lệnh vẫn đỏ như cũ, mất ${sau(moi, moi.bot)} triệu. Nhà đầu tư 12 năm bắt đủ ${cu.bot} tín hiệu, lãi ${sau(cu, cu.bot)} triệu.`,
  `Với một hợp đồng VN30, mỗi round trip tốn ${num(HAO, 2)} điểm. Luật không có lợi thế thì càng nhiều lệnh càng lỗ. Lãi trước phí được ${num(LAI_CAO)} điểm thì càng nhiều càng lãi, tới ${num(TIEN_BOT(LAI_CAO))} triệu. Bot chỉ nhân lên thứ khách đã có.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: bot nhân lên thứ khách đã có', khach: { moi: 'Người mới', '12-nam': 'Đầu tư 12 năm' }, moiLenh: { moi: `mỗi lệnh lỗ ${num(-moi.moi * 1000)} nghìn`, '12-nam': `mỗi lệnh lãi ${num(cu.moi)} triệu` },
  trieu: (x) => `${x} triệu`, lenh: (n) => `${n} lệnh`, lai: (x) => `Lãi trước phí mỗi round trip: ${x} điểm`, truc: 'Số round trip mỗi phiên',
};
