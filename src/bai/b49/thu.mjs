// Máy tính đoán 40 mã, chỉ đúng hai hình thật. Điện thoại giữ mức 10, chỉ hai hình ngẫu nhiên.
export async function phieu(p, h, may) { if (may === 'may') await h.keo(/^Số mã tăng hoặc giảm hơn 15%/, 40); }
export async function choi(p, h, may) {
  await h.bam('Sinh 100 mã ngẫu nhiên');
  for (const i of may === 'may' ? [3, 5] : [1, 4]) await h.bam(new RegExp(`^Hình ${i},`));
  await h.bam('Xem đáp án');
  await h.bam(may === 'may' ? /^Hôm nay giá tăng/ : /^Mười phiên vừa rồi giá tăng/);
  await h.bam(may === 'may' ? /^Chưa giao/ : /^Giao 100 triệu/);
  await h.chon(may === 'may' ? '1.000' : '250');
  await h.cho(200);
}
