import { num, signedPct } from '../../core/format.js';
import { CUOI, DUNG, PHIEN, SO } from './canh.js';
import { CON } from './mo-phong.js';

const T = (id) => CON[id].ten, pt = (x, d) => signedPct(x, d);
export const CHU = [
  `Trên hồ sơ thì cả bốn đều lãi. Tới bước ${DUNG.tho} phải trừ đủ thuế và phí, ${T('tho')} từ ${pt(SO.tho[1])} mỗi năm thành ${pt(SO.tho[4])}, nên quay về bước 1.`,
  `Bước ${DUNG.rong} mở dữ liệu để riêng, ${T('rong')} từ ${pt(SO.rong[4])} thành ${pt(SO.rong[6])}. ${T('seu')} qua được paper trading, tới bước ${DUNG.seu} khớp lệnh bằng tiền thật mới lỗ. Mỗi bước kiểm tra một điều khác nhau.`,
  `Còn nếu giao 100 triệu ngay thứ Hai? Sau ${PHIEN} phiên, ${T('tho')} còn ${num(CUOI.tho)} triệu, ${T('rong')} ${num(CUOI.rong)}, ${T('seu')} ${num(CUOI.seu)}. Chỉ ${T('rua')} có lãi, mà lúc đó hồ sơ của nó lại kém nhất.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: bốn thuật toán đi qua chín bước', buoc: (n, ten) => `Bước ${n}: ${ten}`, giaoLuon: 'Giao vốn ngay, triệu đồng', phien: (x) => `phiên ${x}`,
  do: { 1: (x) => `hồ sơ ${x} mỗi năm`, 4: (x) => `sau phí ${x} mỗi năm`, 6: (x) => `out-of-sample ${x} mỗi năm`, 7: (x) => `paper trading ${x}`, 8: (x) => `tiền thật ${x}` },
};
