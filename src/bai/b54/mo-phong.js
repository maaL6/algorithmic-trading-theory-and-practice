// Sáu khách muốn thuê viết bot giao dịch, desk chỉ còn ba suất. Mọi khách, lời nói và số tiền ở đây đều do bài đặt ra.
import { PHI_THAT, TRUOT_THAT } from '../../sim/ban.js';
import { CAU_HOI, LOI_KHACH, TIEU_CHI } from './chu.js';

export const SUAT = 3, SO_CAU = 10, PHIEN = 120, DIEM = 100_000;
export const HAO = PHI_THAT + TRUOT_THAT; // điểm mỗi round trip một hợp đồng VN30: phí thuế 0,25, slippage 0,7 (tr. 112)

// Kết quả nửa năm của một hợp đồng: (lãi trước phí − chi phí) × số round trip.
export const nuaNam = (lai, vong, phien = PHIEN) => (lai - HAO) * vong * phien * DIEM;

// Khách 1, quỹ bán 50 triệu cổ phiếu. Đẩy giá = 2% × căn bậc hai của phần mình chiếm trong lượng khớp, như bài 41.
export const QUY = { kl: 50e6, gia: 25_000, khac: 25e6, tay: 4, may: 20, lenhCon: 5000 };
export const dayGia = (moiPhien) => 0.02 * Math.sqrt(moiPhien / (moiPhien + QUY.khac));
export const tienDay = (phien) => QUY.kl * QUY.gia * dayGia(QUY.kl / phien);
// Khách 2, quỹ ETF: 100 lệnh nhỏ mỗi phiên, bấm tay mỗi lệnh một phút, một nghìn lệnh thì nhầm một.
export const ETF = { lenh: 100, phut: 1, nham: 0.001 };
export const gioTay = (ETF.lenh * ETF.phut * PHIEN) / 60, lenhNham = ETF.lenh * PHIEN * ETF.nham;
// Khách 3, 12 năm: mỗi lệnh 200 triệu, lãi trung bình 0,5% sau phí, dao động 5%. Nửa năm có 60 tín hiệu, tay kịp 24.
export const CU = { lenh: 200e6, lai: 0.005, lech: 0.05, may: 60, tay: 24 };
export const laiCu = (n) => n * CU.lenh * CU.lai;
export const zCu = (n) => (Math.sqrt(n) * CU.lai) / CU.lech; // xác suất nửa năm lỗ = Φ(−z)
// Khách 5, người mới: máy 10 round trip một phiên, tay 3 phiên một round trip. Khách 6, kỹ sư: máy 2 round trip một phiên.
export const MOI = { may: 10, tay: 1 / 3 }, KY_SU = { may: 2 };
// Khách 4, tiến sĩ: leg cổ phiếu tốn 0,35% một round trip (tr. 32), leg hợp đồng VN30 tốn HAO điểm ở mức 1.250 điểm.
export const CAP = { lai: 0.003, hao: 0.0035 + HAO / 1250 };

// Bốn tiêu chí chấm, theo thứ tự của TIEU_CHI. Mỗi tiêu chí 0–2 điểm, tiêu chí cuối là điểm trừ. Thang điểm của bài, không phải của sách.
const DIEM_CHAM = { moi: [0, 1, 0, 2], quy: [1, 2, 2, 0], 'ky-su': [0, 0, 2, 1], etf: [2, 2, 2, 0], 'tien-si': [0, 2, 2, 1], '12-nam': [2, 1, 2, 0] };
export { TIEU_CHI };
export const KHACH = Object.entries(DIEM_CHAM).map(([id, diem]) => ({ id, diem, ...LOI_KHACH[id] }));
export const CAU = Object.entries(CAU_HOI).map(([id, hoi]) => ({ id, hoi }));
export const QUYET = ['nhan', 'hen', 'tu-choi'];
export const tong = (k) => k.diem[0] + k.diem[1] + k.diem[2] - k.diem[3];
export const nenLam = (k) => (tong(k) >= 4 ? 'nhan' : tong(k) >= 2 ? 'hen' : 'tu-choi');
export const NEN_NHAN = KHACH.filter((k) => nenLam(k) === 'nhan').map((k) => k.id);
export const trung = (ds) => ds.filter((id) => NEN_NHAN.includes(id)).length;
