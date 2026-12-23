// Desktop gets it right at once; the phone does a few useless things first and tries to send a file that still leaks.
export async function choi(p, h, may) {
  await h.bam('Deal with it now');
  const viec = may === 'dt' ? ['Delete the file', 'Check the order history', 'Change your login password', 'Revoke the API key', 'Check the order history'] : ['Revoke the API key', 'Check the order history'];
  for (const v of viec) await h.bam(new RegExp(`^${v}`));
  await h.bam('Redo the file for the freelancer');
  const cham = (ten) => p.locator('.nhat-ky tr', { hasText: ten }).first().click();
  if (may === 'dt') { await cham('API_SECRET'); await cham('CUT_LOSS_THRESHOLD'); await h.bam('Try sending this file'); await cham('CUT_LOSS_THRESHOLD'); } else await cham('API_SECRET');
  await cham('API_KEY'); await cham('ACCESS_TOKEN'); await cham('ACCOUNT');
  await h.bam('Try sending this file');
}
