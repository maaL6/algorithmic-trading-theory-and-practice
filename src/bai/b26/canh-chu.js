import { num } from '../../core/format.js';
import { PE } from './canh.js';
import { Q } from './mo-phong.js';

export const CHU = [
  'Thuật toán P/E thấp lấy giá chia cho lãi. Mới có giá mà chưa có báo cáo tài chính thì không chia được, nên nó dừng và bạn biết ngay là thiếu dữ liệu.',
  `Có báo cáo thì chia được, P/E của mã Q là ${num(PE.truoc)}. Sáng nay giá Q còn một nửa vì công ty thưởng cổ phiếu 1:1. Thuật toán không biết chuyện đó, tính ra ${num(PE.sai)}, tưởng rẻ nên mua.`,
  `Có thêm dữ liệu cổ phiếu thưởng thì lãi trên mỗi cổ phiếu cũng chia đôi, còn ${num(Q.laiMoi)} đồng. P/E vẫn là ${num(PE.dung)}, Q không hề rẻ đi nên thuật toán không mua.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: thiếu dữ liệu nào thì thuật toán dừng, thiếu dữ liệu nào thì mua nhầm', goi: { TT: 'Giá', BC: 'Báo cáo tài chính', CT: 'Cổ phiếu thưởng' }, chuaCo: 'chưa có',
  dong: (x) => `${x} đồng`, thuong: 'mỗi cổ phiếu thành 2', pe: (x) => `P/E = ${x}`, motO: (x) => `mỗi ô ${x} đồng lãi`, chuaCoLai: 'chưa biết lãi',
  ra: { dung: 'Dừng, báo thiếu', nham: 'Mua nhầm Q', chay: 'Không mua Q' },
};
