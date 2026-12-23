export async function choi(p, h, may) {
  const xep = async (the, nhom) => { await p.locator('.xep .the', { hasText: the }).click(); await p.locator('.nhom-nut', { hasText: nhom }).click(); await h.cho(50); };
  if (may === 'may') await h.chon('Assume no order');
  else await h.chon('Cancel, resend');
  if (may === 'dt') { // wrong first: resend when nobody answers
    await xep('Answer: filled', 'Record 1 contract'); await xep('Answer: waiting', 'Send the order again'); await xep('no order with this ID', 'Send the order again'); await xep('times out too', 'Send the order again');
    await h.bam('Run 1,000 timeouts');
    await p.getByText('still has a hole').waitFor({ timeout: 2000 });
    await xep('Answer: waiting', 'ask again soon'); await xep('times out too', 'ask again soon');
  } else {
    await xep('Answer: filled', 'Record 1 contract'); await xep('Answer: waiting', 'ask again soon'); await xep('no order with this ID', 'Send the order again'); await xep('times out too', 'ask again soon');
  }
  await h.bam('Run 1,000 timeouts');
  await p.getByText('All 1,000 times, you end up with exactly 1 order').waitFor({ timeout: 2000 });
  await h.keo(/^Ask about each stock every$/, 0);
  await h.keo(/^Ask about each stock every$/, 5);
  await h.chon('Stop asking and switch to streaming');
}
