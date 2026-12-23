const dong = (p, g, thu = 0) => p.getByRole('button', { name: `Select row ${g}` }).nth(thu);
export async function choi(p, h, may) {
  const chon = async (...ds) => { for (const [g, i] of ds) { await dong(p, g, i).click(); await h.cho(40); } };
  await h.chon('Over 3 std devs');
  await p.getByText('This rule flags 1 of the 16 rows').waitFor({ timeout: 2000 });
  if (may === 'may') { // fix everything with the six checks
    await chon(['02:07'], ['09:05'], ['09:08'], ['09:10'], ['09:13']);
    await h.bam('Cross-check');
    await chon(['09:10'], ['09:13']); // deselect the rows that match
    await h.bam('Correct to match');
    await h.keo(/^Fetch a missing minute/, 3);
    await h.bam('Fetch 09:03, uses 1 check');
    await chon(['09:02', 1], ['09:12'], ['09:13'], ['09:14']);
    await h.bam('Delete');
    await h.bam('Lock this table');
    await p.getByText('You fixed 6 of 6 errors').waitFor({ timeout: 3000 });
    if ((await h.luu()).desk.loi !== 0) throw new Error('the desk should record 0 errors');
  } else { // careless: delete every flagged row
    await h.chon('Far from median');
    await chon(['09:05'], ['09:08'], ['09:10'], ['09:11'], ['09:12'], ['09:13'], ['09:14'], ['09:15']);
    await h.bam('Delete');
    await h.bam('Lock this table');
    await p.getByText('You fixed 3 of 6 errors but deleted 3 good rows').waitFor({ timeout: 3000 });
    if ((await h.luu()).desk.loi !== 6) throw new Error('the desk should record 6 errors');
    await h.bam('Start this table over');
    await chon(['09:08'], ['09:05']); await h.bam('Delete');
    await chon(['09:02', 0]); await h.bam('Delete');
    await chon(['09:08']); await h.bam('Restore');
    await chon(['09:08']); await h.bam('Cross-check'); await h.bam('Correct to match');
    await h.bam('Lock this table');
    await p.getByText('You fixed 3 of 6 errors').waitFor({ timeout: 3000 });
    if ((await h.luu()).desk.loi !== 3) throw new Error('the desk should record 3 errors');
  }
}
