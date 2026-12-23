// Hao phí thực thi, tách 4 phần (tr. 160–163). Dùng cho Chương VII; ví dụ VIC nằm trong bài kiểm tra.
export function shortfall({ want, decide, arrive, fills, last, feePerShare }) {
  const n = fills.reduce((s, f) => s + f.qty, 0);
  const paid = fills.reduce((s, f) => s + f.qty * f.price, 0);
  const parts = { delay: n * (arrive - decide), trading: paid - n * arrive, opportunity: (want - n) * (last - decide), fee: n * feePerShare };
  return { ...parts, total: parts.delay + parts.trading + parts.opportunity + parts.fee };
}
