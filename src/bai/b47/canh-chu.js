import { num, pct } from '../../core/format.js';
import { KQ, nghin, VON } from './canh.js';
import { SAP, SO_TK, TIN } from './mo-phong.js';

const v = (c) => num(100 * KQ[c].truoc, 1), cuoi = (c) => num(VON[c].at(-1)[1], 1), mat = (c) => pct(-SAP * KQ[c].beta);
export const chu = () => {
  const n = nghin(), cach = (k) => num(Math.abs(n.het[k] - n.hep[k]) * 100, 1);
  return [
    `Ba tuần êm ả, ${TIN.length} tín hiệu, ${TIN.filter((s) => s > 0).length} cái báo long. Nhận hết thì beta từ 1 lên ${num(KQ.het.beta, 1)}. Giữ trong khoảng 0,8 tới 1,2 thì chỉ nhận ${KQ.hep.nhan}. Vậy mà vốn gần như nhau: ${v('het')} và ${v('hep')} triệu.`,
    `Rồi thị trường giảm ${pct(-SAP)} mỗi phiên, ba phiên liền. Với beta ${num(KQ.het.beta, 1)}, mỗi phiên bạn mất ${mat('het')}. Với beta ${num(KQ.hep.beta, 1)} thì chỉ mất ${mat('hep')}. Vốn còn ${cuoi('het')} so với ${cuoi('hep')} triệu.`,
    `Thử trên ${num(SO_TK)} tài khoản, xem tài khoản đứng giữa. Lúc êm ả, nhận hết chỉ hơn ${cach('em')} điểm phần trăm. Gặp cú sập thì nó kém tới ${cach('co')} điểm. Giới hạn beta là bỏ bớt một ít lãi để đỡ lỗ nhiều.`,
  ];
};
export const NHAN = {
  ten: 'Cảnh minh hoạ: beta chồng lên theo từng tín hiệu', cach: { het: 'Nhận hết', hep: 'Giữ 0,8 tới 1,2' }, beta: (x) => `beta ${x}`, trieu: (x) => `${x} triệu`, von: 'Vốn, triệu đồng', em: 'êm ả', sap: 'ba phiên sập', coSap: 'có sập', voi: (x) => `beta ${x}`, giua: 'Return của tài khoản đứng giữa',
};
