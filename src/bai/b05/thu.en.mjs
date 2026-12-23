// Desktop: sort everything correctly, approve every other trade. Phone: put all seven in one group and skip every proposal.
const DUNG = { 'Stock Hunter': 'You decide, you place', Shield: 'You decide ahead', Advisor: 'It picks the trade', 'Yellow Light': 'You decide, you place' };
export async function choi(p, h, may) {
  for (let i = 0; i < 7; i++) {
    const ten = (await p.locator('.the.dang').innerText()).split('.')[0].trim();
    await p.locator('.nhom-nut', { hasText: may === 'may' ? DUNG[ten] ?? 'It decides, it places' : 'It picks the trade' }).click();
  }
  await h.bam('Leave from 9:00 to 11:00');
  for (let i = 0; i < 8; i++) await h.bam(may === 'may' && i % 2 === 0 ? /^Approve$/ : 'Skip');
  await h.cho(100);
}
export async function phieu(p, h, may) { await h.keo(/^Products that keep sending orders$/, may === 'may' ? 2 : 7); }
