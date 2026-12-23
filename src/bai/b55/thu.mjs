export async function phieu(p, h, may) {
  await h.chon(may === 'may' ? '3,75 tỷ' : '7,5 tỷ');
  await h.keo(/^Số người hết tiền$/, may === 'may' ? 0 : 60);
}
export async function choi(p, h, may) {
  await h.bam('Chạy thêm một năm');
  await h.bam('Chạy hết 20 năm');
  await h.bam('Xem kịch bản 2');
  await h.bam('Chạy hết 20 năm');
  await h.bam(/^Chạy 10\.000/);
  await h.keo(/^Vốn ban đầu$/, 15);
  await h.doiToi('Mức này an toàn nhưng dư nhiều');
  await h.keo(/^Vốn ban đầu$/, 7.75);
  await h.bam(/^Chốt/);
  await h.keo(/^Return dao động mỗi năm$/, may === 'may' ? 0 : 30);
  await h.keo(/^Nhân mỗi tỷ lệ với$/, may === 'may' ? 2 : 0.7);
  if (may === 'dt') await h.chon('Hiện nay');
}
