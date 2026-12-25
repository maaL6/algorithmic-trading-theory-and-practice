import { num } from '../../core/format.js';
import { LUI } from './canh.js';
import { BUOC, gio, GIU, SO, TIN_MAU as T } from './mo-phong.js';

export const CHU = [
  `Price finishes a ${num(BUOC)}-point climb, and only then, at ${gio(T.t)}, does the alert go out. It claims a long at ${num(T.khoe, 1)}, the price from ${T.t - LUI} minutes earlier. Post them this way and every alert is a winner.`,
  `You buy after seeing the alert, so you fill at ${num(T.gia, 1)}. All you get is the next ${GIU} minutes, and nobody knows where price goes from there. This time you lose ${num(-T.ban, 1)} points after fees.`,
  `Over ${num(SO.tin)} alerts, the group’s record climbs steadily to ${num(SO.nhom)} points, because every alert uses an old price. Your account loses ${num(-SO.ban, 1)} points, almost exactly what it paid in fees.`,
];
export const NHAN = {
  ten: 'Animation: trade alerts posted after the move is over', gia: 'VN30 futures price, points', thay: (g) => `${g}, Master Cuoi`, tin: (g, d) => `LONG at ${g}! Already up ${d} points`, luc: (g) => `price now ${g}`, diem: (x) => `${x} points`, hoGhi: (g) => `they claim ${g}`,
  banMua: (g) => `you buy ${g}`, thoat: (g) => `exit ${g}`, cong: 'Running total, points', sauTin: (n) => `after ${n} ${n === 1 ? 'alert' : 'alerts'}`, nhom: 'the group’s posts', taiKhoan: 'your account',
};
