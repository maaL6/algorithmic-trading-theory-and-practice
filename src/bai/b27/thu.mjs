const dong = (p, g, thu = 0) => p.getByRole('button', { name: `Chọn dòng ${g}` }).nth(thu);
export async function choi(p, h, may) {
  const chon = async (...ds) => { for (const [g, i] of ds) { await dong(p, g, i).click(); await h.cho(40); } };
  await h.chon('Quá 3 độ lệch chuẩn');
  await p.getByText('Luật này đánh dấu 1/16 dòng').waitFor({ timeout: 2000 });
  if (may === 'may') { // dọn đúng hết, dùng vừa đủ sáu lượt
    await chon(['02:07'], ['09:05'], ['09:08'], ['09:10'], ['09:13']);
    await h.bam('Đối chiếu');
    await chon(['09:10'], ['09:13']); // bỏ chọn dòng khớp
    await h.bam('Sửa theo nguồn thứ hai');
    await h.keo(/^Lấy thêm một phút/, 3);
    await h.bam('Lấy dòng 09:03, tốn 1 lượt');
    await chon(['09:02', 1], ['09:12'], ['09:13'], ['09:14']);
    await h.bam('Xóa dòng');
    await h.bam('Chốt bảng này');
    await p.getByText('Bạn xử lý được 6/6 lỗi').waitFor({ timeout: 3000 });
    if ((await h.luu()).desk.loi !== 0) throw new Error('desk phải ghi 0 lỗi');
  } else { // làm ẩu: dùng luật tự động rồi xóa hết dòng được đánh dấu
    await h.chon('Xa trung vị');
    await chon(['09:05'], ['09:08'], ['09:10'], ['09:11'], ['09:12'], ['09:13'], ['09:14'], ['09:15']);
    await h.bam('Xóa dòng');
    await h.bam('Chốt bảng này');
    await p.getByText('Bạn xử lý được 3/6 lỗi nhưng xóa nhầm 3 dòng đúng').waitFor({ timeout: 3000 });
    if ((await h.luu()).desk.loi !== 6) throw new Error('desk phải ghi 6 lỗi');
    await h.bam('Làm lại bảng này từ đầu');
    await chon(['09:08'], ['09:05']); await h.bam('Xóa dòng');
    await chon(['09:02', 0]); await h.bam('Xóa dòng');
    await chon(['09:08']); await h.bam('Khôi phục');
    await chon(['09:08']); await h.bam('Đối chiếu'); await h.bam('Sửa theo nguồn thứ hai');
    await h.bam('Chốt bảng này');
    await p.getByText('Bạn xử lý được 3/6 lỗi').waitFor({ timeout: 3000 });
    if ((await h.luu()).desk.loi !== 3) throw new Error('desk phải ghi 3 lỗi');
  }
}
