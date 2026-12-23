// Phần 1: lệnh gửi đi rồi bị timeout. Tỷ lệ ba trường hợp là giả định của bài.
import * as CHU from './chu.js';

export const TONG = 1000;
export const SU_THAT = {
  khop: { ten: CHU.SU_THAT.khop, lan: 600 },
  cho: { ten: CHU.SU_THAT.cho, lan: 250 },
  chua: { ten: CHU.SU_THAT.chua, lan: 150 },
};
export const MA_THAT = Object.keys(SU_THAT);
export const KET_CUC = CHU.KET_CUC;

// Ba cách xử lý ngay mà không hỏi. kq: [tài khoản thật có gì, chương trình tưởng có gì, loại kết cục].
const LOAI = {
  'gui-lai': { khop: 'doi', cho: 'doi', chua: 'dung' },
  'huy-gui': { khop: 'doi', cho: 'dung', chua: 'dung' },
  thoi: { khop: 'lech', cho: 'lech', chua: 'lo' },
};
export const CACH = Object.fromEntries(Object.entries(LOAI).map(([c, l]) => [c, {
  ten: CHU.CACH[c].ten, kq: Object.fromEntries(MA_THAT.map((t) => [t, [...CHU.CACH[c].kq[t], l[t]]])),
}]));
const rong = () => ({ dung: 0, doi: 0, lech: 0, lo: 0 });
export function demMu(cach) { const d = rong(); for (const t of MA_THAT) d[CACH[cach].kq[t][2]] += SU_THAT[t].lan; return d; }

// Phần 1b: hỏi trạng thái theo request ID, rồi làm gì với từng câu trả lời.
export const TRA_LOI = ['khop', 'cho', 'khong', 'im'].map((id) => ({ id, chu: CHU.TRA_LOI[id] }));
export const VIEC = ['ghi', 'hoi', 'gui', 'bo'].map((id) => ({ id, ...CHU.VIEC[id] }));
export const IM = 0.1; // cứ 10 câu hỏi thì 1 câu cũng bị timeout
const DAP = { khop: 'khop', cho: 'cho', chua: 'khong' };
export function ketCuc(that, dap, xep, sau = 0) {
  const v = xep[dap];
  if (v === 'ghi') return that === 'khop' ? 'dung' : 'lech';
  if (v === 'gui') return that === 'chua' ? 'dung' : 'doi';
  if (v === 'bo') return that === 'chua' ? 'lo' : 'lech';
  // Hỏi lại: câu im thì lần sau có câu trả lời thật; lệnh đang chờ thì sau đó khớp.
  if (dap === 'im' && sau < 3) return ketCuc(that, DAP[that], xep, sau + 1);
  if (dap === 'cho') return ketCuc('khop', 'khop', xep, sau + 1);
  return that === 'chua' ? 'lo' : 'lech'; // hỏi mãi một câu đã có đáp án
}
export function demHoi(xep) {
  const d = rong();
  for (const t of MA_THAT) { d[ketCuc(t, 'im', xep)] += SU_THAT[t].lan * IM; d[ketCuc(t, DAP[t], xep)] += SU_THAT[t].lan * (1 - IM); }
  return Object.fromEntries(Object.entries(d).map(([k, v]) => [k, Math.round(v)]));
}
export const du = (xep) => TRA_LOI.every((t) => xep?.[t.id]);
export const tronVen = (xep) => du(xep) && demHoi(xep).dung === TONG;

// Phần 2: hỏi giá 30 mã qua REST, hạn mức 10.000 lượt mỗi giờ (theo tài liệu của DNSE, xem khóa dnse-api-han-muc).
export const SO_MA = 30, HAN_MUC = 10000;
export const NGHI = [0.5, 1, 2, 5, 10, 12, 20, 30, 60];
export function hoiGia(nghi) {
  const luot = (SO_MA * 3600) / nghi, het = luot > HAN_MUC ? HAN_MUC / (SO_MA / nghi) : null;
  return { luot, het, mu: het === null ? 0 : 3600 - het, cuNhat: het === null ? nghi : 3600 - het };
}
export const nghiItNhat = (SO_MA * 3600) / HAN_MUC;
