export async function choi(p, h, may) {
  if (may === 'may') { await h.keo(/^Thuật toán B/, 40); await h.keo(/^Thuật toán C/, 40); }
  else { await h.keo(/^Thuật toán A/, -30); await h.keo(/^Thuật toán C/, -40); }
  await h.bam('Chạy thử cả năm');
  await h.keo(/^Vốn chung/, 60);
  await h.keo(/^Vốn chung/, 70);
  await h.bam(/^Thay bằng ba thuật toán/);
  await h.chon(may === 'may' ? 'Khoảng 16%' : 'Vẫn khoảng 3%');
  await h.bam('Chạy với vốn 70');
  await h.keo(/^Vốn chung/, 90);
  await h.keo(/^Vốn chung/, 100);
}
