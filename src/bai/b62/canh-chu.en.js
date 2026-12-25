import { num } from '../../core/format.js';
import { MAT, MOI_PHUT, PHUT, TOT_NHAT } from './canh.js';

const tr = (x) => num(x / 1000, 1);
export const CHU = [
  'A key is just a string, so anyone can copy it while yours stays where it is. The broker only checks the key, so it accepts the stranger’s orders just like yours.',
  `The stranger doesn’t need to withdraw anything. They make your account buy from theirs at a high price and sell back at a low one. The contract ends up where it started, and you lose ${num(MOI_PHUT)} thousand VND a minute.`,
  `Deleting the file, changing the password or turning off the laptop doesn’t touch the copy. The orders stop only when the key is revoked in minute ${PHUT}, after ${tr(MAT)} million is gone. Revoke it first and you lose ${tr(TOT_NHAT)} million.`,
];
export const NHAN = {
  ten: 'Animation: how a leaked key costs you money', ban: 'You', keLa: 'Stranger', congTy: 'Broker', tkBan: 'Your account', tkLa: 'Their account', lenh: 'buy 1', nhan: 'accepted', hopDong: '1 contract',
  muaDat: 'you buy at a high price', banRe: 'you sell at a low price', nhanVe: 'you get back', thay: 'What the broker sees', matPhut: (x) => `−${x} thousand`, moiO: '1 box = 1 minute', trieu: (x) => `−${x} million`,
  viec: { xoaTep: 'Delete file', matKhau: 'New password', tatMay: 'Laptop off', xoaKhoa: 'Revoke key' },
};
