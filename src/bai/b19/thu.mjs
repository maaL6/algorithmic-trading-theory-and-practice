export async function choi(p, h, may) {
  // Máy tính: lọc đúng hết. Điện thoại: dùng nhầm ngưỡng của mã trong rổ cho hai mã mới.
  const o = (ten) => h.bam(ten);
  await o(/^Núi đạt mọi điều kiện/);
  await o(/^Biển đạt mọi điều kiện/);
  await (may === 'may' ? o(/^Loại Rừng vì giá trị khớp/) : o(/^Rừng đạt mọi điều kiện/));
  await o(/^Loại Mây vì vốn hóa/);
  await (may === 'may' ? o(/^Loại Gió vì P\/E/) : o(/^Gió đạt mọi điều kiện/));
  await o(/^Loại Sao vì room ngoại/);
  await h.bam(/^Chốt danh sách/);
  const mua = /^Mua (khi còn|đúng phiên)/;
  await h.neu(mua);
  await h.chon(may === 'may' ? /^Sau báo cáo$/ : /^Ngay bây giờ$/);
  await h.neu(mua);
  for (const luc of [/^Sau công bố$/, /^Ngay bây giờ$/]) { // lần đoán có thể đã trùng một lúc mua
    if ((await h.luu()).lessons[19].play.lan.length >= 2) break;
    await h.chon(luc); await h.neu(mua);
  }
  await h.bam(may === 'may' ? /^Chỉ mua cổ phiếu$/ : /^Mua cổ phiếu và short/);
}
