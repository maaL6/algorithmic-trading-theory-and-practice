import { cho, THU } from './mo-phong.js';
export async function choi(p, h, may) {
  for (const t of THU.slice(1)) {
    const dung = cho(t) === 'lai', ai = may === 'may' || t.id % 3 === 0 ? dung : !dung;
    await h.chon(t.id % 2 ? /^Sure$/ : /^Guessing$/);
    await h.bam(ai ? 'Give it to the strategist' : 'Give it to the execution trader');
    await h.bam(t.id === 8 ? /^That’s all the emails/ : `Open email ${t.id + 1}`);
  }
  if (may === 'dt') { await h.bam(/^If the email says/); await h.bam(/^If it’s 300,000/); }
  await h.bam(/^If what and how much/);
}
