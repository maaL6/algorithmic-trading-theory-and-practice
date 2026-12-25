// Cảnh bài 5: bảy phần mềm, mỗi cái một đường ống tới sàn. Bạn ngồi đó thì cái nào cũng ra lệnh, bạn đi vắng mới lộ ra ống nào phải qua tay bạn.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { MAY, NHOM } from './mo-phong.js';

export const GIAY = [4.5, 5, 5.5];
export const THU_TU = NHOM.flatMap((n) => MAY.filter((m) => m.nhom === n.id)); // bày sẵn theo nhóm để lúc xếp không hàng nào phải nhảy qua hàng khác
export const HANG = 40, HANG_GON = 28, DAU_NHOM = 25; // bề cao một hàng lúc đầu, lúc xếp nhóm, và của tên nhóm
// Chỗ đứng của từng phần mềm sau khi xếp theo nhóm.
export const XEP = {}, DAU = [];
{ let y = 0; for (const n of NHOM) { DAU.push({ id: n.id, y }); y += DAU_NHOM; for (const m of THU_TU) if (m.nhom === n.id) { XEP[m.id] = y; y += HANG_GON; } } }

// phieu: từ 0 (còn ở phần mềm) qua 1 (tới chỗ bạn) tới 2 (tới sàn). vang: chỗ của bạn đã trống tới đâu. y: vị trí hàng.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t), xep = i < 2 ? 0 : em(doan(s, 0.4, 1.8)), vang = i === 0 ? 0 : i === 1 ? em(doan(s, 0.2, 0.9)) : 1;
  const may = THU_TU.map((m, j) => {
    const p = i === 0 ? doan(s, 0.4 + j * 0.12, 2.6 + j * 0.12) : i === 1 ? doan(s, 1.1 + j * 0.12, 3.3 + j * 0.12) : 1;
    return { id: m.id, gui: m.gui, phieu: i === 0 || m.gui ? 2 * p : Math.min(1, 2 * p), y: giua(j * HANG, XEP[m.id], xep) };
  });
  return { i, xep, vang, may, toi: may.filter((m) => m.phieu === 2).length };
}
