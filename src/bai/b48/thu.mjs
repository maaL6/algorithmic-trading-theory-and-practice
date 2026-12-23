export async function choi(p, h, may) {
  await h.bam('Chọn dòng 11:29:56:983'); // dòng 1.082,4 phải bị trả lại
  await h.bam('Chọn dòng 11:29:56:772');
  await h.bam(/^Xem backtest bỏ sót/);
  await h.keo(/^Limit order bán/, may === 'may' ? 1082.5 : 1082.3);
  await h.keo(/^Stop-loss khi giá xuống/, 1081.6);
  const chon = async (chu) => { await p.locator('.segments label', { hasText: chu }).click(); await h.cho(120); };
  await chon('0,5 giây');
  await chon('0,25 giây');
  await h.bam(/^Dùng lệnh của mình/);
  await chon('30');
  await chon(may === 'may' ? '1.000' : '100');
  if (may !== 'may') await chon('1.000');
}
