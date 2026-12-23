export async function choi(p, h, may) {
  if (may === 'may') { // nhận hết 8 luật ở ván 1; ván 2 dừng ở 4
    for (let i = 0; i < 8; i++) await h.bam('Thêm luật này');
    await h.bam('Dừng, chạy bản 8 luật');
    await h.bam('Chơi lượt 2');
    for (let i = 0; i < 5; i++) await h.bam('Thêm luật này');
    await h.bam('Gỡ luật vừa thêm');
    await h.bam('Dừng, chạy bản 4 luật');
  } else { // bỏ vài luật, dừng sớm
    await h.bam('Bỏ qua, xem luật khác');
    await h.bam('Thêm luật này');
    await h.bam('Dừng, chạy bản 1 luật');
    await h.bam('Chơi lượt 2');
    await h.bam('Thêm luật này');
    await h.bam('Thêm luật này');
    await h.bam('Dừng, chạy bản 2 luật');
  }
  await h.bam('Xem kết quả out-of-sample của ba phiên bản');
  await h.chon('Thêm tham số');
}
