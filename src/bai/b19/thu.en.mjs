export async function choi(p, h, may) {
  // Desktop: every stock judged correctly. Phone: two new stocks judged with the limits for existing members.
  const o = (ten) => h.bam(ten);
  await o(/^Hill meets every condition/);
  await o(/^Ocean meets every condition/);
  await (may === 'may' ? o(/^Reject Forest because too little value/) : o(/^Forest meets every condition/));
  await o(/^Reject Cloud because its free-float/);
  await (may === 'may' ? o(/^Reject Wind because its P\/E/) : o(/^Wind meets every condition/));
  await o(/^Reject Star because too little of its foreign/);
  await h.bam(/^Submit the list/);
  const mua = /^Buy (with \d+ days|on the fund)/;
  await h.neu(mua);
  await h.chon(may === 'may' ? /^After the reports$/ : /^Right now$/);
  await h.neu(mua);
  for (const luc of [/^After the list$/, /^Right now$/]) { // the guess may already be one of these
    if ((await h.luu()).lessons[19].play.lan.length >= 2) break;
    await h.chon(luc); await h.neu(mua);
  }
  await h.bam(may === 'may' ? /^Buy the stock only$/ : /^Buy the stock and short/);
}
