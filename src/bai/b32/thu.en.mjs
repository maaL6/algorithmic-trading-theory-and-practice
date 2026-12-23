// Desktop fixes the worst line first; the phone starts with the overfitting line, then tries 500 contracts.
export async function choi(p, h, may) {
  await h.chon('Deduct taxes and fees');
  await h.chon('Deduct slippage');
  await h.chon('Contract, 140 million');
  await h.bam('Open your assistant’s second report');
  await h.bam(may === 'may' ? /bars\[t\]\.low/ : /key=return_this_year/);
  for (const t of ['Fill in the next minute', 'Use parameters chosen in advance', 'Fill level by level', 'Let orders arrive 2 seconds late']) {
    const o = p.locator('label.switch', { hasText: t });
    if (!(await o.locator('input').isChecked())) await o.click();
  }
  await h.cho();
  if (may === 'dt') await h.chon(/^500$/);
}
