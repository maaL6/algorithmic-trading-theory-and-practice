export async function choi(p, h, may) {
  await h.bam(may === 'may' ? 'Cho máy chạy quy tắc A' : 'Cho máy chạy quy tắc B');
  await h.bam(/^Cho máy chạy/);
  await h.keo(/^Mua sau tín hiệu$/, 40);
  await h.keo(/^Mua sau tín hiệu$/, 0.5);
  await p.getByRole('switch').click({ force: true });
  await h.cho();
}
