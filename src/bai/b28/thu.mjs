export async function choi(p, h, may) {
  const phieu = (await h.luu()).lessons[28].guess;
  if (!['24g', '0,5', 'ngan', 'dai'].includes(phieu) && globalThis.process?.argv.some((a) => a.startsWith('--phieu='))) { // phương án ở giữa: chỉ đi cho hết đường
    for (const i of [8, 0, 3, 4]) await h.keo(/^TTL$/, i);
    await h.chon('Thêm nguồn thứ hai'); await h.keo(/^TTL$/, 10); await h.keo(/^TTL$/, 4);
    return;
  }
  if (may === 'dt') { // phương án cuối là 24 giờ
    await p.getByText('35,0 điểm').first().waitFor({ timeout: 2000 });
    for (const i of [8, 0, 3]) await h.keo(/^TTL$/, i);
    await p.getByText('Gợi ý: trung bình 2 giây').waitFor({ timeout: 2000 });
  }
  await h.keo(/^TTL$/, 4);
  if (may === 'may') { await p.getByText('Bạn đã tìm được một mức đạt').waitFor({ timeout: 2000 }); await h.keo(/^TTL$/, 9); await h.keo(/^TTL$/, 4); }
  await p.getByText('TTL 10 giây đạt cả hai điều kiện').waitFor({ timeout: 2000 });
  await h.chon('Thêm nguồn thứ hai');
  await h.keo(/^TTL$/, 10);
  await p.getByText('Có nguồn thứ hai mà thuật toán không hỏi tới lần nào').waitFor({ timeout: 2000 });
  if (may === 'may') await h.keo(/^TTL$/, 4);
}
