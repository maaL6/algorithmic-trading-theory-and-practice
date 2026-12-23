// Phòng 1: 100 bàn mua bán hợp đồng VN30 với nhau. Phòng 2: bảy người mua bán cổ phần một công ty (tr. 197–199).
import { normal, rng } from '../../core/rng.js';

export const SO_BAN = 100, NGAY = 250, DIEM = 100_000, MUC = 1700; // 1 điểm = 100.000 đồng, VN30 quanh 1.700 điểm
export const PHI = 43_500; // đồng một vòng một hợp đồng, theo mục tong-phi-phai-sinh-mot-vong
export const DAO_DONG = 8; // độ lệch chuẩn của một vòng trong ngày, tính bằng điểm (giả định)
export const DUNG_BEN = 0.57; // bàn giỏi gặp bàn thường thì đứng đúng bên 57% số vòng (giả định)
export const SEED = 7, BAN_TOI = 99; // bàn của người học là bàn thường, số 100

// Mỗi vòng ghép cặp ngẫu nhiên: bên mua được g thì bên bán mất đúng g. Trả về lãi lỗ cả năm của từng bàn, đồng.
export function phong({ gioi = 0, vn = 0, vong = 1, seed = SEED }) {
  const r = rng(seed), l = new Array(SO_BAN).fill(0), ds = l.map((_, i) => i), troi = (vn * MUC) / NGAY / vong;
  for (let d = 0; d < NGAY * vong; d++) {
    for (let i = SO_BAN - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ds[i], ds[j]] = [ds[j], ds[i]]; }
    for (let k = 0; k < SO_BAN; k += 2) {
      const a = ds[k], b = ds[k + 1], g = Math.round((troi + DAO_DONG * normal(r)) * DIEM);
      if ((a < gioi) !== (b < gioi)) {
        const [G, T] = a < gioi ? [a, b] : [b, a], w = r() < DUNG_BEN ? Math.abs(g) : -Math.abs(g);
        l[G] += w; l[T] -= w;
      } else { l[a] += g; l[b] -= g; }
    }
  }
  return l.map((x) => x - PHI * vong * NGAY);
}
export const tong = (l) => l.reduce((s, x) => s + x, 0);
export const soLai = (l) => l.filter((x) => x > 0).length;
export const thuePhi = (vong) => PHI * vong * NGAY * SO_BAN;

// Phòng 2. A góp 20 rồi bán 18; G mua 18 bán 23; H mua 23 rồi giữ; B, C, D, E góp 20 rồi giữ. Đơn vị tỷ đồng.
export const VON = 100, BAN_A = 18, MUA_H = 23;
export const congTy = (V) => ({ A: BAN_A - VON / 5, giu: V / 5 - VON / 5, G: MUA_H - BAN_A, H: V / 5 - MUA_H, tong: V - VON });
