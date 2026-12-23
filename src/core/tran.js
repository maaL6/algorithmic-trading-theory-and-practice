// Phần tính của trận boss, tách khỏi màn hình để trang chính dùng chung được và kiểm được bằng node.
export const matCua = (v, tra) => v.options.find((o) => o.id === tra[v.id]?.pick)?.von ?? 0;

// Các vòng chọn sai, vòng tốn nhất đứng trước. Tốn bằng nhau thì theo thứ tự trong trận.
export const vongSai = (B, tra) => B.vong
  .map((v, i) => ({ v, so: i + 1, mat: matCua(v, tra) }))
  .filter(({ v }) => tra[v.id] && !tra[v.id].ok)
  .sort((a, b) => a.mat - b.mat);

// Câu trả lời của vòng này vừa kéo vốn xuống dưới mức cần để thắng. Vốn đã mất không lấy lại được,
// nên chỉ đúng ở một vòng duy nhất của cả trận.
export function vuaHetCua(B, tra, id) {
  let von = B.von.dau;
  for (const v of B.vong) {
    if (!tra[v.id]) return false;
    const truoc = von;
    von += matCua(v, tra);
    if (v.id === id) return truoc >= B.von.dat && von < B.von.dat;
  }
  return false;
}

// Trận đã lưu đang ở đâu: 'thang', 'dang' (giữa trận), 'thua' (đã đánh ít nhất một lần mà chưa thắng), hoặc '' (chưa đánh).
export const trangThaiTran = (l = {}) => (l.done ? 'thang' : l.stage >= 1 && l.stage < 4 ? 'dang' : l.stage >= 4 || l.tries > 0 ? 'thua' : '');
