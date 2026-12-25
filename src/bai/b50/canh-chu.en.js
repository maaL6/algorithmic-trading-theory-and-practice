import { money, num } from '../../core/format.js';
import { cuaAi, nam, TIEN, TOI } from './canh.js';
import { congTy, DAO_DONG, PHI, SO_BAN, VON } from './mo-phong.js';

export const chu = () => {
  const n = nam(), c = congTy(TOI), [bo, nhan] = cuaAi('A', TOI);
  return [
    `One desk is long, another is short. Price rises ${DAO_DONG} points, and ${num(TIEN)} VND moves from the short to the long. Together they’re still at zero. But each side also pays ${num(PHI)} VND in taxes and fees, and that money leaves the room.`,
    `All year, ${SO_BAN} desks pass money back and forth while taxes and fees drain out. ${n.lai} desks still end the year with a profit, but the room as a whole is down ${money(n.phi)}, exactly what it paid.`,
    `A different room, with seven people and one company. When it grows from ${VON} to ${TOI} billion VND, the group gains exactly ${num(c.tong)} billion, taken from nobody. Only A, who put in ${bo} and sold early for ${nhan}, is still down ${num(-c.A)}.`,
  ];
};
export const NHAN = {
  ten: 'Animation: money goes around the room while fees drain out', cong: 'Whole room', giaLen: `price up ${DAO_DONG} points`, nghin: (x) => `${x},000`, coLai: (a, b) => `${a} of ${b} desks in profit`, khay: 'Taxes and fees', congTy: (x) => `Company worth ${x} billion`, daBan: 'sold', dangGiu: 'still holding',
};
