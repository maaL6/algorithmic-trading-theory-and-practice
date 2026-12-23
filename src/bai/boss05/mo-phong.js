// Số liệu của các bảng trong trận. Tình huống tự đặt, không lấy từ sách.
import { CAP, LUC, THU } from './chu.js';

export const BA_CAP = [{ ten: CAP[0], lai: 64, sut: 20 }, { ten: CAP[1], lai: 48, sut: 12 }, { ten: CAP[2], lai: 30, sut: 6 }];
export const SO_LUAT = [{ n: 2, hl: 0.9, hc: 0.8 }, { n: 4, hl: 1.3, hc: 1.2 }, { n: 7, hl: 1.7, hc: 0.7 }, { n: 10, hl: 2.1, hc: 0.1 }];
export const NAM_CAP = [{ thu: THU[0], N: 14, a: 0.5 }, { thu: THU[1], N: 60, a: 0 }, { thu: THU[2], N: 21, a: 0.4 }, { thu: THU[3], N: 11, a: 1 }, { thu: THU[4], N: 35, a: 0.1 }];
export const VON_THANG = [{ thang: LUC[0], von: 60 }, { thang: LUC[1], von: 61.5 }, { thang: LUC[2], von: 64 }, { thang: LUC[3], von: 59.5 }, { thang: LUC[4], von: 55.5 }];
export const SUT_MAU = 8, BOI = 1.5;
