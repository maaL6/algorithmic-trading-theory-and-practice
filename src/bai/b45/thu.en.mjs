export async function choi(p, h) {
  for (const L of [1, 2, 4.5]) await h.keo(/^Leverage$/, L);
  await h.bam(/^Settle on/);
}
export async function phieu() { /* the slider already has a starting value */ }
