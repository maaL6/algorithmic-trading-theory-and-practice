// Máy tính: đoán API trước, lượt 1 làm đủ việc, lượt 2 làm thừa phần giá thời gian thực. Điện thoại: đoán làm song song, lượt 2 bỏ cơ sở dữ liệu và log lệnh.
export async function choi(p, h, may) {
  const viec = (ten) => h.neu(p.locator('.b04-viec button', { hasText: ten })); // dự đoán đã làm sẵn việc đầu
  const chay = async () => { for (const t of ['Định hình thuật toán', 'Nối API', 'Lấy giá']) if (!(await p.getByRole('button', { name: /^Chạy ngay sau tuần/ }).count())) await viec(t); await h.bam(/^Chạy ngay sau tuần/); };
  if (may === 'may') { await viec('Định hình thuật toán'); await viec('Lấy giá'); await viec('Dựng cơ sở dữ liệu'); await viec('Làm log lệnh'); }
  await chay();
  await h.bam('Chơi lượt 2 với ý tưởng khác');
  await viec('Định hình thuật toán');
  if (may === 'may') { await viec('Lấy giá'); await viec('Dựng cơ sở dữ liệu'); }
  await viec('Nối API');
  await chay();
  await h.cho(100);
}
