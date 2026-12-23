export async function choi(p, h, may) {
  for (const k of may === 'may' ? [6, 9] : [8, 4]) await h.keo(/^Chia dữ liệu sau năm thứ$/, k);
  await h.bam('Cho thuật toán chạy tiếp năm thứ 11');
  const xep = async (ds) => { for (const n of ds) await p.locator('.nhom-nut', { hasText: n }).click({ timeout: 4000 }); };
  if (may === 'may') await xep(['In-sample', 'Dữ liệu tương lai', 'Tưởng là', 'Quá khứ out-of-sample', 'Tưởng là', 'Dữ liệu tương lai', 'Tưởng là']);
  else {
    // Bấm bừa: dồn hết vào một nhóm. Lần kiểm tra đầu chưa được xem lời giải của thẻ sai, chưa mở giải thích.
    await xep(Array(7).fill('Quá khứ out-of-sample'));
    await h.bam('Kiểm tra bảy thẻ');
    if ((await h.luu()).lessons['37'].stage !== 1 || await p.getByText('Đúng ra:').count()) throw new Error('dồn thẻ vào một nhóm mà vẫn qua ngay');
    await h.bam('Xếp lại 6 thẻ sai');
    await xep(['In-sample', 'Dữ liệu tương lai', 'Tưởng là', 'Quá khứ out-of-sample', 'Dữ liệu tương lai', 'Quá khứ out-of-sample']);
  }
  await h.bam(/^Kiểm tra (lại )?bảy thẻ/);
}
