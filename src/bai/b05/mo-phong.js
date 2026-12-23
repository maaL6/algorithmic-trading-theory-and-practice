// Bảy phần mềm và tám đề xuất. Mọi thứ do bài sắp sẵn, không có phần ngẫu nhiên. Chữ nằm ở chu.js.
import { DE_XUAT as TIN, HUONG, LOAI, MAY as TA, NHOM as TEN_NHOM } from './chu.js';

export const NHOM = ['nn', 'dl', 'mn', 'mm'].map((id) => ({ id, ten: TEN_NHOM[id][0], y: TEN_NHOM[id][1] }));
// nhom: xếp đúng. loai: dạng nào trong sách. gui: có gửi lệnh thật khi bạn vắng không.
export const MAY = [
  { id: 'san', nhom: 'nn', gui: false, loai: 'loc' },
  { id: 'chan', nhom: 'dl', gui: true, loai: 'datlich' },
  { id: 'van', nhom: 'mn', gui: false, loai: 'dexuat' },
  { id: 'lai', nhom: 'mm', gui: true, loai: 'thamso' },
  { id: 'doi', nhom: 'mm', gui: true, loai: 'nhieulop' },
  { id: 'da', nhom: 'mm', gui: true, loai: 'tudong' },
  { id: 'den', nhom: 'nn', gui: false, loai: 'loc' },
].map((m) => ({ ...m, ...TA[m.id], sach: LOAI[m.loai] }));
export const DUNG = Object.fromEntries(MAY.map((m) => [m.id, m.nhom]));
export const SO_GUI = MAY.filter((m) => m.gui).length;
const nhomGui = { nn: false, mn: false, dl: true, mm: true };

// Xếp nhầm thì sáng hôm đó bị gì. null là xếp đúng.
export function batNgo(id, xep) {
  const m = MAY.find((x) => x.id === id);
  if (xep === m.nhom) return null;
  if (!nhomGui[xep] && m.gui) return 'gui'; // tưởng nó đứng chờ, nó gửi lệnh thật
  if (nhomGui[xep] && !m.gui) return 'im'; // tưởng nó lo giúp, nó không làm gì
  return 'nham'; // gửi hay không thì đoán đúng, nhưng nhầm ai là người quyết
}

// Tám đề xuất của Cố Vấn trong một tuần, mỗi lệnh 1 hợp đồng. kq tính bằng điểm, đã trừ phí.
export const DE_XUAT = [
  { chieu: 'mua', gia: 1250.4, kq: 3 },
  { chieu: 'ban', gia: 1254.1, kq: -4 },
  { chieu: 'mua', gia: 1257.8, kq: -3 },
  { chieu: 'mua', gia: 1255.0, kq: 10 },
  { chieu: 'ban', gia: 1266.2, kq: -2 },
  { chieu: 'mua', gia: 1264.7, kq: -9 },
  { chieu: 'mua', gia: 1251.3, kq: 5 },
  { chieu: 'mua', gia: 1257.6, kq: 6 },
].map((x, i) => ({ ...x, huong: HUONG[x.chieu], luc: TIN[i][0], tin: TIN[i][1] }));
export const DIEM = 100_000;
export const MAY_MOT_MINH = DE_XUAT.reduce((s, x) => s + x.kq, 0);
export const cuaBan = (duyet) => DE_XUAT.reduce((s, x, i) => s + (duyet[i] ? x.kq : 0), 0);
