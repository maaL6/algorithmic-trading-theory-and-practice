// Lãi lỗ từng tháng của bàn trong vòng "để sẵn bao nhiêu tiền sống", triệu đồng. Tháng 5 tới tháng 7 là ba tháng nhắc trong đề.
export const THANG = [90, 60, 20, 110, -40, 10, -30, 70, 50, 80, -10, 70];
// Số tiền phải có sẵn để tháng nào cũng rút được: mức thiếu sâu nhất kể từ một tháng bắt đầu bất kỳ.
export function quyCan(thang, rut) {
  let quy = 0, can = 0;
  for (const x of thang) { quy = Math.min(0, quy + x - rut); can = Math.max(can, -quy); }
  return can;
}
