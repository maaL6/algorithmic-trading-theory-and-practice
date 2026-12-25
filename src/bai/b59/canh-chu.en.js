import { num } from '../../core/format.js';
import { DAY, HD_TY, NGUONG, TONG_TY } from './canh.js';
import { BAN_TIN, KHOP, THOA_THUAN } from './mo-phong.js';

export const CHU = [
  `Net foreign buying over one session. The chart scales itself to fit the line, so net selling of ${num(-DAY, 1)} billion VND looks like a steep drop.`,
  `Zoom out to the smallest threshold in the book’s table, ${NGUONG} billion. The same line is now almost flat: foreign investors have done nothing notable.`,
  `Another session: the news reports net buying of ${num(BAN_TIN)} billion. Remove ${num(THOA_THUAN)} billion of negotiated deals and ${num(KHOP)} is left. Add index futures (${num(HD_TY)}), and it’s net selling of ${num(-TONG_TY)} billion.`,
];
export const NHAN = {
  ten: 'Animation: reading net foreign flow', duong: 'Net buying, billion VND', khung: (x) => `scale ±${x} billion`, nguong: (x) => `threshold ${x} billion`, ty: (x) => `${x} billion`, truc: 'Net buying in one session, billion VND',
  cot: { tin: ['In the', 'news'], thoathuan: ['Negotiated', 'deals'], hopdong: ['Index', 'futures'], tong: ['What’s left', ''] },
};
