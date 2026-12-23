// Máy tính: giao Thỏ ở phần đoán, rồi loại đúng thuật toán ở đúng bước. Điện thoại: chia đều, bỏ qua từ bước 6, quay lại rồi loại hết.
export async function choi(p, h, may) {
  const quyet = async (loai) => {
    for (const li of await p.locator('.b06-con > li').all()) await li.locator('label', { hasText: loai.includes((await li.locator('> b').innerText()).trim()) ? 'Loại' : 'Đi tiếp' }).click();
  };
  const dong = (g) => h.bam(`Chốt bước ${g}, sang bước sau`);
  if (may === 'may') {
    for (const [g, loai] of [[4, ['Thỏ']], [5, []], [6, ['Rồng']], [7, []], [8, ['Sếu']]]) { await quyet(loai); await dong(g); await h.cho(60); }
  } else {
    await quyet([]); await dong(4); await quyet([]); await dong(5);
    await h.bam('Bỏ qua các bước còn lại, giao vốn luôn');
    await h.bam('Quay lại bước 6');
    await quyet(['Thỏ', 'Rồng', 'Sếu', 'Rùa']); await dong(6);
  }
  await h.cho(150);
}
