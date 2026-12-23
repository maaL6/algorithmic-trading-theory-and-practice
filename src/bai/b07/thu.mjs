import { cho, THU } from './mo-phong.js';
export async function choi(p, h, may) {
  for (const t of THU.slice(1)) {
    const dung = cho(t) === 'lai', ai = may === 'may' || t.id % 3 === 0 ? dung : !dung;
    await h.chon(t.id % 2 ? /^Chắc$/ : /^Đang đoán$/);
    await h.bam(ai ? 'Giao người làm chiến lược' : 'Giao người đặt lệnh');
    await h.bam(t.id === 8 ? /^Đọc xong hộp thư/ : `Mở email ${t.id + 1}`);
  }
  if (may === 'dt') { await h.bam(/^Email có chữ/); await h.bam(/^Từ 300\.000/); }
  await h.bam(/^Mua bán gì và bao nhiêu/);
}
