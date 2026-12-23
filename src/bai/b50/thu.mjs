export async function choi(p, h, may) {
  await h.bam('Cho cả phòng giao dịch một năm');
  await h.chon('Tăng 30%');
  if (may === 'may') { await h.chon(/^30$/); await h.chon(/^5$/); } else { await h.chon(/^10$/); await h.chon(/^2$/); }
  await h.bam(/^Chịu, không cách nào/);
  await h.keo(/^Hai năm sau/, 115);
  await h.keo(/^Hai năm sau/, may === 'may' ? 150 : 200);
  await h.bam(/^Chịu, không cứu được A/);
}
