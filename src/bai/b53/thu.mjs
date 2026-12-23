export async function choi(p, h, may) {
  await h.bam('Xem phiên 2');
  await h.bam('Chạy đủ 100 phiên');
  await h.keo(/^Fill rate$/, may === 'may' ? 97 : 85);
  await h.chon('Đọc tài khoản');
  // Máy tính: viết hết bằng Python (trễ hạn) rồi sửa. Điện thoại: dùng phần mềm có sẵn hết (lệch) rồi sửa.
  const chon = async (ds) => { for (let i = 0; i < 4; i++) await h.chon(ds[i] === 'p' ? 'Python' : 'Phần mềm có sẵn', i); };
  await chon(may === 'may' ? 'pppp' : 'ssss');
  await h.bam(/^Ghép lại/);
  await h.doiToi(may === 'may' ? 'Tài khoản đúng nhưng trễ hạn.' : 'Kịp hạn nhưng tài khoản vẫn lệch.');
  await chon(may === 'may' ? 'pspp' : 'sssp');
  await h.bam(/^Ghép lại/);
  await h.doiToi('Kịp hạn và tài khoản khớp.');
}
