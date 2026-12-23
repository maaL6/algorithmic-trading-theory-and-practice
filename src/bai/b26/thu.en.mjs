export async function choi(p, h, may) {
  if (may === 'may') {
    await h.chon('Insider trades, 5 credits'); await h.bam('Run it for one day');       // stops
    await h.chon('Market data, 30 credits'); await h.bam('Run it for one day');     // runs, one package unused
    await h.bam('Drop the unused data and rerun');
    await h.bam('Buy data for Low P/E');
    await h.chon('Market data, 30 credits'); await h.chon('Financial statements, 35 credits'); await h.bam('Run it for one day'); // buys the wrong stock
    await h.chon('Dividends and bonus shares, 10 credits'); await h.bam('Run it for one day');
    await h.bam('Buy data for Outperformers');
    await h.chon('Market data, 30 credits'); await h.bam('Run it for one day');     // stops
    await h.chon('Market indices, 5 credits'); await h.bam('Run it for one day');
  } else { // spend every credit
    for (const g of ['Market data, 30 credits', 'Macroeconomic data, 10 credits', 'Commodity prices, 10 credits', 'Foreign investor trades, 5 credits']) await h.chon(g);
    await h.bam('Run it for one day'); await h.bam('Buy data for Low P/E');
    for (const g of ['Market data, 30 credits', 'Financial statements, 35 credits', 'Dividends and bonus shares, 10 credits']) await h.chon(g);
    await h.bam('Run it for one day'); await h.bam('Buy data for Outperformers');
    for (const g of ['Market data, 30 credits', 'Market indices, 5 credits', 'Dividends and bonus shares, 10 credits', 'Macroeconomic data, 10 credits']) await h.chon(g);
    await h.bam('Run it for one day');
  }
}
