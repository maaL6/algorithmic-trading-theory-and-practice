// Máy tính chọn "dừng thuật toán" rồi làm đúng quy trình. Điện thoại chọn "lệnh nhỏ" rồi can thiệp lung tung.
export async function choi(p, h, may) {
  const NUT = { tat: /^Dừng thuật toán, tự xử lý/, dao: /tự đặt lệnh ngược/, ghi: /ghi một dòng/, nho: /đặt lệnh nhỏ/ };
  for (const c of may === 'may' ? ['ghi', 'ghi', 'tat', 'ghi', 'nho', 'tat'] : ['tat', 'dao', 'ghi', 'tat', 'dao', 'nho']) await h.bam(NUT[c]);
  await h.bam(/^Chạy 1\.000 năm khác/);
  await h.cho(300);
}
