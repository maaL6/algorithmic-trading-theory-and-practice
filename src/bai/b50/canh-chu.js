import { money, num } from '../../core/format.js';
import { cuaAi, nam, TIEN, TOI } from './canh.js';
import { congTy, DAO_DONG, PHI, SO_BAN, VON } from './mo-phong.js';

export const chu = () => {
  const n = nam(), c = congTy(TOI), [bo, nhan] = cuaAi('A', TOI);
  return [
    `Một desk long, một desk short. Giá lên ${DAO_DONG} điểm thì ${num(TIEN / 1000)} nghìn đồng chạy từ bên short sang bên long, cộng lại vẫn bằng 0. Nhưng mỗi bên phải nộp ${num(PHI)} đồng thuế phí, và số tiền đó đi hẳn ra khỏi phòng.`,
    `Cả năm, ${SO_BAN} desk chuyền tiền qua lại, còn thuế phí cứ rơi ra ngoài. Cuối năm vẫn có ${n.lai} desk lãi, nhưng cộng cả phòng thì mất ${money(n.phi)}, đúng bằng tiền thuế phí.`,
    `Phòng khác: bảy người và một công ty. Công ty lớn từ ${VON} lên ${TOI} tỷ đồng thì cả nhóm có thêm đúng ${num(c.tong)} tỷ, không phải lấy của ai. Riêng A góp ${bo} mà đã bán ${nhan} tỷ từ sớm nên vẫn lỗ ${num(-c.A)} tỷ.`,
  ];
};
export const NHAN = {
  ten: 'Cảnh minh hoạ: tiền chạy vòng trong phòng, phí rơi ra ngoài', cong: 'Cộng cả phòng', giaLen: `giá lên ${DAO_DONG} điểm`, nghin: (x) => `${x} nghìn`, coLai: (a, b) => `${a} trên ${b} desk có lãi`, khay: 'Thuế phí', congTy: (x) => `Công ty đáng giá ${x} tỷ`, daBan: 'đã bán', dangGiu: 'đang giữ cổ phần',
};
