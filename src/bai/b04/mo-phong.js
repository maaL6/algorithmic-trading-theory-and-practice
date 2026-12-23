// Xây hệ thống giao dịch một mình: năm việc, 26 tuần. Mọi số tuần và số tiền là giả định của bài,
// chỉ dùng để so các thứ tự làm việc với nhau. Đơn vị tiền: triệu đồng.
import { CHU_KIEU, CHU_VIEC } from './chu.js';

export const HAN = 26, HET = 104, DOI = 60; // hạn tiền để dành, hai năm, tuần thị trường đổi
export const LAI = 0.7, LO = -0.5, NUOI = -2; // mỗi tuần: thuật toán còn tốt, đã yếu, quá hạn mà chưa chạy
export const SUA = 6, GHI = 13; // tuần để sửa thuật toán; một quý ghi log mới đủ lệnh để xem lại

const TUAN = { tt: 6, kho: 7, api: 5, gia: 4, so: 4 };
export const VIEC = Object.fromEntries(Object.entries(TUAN).map(([k, tuan]) => [k, { ...CHU_VIEC[k], tuan }]));
export const THU_TU = ['tt', 'kho', 'api', 'gia', 'so'];

// kho: số tuần dựng cơ sở dữ liệu khi đã biết thuật toán. lai: số tuần làm lại nếu đã làm trước khi biết.
export const KIEU = {
  ps: { ...CHU_KIEU.ps, kho: 7, canGia: true, lai: { kho: 7, api: 2, gia: 2 } },
  quy: { ...CHU_KIEU.quy, kho: 10, canGia: false, lai: { kho: 10, api: 2, gia: 0 } },
};

// thuTu: các việc theo thứ tự làm; 'deu' là làm song song cả năm việc.
export function tinh(thuTu, kieu) {
  const K = KIEU[kieu], khoi = [], som = [];
  let t = 0, biet = false;
  const xongTT = () => {
    biet = true;
    for (const v of som) if (K.lai[v]) { khoi.push({ viec: v, tu: t, den: t + K.lai[v], loai: 'lai' }); t += K.lai[v]; }
  };
  const da = thuTu[0] === 'deu' ? [...THU_TU] : thuTu;
  if (thuTu[0] === 'deu') {
    for (const v of THU_TU) khoi.push({ viec: v, tu: 0, den: HAN, loai: 'lam' });
    som.push('kho', 'api', 'gia'); t = HAN; xongTT();
  } else for (const v of thuTu) {
    const tuan = v === 'kho' && biet ? K.kho : VIEC[v].tuan;
    khoi.push({ viec: v, tu: t, den: t + tuan, loai: 'lam' }); t += tuan;
    if (v === 'tt') xongTT(); else if (!biet) som.push(v);
  }
  if (biet && !K.canGia) for (const k of khoi) if (k.viec === 'gia') k.loai = 'thua';
  const co = (v) => da.includes(v);
  return {
    khoi, tong: t, biet, con: THU_TU.filter((v) => !co(v)),
    duChay: co('tt') && co('api') && (co('gia') || !K.canGia),
    lamLai: khoi.filter((k) => k.loai !== 'lam').reduce((s, k) => s + k.den - k.tu, 0),
    coKho: co('kho'), coSo: co('so'),
  };
}

// Thuật toán chạy từ tuần r.tong. Tới tuần 60 thị trường đổi, nó yếu đi cho tới khi sửa xong.
export function haiNam(r, kieu) {
  const sua = (r.coKho ? 0 : KIEU[kieu].kho) + (r.coSo ? 0 : VIEC.so.tuan + GHI) + SUA;
  const duong = [[0, 0]];
  let tien = 0;
  for (let w = 0; w < HET; w++) {
    if (w >= r.tong) tien += w < DOI || w >= DOI + sua ? LAI : LO;
    else if (w >= HAN) tien += NUOI;
    duong.push([w + 1, Math.round(tien * 10) / 10]);
  }
  return { duong, sua, tien: duong[HET][1], truocDoi: duong[DOI][1] };
}
export const TOT = { ps: ['tt', 'api', 'gia', 'kho', 'so'], quy: ['tt', 'api', 'kho', 'so'] };
