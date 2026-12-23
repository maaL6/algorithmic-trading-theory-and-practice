// Máy tính chọn cảnh báo đầu tiên (một tuần lỗ), điện thoại chọn phương án cuối (không đặt cảnh báo).
export async function choi(p, h, may) {
  await h.bam(may === 'may' ? /để đóng vị thế ngay/ : /Chờ dữ liệu có lại/);
  for (let i = 0; i < 30; i++) {
    const co = async (ten) => (await p.getByRole('button', { name: ten }).count()) > 0;
    if (await co(/^Chạy 2\.000 desk/)) break;
    if (await co(/^Bỏ qua cảnh báo/)) { if (may === 'may' && i > 8) await h.bam(/^Dừng thuật toán để tìm nguyên nhân/); else await h.bam(/^Bỏ qua cảnh báo/); }
    else if (await co(/^Dừng hai ngày/)) await h.bam(may === 'may' ? /^Dừng hai ngày/ : /^Để nguyên tới hết tuần/);
    else await h.bam(/^Chạy tuần \d+/);
  }
  await h.bam(/^Chạy 2\.000 desk/);
  await h.chon('Thắng ít hơn');
  await h.cho(300);
}
