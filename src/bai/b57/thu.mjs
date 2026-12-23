export async function choi(p, h, may) {
  const dong = (m) => h.bam(`Chọn dòng ${m}`);
  if (may === 'may') {
    await h.bam('Đưa số này cho thuật toán');                       // cả chín dòng
    await dong('H'); await h.bam('Đưa số này cho thuật toán');       // còn G, K
    await dong('G'); await dong('K'); await h.bam('Đưa số này cho thuật toán');
    await h.bam('Tính ô thứ hai');
    await h.bam('Đưa số này cho thuật toán');                       // chỉ kỳ hạn gần nhất
    for (const k of ['VN30F2M', 'VN30F1Q', 'VN30F2Q']) await dong(k);
    await h.bam('Đưa số này cho thuật toán');
    await h.chon('60%');
  } else {
    for (const m of ['H', 'K', 'G', 'A']) await dong(m);
    await h.bam('Đưa số này cho thuật toán');                       // thiếu một mã trong rổ
    await dong('A'); await h.bam('Đưa số này cho thuật toán');
    await h.bam('Tính ô thứ hai');
    await dong('VN30F2M'); await h.bam('Đưa số này cho thuật toán');
    await dong('VN30F1Q'); await dong('VN30F2Q'); await h.bam('Đưa số này cho thuật toán');
  }
}
