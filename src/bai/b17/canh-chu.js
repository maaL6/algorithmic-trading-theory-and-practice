import { num } from '../../core/format.js';
import { motVong, SAT, so, XA } from './canh.js';
import { PHI, PHIEN } from './mo-phong.js';

export const chu = () => {
  const { xa, sat, chieu } = so();
  return [
    `Phiên yên ắng. Một người mua khớp lệnh bán của bạn, rồi một người bán khớp lệnh mua. Bạn thu trọn spread ${num(2 * XA, 1)} điểm, trừ ${num(PHI, 2)} điểm phí thì còn ${num(motVong(XA), 2)}. Trung bình mỗi phiên lãi ${num(xa.tong, 1)} điểm.`,
    `Đặt sát mid price thì khớp nhiều hơn hẳn, ${num(sat.khop)} lần mỗi phiên thay vì ${num(xa.khop)}. Nhưng spread chỉ còn ${num(2 * SAT, 1)} điểm, không đủ trả ${num(PHI, 2)} điểm phí, nên khớp càng nhiều càng lỗ.`,
    `Phiên một chiều, người mua nhiều gấp ${num(PHIEN.chieu.mua / PHIEN.chieu.ban)} người bán, nên gần như chỉ lệnh bán được khớp. Bạn short dần tới ${num(-chieu.om)} hợp đồng trong lúc giá lên ${num(chieu.gia, 1)} điểm, và lỗ ${num(-chieu.tong)} điểm dù vẫn thu được spread.`,
  ];
};
export const NHAN = {
  ten: 'Cảnh minh hoạ: hai lệnh chờ ở hai bên mid price', cach: (x) => `Cách mid price ${x} điểm`, mid: 'mid price', ban: (x) => `bạn bán ${x}`, mua: (x) => `bạn mua ${x}`, khachMua: 'người mua', khachBan: 'người bán', phi: 'phí',
  khop: (x) => `khớp ${x} lần mỗi phiên`, diem: (x) => `${x} điểm`, chieu: 'Phiên một chiều', giu: 'đang giữ', short: (x) => `short ${x}`,
};
