export async function choi(p, h, may) {
  const ho = may === 'may' // xem đúng mục cần xem, quyết định theo bằng chứng
    ? [[['Hai equity curve', 'Max drawdown', 'Dao động lãi từng ngày'], 'Chặn lại'], [['Market regime', 'Max drawdown'], 'Cho sang paper trading'], [['Số lần mở out-of-sample', 'Vì sao có lãi'], 'Chặn lại'], [['Max drawdown', 'Hai equity curve', 'Vì sao có lãi'], 'Chặn lại']]
    : [[[], 'Cho sang paper trading'], [['Vì sao có lãi'], 'Chặn lại'], [['Max drawdown'], 'Cho sang paper trading'], [[], 'Cho sang paper trading']];
  await h.bam(may === 'may' ? '1,5 lần' : /^3 lần/);
  for (let i = 0; i < 4; i++) {
    for (const x of ho[i][0]) await h.bam(x);
    await h.bam(ho[i][1]);
    if (i < 3) await h.bam(`Duyệt thuật toán ${i + 2}`);
  }
  await h.keo('Số thuật toán chấm', 10);
  await h.chon('3 năm');
}
