export async function choi(p, h, may) {
  await h.keo(/^Cả thị trường/, 12);
  await h.keo(/^Rổ hơn hay kém/, -3);
  await h.bam(/^Sang phần 2/);
  await h.keo(/^Số hợp đồng bán/, may === 'may' ? 7 : 3);
  await h.bam(/^Chốt \d+ hợp đồng/);
  await h.bam(/^Sang phần 3/);
  await h.chon(may === 'may' ? '60 triệu' : '0 đồng');
  await h.bam('Nghe máy');
}
