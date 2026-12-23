// Bốn hồ sơ chênh lệch giá và phép thử thời gian giữa hai chân. Mọi số trừ mức 50% của sách là giả định dạy học.
import { normal, rng } from '../../core/rng.js';
import { mean, normCdf } from '../../core/stats.js';
import { CHU_HO, TEN_HOI, TEN_TRE, TRA_LOI } from './chu.js';

export const VON = 1e9;
export const PHI_CP = 0.0035;   // phí và thuế một vòng cổ phiếu, sách tr. 32
export const PHI_HD = 0.00025;  // phí một vòng hợp đồng VN30 tính trên giá trị hợp đồng
export const HOI = ['phi', 'gio', 'ban', 'tien'].map((id) => ({ id, ten: TEN_HOI[id] }));
export const HO_SO = [
  { id: 'btc', ho: 0.5, phi: 0.005 },
  { id: 'hai-san', ho: 0.005, phi: 0.003 },
  { id: 'cao', ho: 4 / 1250, phi: PHI_CP + PHI_HD },
  { id: 'thap', ho: 10 / 1250, phi: PHI_CP + PHI_HD },
].map((h) => ({ ...h, ...CHU_HO[h.id] }));
export { TEN_TRE, TRA_LOI };
export const CHET = { btc: 'tien', 'hai-san': null, cao: 'phi', thap: 'ban' }; // câu hỏi lộ ra chỗ hỏng
export const NEN_KY = (id) => CHET[id] === null;
export const rong = (h) => h.ho - h.phi;

// Hồ sơ hai sàn: chân bán đi sau chân mua tau giây. Giá dao động 2% trong 24 giờ.
export const SIGMA = 0.02;
export const TRE = [1, 60, 300, 600, 3600, 21600, 86400];
export const lech = (tau) => SIGMA * Math.sqrt(tau / 86400);
const DU = rong(HO_SO[1]);
export const xacSuatLo = (tau) => normCdf(-DU / lech(tau));
export const SO_LUOT = 200, CHO_PHEP = 0.05;
export function luot(tau) {
  const r = rng(1813), a = Array.from({ length: SO_LUOT }, () => DU + lech(tau) * normal(r)).sort((x, y) => x - y);
  return { a, lo: a.filter((x) => x < 0).length, tb: mean(a), te: a[0], tot: a[SO_LUOT - 1] };
}
