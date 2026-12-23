export async function choi(p, h, may) {
  for (const d of may === 'may' ? [0.5, 1] : [0.3, 0.6]) {
    await h.keo(/^Cách mid price/, d);
    await h.neu(/^Chạy phiên yên ắng/);
  }
  await h.keo(/^Cách mid price/, 0.7); await h.neu(/^Chạy phiên yên ắng/);
  await h.bam(/^Chốt \d/);
  await h.bam(/^Chạy phiên một chiều, không giới hạn/);
  await h.chon(/^3 hợp đồng$/);
  await h.bam(/^Chạy phiên một chiều, giới hạn 3/);
}
