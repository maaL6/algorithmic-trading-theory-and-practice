import { num, pct } from '../../core/format.js';
import { BAO, CHIA, nam11, NHOM_NAM } from './canh.js';
import { DAI, GHI_SO, SO_NAM } from './mo-phong.js';

export const chu = () => {
  const { ngay, giay } = nam11().tt, so = DAI.length - CHIA;
  return [
    `Lãi của thuật toán qua ${DAI.length} năm, tính bằng %. ${CHIA} năm đầu trung bình ${pct(BAO.trong)}, ${so} năm cuối để riêng thì tới ${pct(BAO.ngoai)}. Nhìn vậy ai cũng muốn đưa tiền vào ngay.`,
    `Xếp lại theo market regime thì thấy khác. Cả ${NHOM_NAM[2].length} năm đi ngang đều lỗ, mà ${so} năm cuối (có khung) tình cờ không có năm nào đi ngang. Phần out-of-sample chưa hề thử chỗ yếu này.`,
    `Mô phỏng ${num(SO_NAM)} năm thứ 11: đưa tiền vào ngay thì ${num(ngay.lo)} năm lỗ. Paper trading ${GHI_SO} phiên trước, lỗ thì đứng ngoài, chỉ còn ${num(giay.lo)} năm lỗ. Đổi lại, bạn bỏ lỡ ${num(giay.lo_co_hoi)} năm có lãi.`,
  ];
};
export const NHAN = {
  ten: 'Cảnh minh hoạ: kết quả đẹp vì gặp đúng market regime', dau: ['Lãi từng năm, %', 'Xếp lại theo market regime'], trong: (x) => `in-sample ${x}`, ngoaiMau: (x) => `out-of-sample ${x}`,
  ngay: 'Đưa tiền vào ngay', giay: (n) => `Paper trading ${n} phiên trước`, moiO: 'Mỗi ô là một năm thứ 11', namLo: (n) => `${n} năm lỗ`, ngoai: (n) => `${n} năm đứng ngoài`,
};
