import { num } from '../../core/format.js';
import { DONG, LON, SO_SAI, TOI_DA } from './canh.js';
import { BIEN, N } from './mo-phong.js';

export const CHU = [
  `Log ra đều từng dòng và các con số trông gần nhau, nên ai lướt qua cũng tưởng hệ thống vẫn ổn. Nhưng log ra đều chỉ cho biết chương trình còn chạy.`,
  `Mỗi tick, SMA chỉ thay một giá cũ bằng một giá mới. Giá cũ có nằm ở tận giá trần thì cũng chỉ cách giá mới ${num(BIEN, 1)} điểm, chia cho ${num(N)} là SMA đổi được nhiều nhất ${num(TOI_DA, 2)} điểm.`,
  `So từng dòng với mức đó thì ${SO_SAI} trên ${DONG.length} dòng không thể đúng, dù đã trừ sai số làm tròn. Có dòng SMA nhảy tới ${num(Math.abs(LON.doi), 2)} điểm sau một tick.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: log ra đều mà con số không thể đúng', log: 'logs.log', gio: 'giờ', truoc: 'SMA trước', nay: 'SMA này', dungYen: (x) => `giá đứng yên ở ${x}`, cuaSo: (n) => `${n} giá để tính SMA`, giuNguyen: (n) => `${n} giá giữ nguyên`,
  tran: (x) => `giá trần ${x}`, moi: (x) => `đang là ${x}`, cach: (x) => `cách ${x} điểm`, chia: (n, x) => `chia ${n} còn ${x}`, cu: 'trường hợp hai giá cách nhau xa nhất', cuNgan: 'giá cũ', moiNgan: 'giá mới', doi: 'SMA đổi bao nhiêu điểm sau một tick', toiDa: (x) => `tối đa ±${x}`, ket: (a, b) => `${a} trên ${b} dòng không thể đúng`,
};
