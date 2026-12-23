export async function choi(p, h, may) {
  await h.bam(may === 'may' ? 'Let the computer run rule A' : 'Let the computer run rule B');
  await h.bam(/^Let the computer run/);
  await h.keo(/^Delay after the signal$/, 40);
  await h.keo(/^Delay after the signal$/, 0.5);
  await p.getByRole('switch').click({ force: true });
  await h.cho();
}
