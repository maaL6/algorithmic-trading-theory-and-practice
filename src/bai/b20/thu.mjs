export async function choi(p, h, may) {
  // Máy tính hỏi trúng chỗ vướng; điện thoại hỏi sai câu rồi làm hết.
  const hoi = may === 'may' ? [/^Bán xong/, /^Làm trọn/, /^Làm trọn/, /^Mình có thật/] : [/^Làm trọn/, /^Mình có thật/, /^Mua xong/, /^Làm trọn/];
  for (let i = 0; i < 4; i++) {
    await h.bam(hoi[i]);
    if (may === 'dt') await h.bam(/^Mua xong|^Bán xong/);
    await h.bam(may === 'dt' || i === 1 ? /^Làm, bỏ vào/ : /^Bỏ qua cơ hội/);
  }
  await h.bam(/^Chạy 200 lượt, chậm 1 giờ/);
  await h.keo(/^Leg short đi sau/, may === 'may' ? 2 : 1);
  await h.bam(/^Chạy 200 lượt/);
  await h.bam(/^Đặt luật/);
}
