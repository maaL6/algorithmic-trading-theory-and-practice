import { TRUC, VIEC } from './mo-phong.js';
// Máy tính chọn đúng cả năm tình huống; điện thoại có hai lần tự đóng vị thế trong khi thuật toán vẫn chạy.
export async function choi(p, h, may) {
  const chay = () => h.bam(/^Chạy 240 ngày/);
  await chay();
  await h.chon(/^3$/); await chay();
  await h.chon(/^Có xu hướng$/); await chay();
  if (may === 'dt') { await h.chon(/^200$/); await chay(); await h.chon(/^2\.000$/); }
  await h.chon(/^10$/); await chay();
  await h.bam('Sang phần giám sát');
  for (const [i, t] of TRUC.entries()) {
    await h.bam(VIEC[may === 'dt' ? ['tay', 'dung', 'yen', 'tay', 'yen'][i] : t.dung]);
    await h.bam(i + 1 < TRUC.length ? 'Xem tình huống tiếp theo' : 'Xem tổng kết cả ngày');
  }
}
