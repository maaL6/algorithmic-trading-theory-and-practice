// Desktop finds all seven signs. Phone asks the easy questions and flags a beginner by mistake.
export async function choi(p, h, may) {
  const gioi = may === 'may';
  await h.bam(gioi ? /the price right now$/ : /as in the alert$/);
  await h.bam(/^Follow all 20 days/);
  await h.bam('Open the chat and investigate');
  for (const c of gioi ? [/full account statement/, /alerts always come after/, /candle’s closing price/, /make in a month/] : [/What technology/, /screenshots of your winning/, /make in a month/, /full account statement/]) await h.bam(c);
  for (const c of gioi ? [/SHORTED at 1,699\.3/, /23 out of 23/, /every 15 minutes/, /VIP room/, /statement is confidential/, /picking holes/, /proprietary algorithm/] : [/afternoon session open/, /23 out of 23/, /five from this morning/]) await h.bam(c);
  await h.bam(/^Submit your report/);
  await h.bam(gioi ? /^No signs so far/ : /^Another scam/);
}
