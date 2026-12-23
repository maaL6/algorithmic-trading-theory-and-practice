export async function choi(p, h, may) {
  // Chữ ở phần đoán cũng có "sáng hôm sau", nên chỉ tìm trong phần chơi.
  const muc = async (ten) => { await p.locator('.stage.wide label', { hasText: ten }).first().click({ timeout: 4000 }); await h.cho(80); };
  const nhan = 'Bao nhiêu phần trăm số hợp đồng là để hedge?';
  if (may === 'may') { // đoán gì cũng chạy luật cùng ngày trước
    await muc('Cùng ngày'); await h.bam('Chạy 250 phiên');
    await muc('Sáng hôm sau'); await h.bam('Chạy 250 phiên');
    await muc('Kéo một chút'); await muc('Kéo khá mạnh');
    await h.keo(nhan, 0.3);
    await muc('Dùng giá thật của phiên đó');
  } else { // đoán: không theo
    await muc('Sau ba phiên'); await h.bam('Chạy 250 phiên');
    await muc('Sáng hôm sau'); await h.bam('Chạy 250 phiên');
    await muc('Cùng ngày'); await h.bam('Chạy 250 phiên');
    await muc('Kéo khá mạnh');
    await h.keo(nhan, 1);
  }
}
