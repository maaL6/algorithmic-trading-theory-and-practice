// Máy tính điều tra đủ bảy dấu hiệu. Điện thoại hỏi toàn câu dễ, nghi nhầm người mới.
export async function choi(p, h, may) {
  const gioi = may === 'may';
  await h.bam(gioi ? /giá lúc này$/ : /như trong tin$/);
  await h.bam(/^Theo tiếp cho hết 20 phiên/);
  await h.bam('Mở nhóm chat ra điều tra');
  for (const c of gioi ? [/sao kê đầy đủ/, /Sao tin luôn tới sau/, /giá đóng nến hay/, /Một tháng lãi/] : [/công nghệ gì/, /ảnh chụp lệnh thắng/, /Một tháng lãi/, /sao kê đầy đủ/]) await h.bam(c);
  for (const c of gioi ? [/Đã SHORT ở 1\.699,3/, /23\/23 lệnh/, /Cứ 15 phút/, /Phòng VIP/, /Sao kê là bí mật/, /Nghèo mà còn/, /Thuật toán độc quyền/] : [/phiên chiều mở lúc/, /23\/23 lệnh/, /năm ảnh của sáng nay/]) await h.bam(c);
  await h.bam(/^Nộp báo cáo/);
  await h.bam(gioi ? /^Chưa thấy dấu hiệu nào/ : /^Cũng là lừa đảo/);
}
