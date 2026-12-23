// Words of the final project. Same structure as tot-nghiep-chu.js; page numbers are those of the English edition.
export const VIET = {
  1: { hoi: 'What does step 1 produce? What should you be able to answer about your idea before you move on?', tu: ['lenhlo', 'lenhthitruong'], y: [
    ['Trading rules clear enough for a computer to follow: buy or sell, when, what order type, at what price, how much', '15, 33'],
    ['Why the rules should make money, such as a habit or an emotion that makes other people lose out. “It worked in the past” is not a reason', '123, 191'],
    ['What would make you drop the idea, written down before you test it', null, 'this site’s addition, not part of step 1 in the book']] },
  2: { hoi: 'What decides which data you collect in step 2? What harm does a poor data source do?', tu: ['dotre', 'dophu'], y: [
    ['The idea decides. Basic data is enough for most algorithms, and only complex ones need things like financial statements or macro figures', '15'],
    ['A source has to be complete, so you need several of them to cross-check for gaps', '91–92'],
    ['With high latency your orders chase old prices, so a profit in the backtest may vanish in real trading', '91, 97']] },
  3: { hoi: 'Which errors does step 3 deal with, and how do you avoid deleting good data? What happens if an error slips through?', tu: ['nhintruoc'], y: [
    ['Look for missing rows, duplicates, outliers, and dates or times that don’t line up between sources', '17, 87–89'],
    ['Check against another source before you fix or delete anything, because a genuinely wild day looks like an error too', '88', 'the reason is this site’s'],
    ['Leftover errors distort the backtest, and sometimes they look like profit. With a wrong timestamp, the algorithm knows the news before it is out', '87, 105']] },
  4: { hoi: 'What question does step 4 answer, and on which part of the data? What does it take for the result to be believable?', tu: ['trongmau', 'truotgia'], y: [
    ['Whether the algorithm makes money, using only the first 70% or so of the data (in-sample). The other 30% is set aside as out-of-sample', '17'],
    ['Taxes, fees and slippage are all deducted', '17'],
    ['There are at least 300 trades, because with fewer the result could easily be luck', '17']] },
  5: { hoi: 'What do you optimize in step 5, and which parameter set should you pick? What tells you the algorithm is overfitted?', tu: ['thamso', 'trongmau', 'quakhop'], y: [
    ['Test many parameter sets, on in-sample data only', '17–18, 116'],
    ['Pick from a stable area, where the neighboring sets also do well, instead of a tall peak standing alone', '18, 125'],
    ['It is overfitted when extra rules and parameters make the in-sample result better and the result on new data worse', '115, 121']] },
  6: { hoi: 'Step 5 already looks good, so why do you need step 6? Why should you open the out-of-sample data only once?', tu: ['trongmau', 'quakhop'], y: [
    ['Step 5 may look good only because the algorithm was tuned on that very data, so it has to be checked on data it has never seen', '18, 126'],
    ['Compare with step 5. If the results are similar, carry on. If they are far apart, suspect overfitting and look for the reason', '18, 127'],
    ['Open it again and again and some version will eventually pass by luck, and the data is no longer new', '129']] },
  7: { hoi: 'What does paper trading tell you that a backtest can’t? What must you stick to while it runs, and when may you move on to step 8?', tu: ['trengiay', 'trongmau'], y: [
    ['Nobody knows the coming prices, not even the person who wrote the algorithm, so the test is more objective', '18, 135'],
    ['The criteria are written down as numbers before you start. No rule or parameter changes along the way, and if you make one you start over', '135–136'],
    ['Results have to be similar to the out-of-sample backtest before you move to a small account', '18']] },
  8: { hoi: 'How does a small account test differ from paper trading? What do you measure, what do you compare it with, and what if the gap is large?', tu: ['khoplenh', 'truotgia', 'tylekhop'], y: [
    ['Real orders need someone on the other side, so you can measure slippage, fill rate and system bugs', '139–140'],
    ['Compare what you measured with what you assumed in the backtest', '139–140'],
    ['If the gap is large, find the wrong assumption before you add capital, because it is rarely just bad luck', '141']] },
  9: { hoi: 'What is left to do once you trade for real? When do you stop the algorithm, and how much leverage do you use?', tu: ['mdd', 'nguongdung', 'donbay'], y: [
    ['Keep monitoring, fix bugs, and compare with the expectations you wrote down: return, drawdown, slippage', '19, 144–145'],
    ['Stop at the threshold you set in advance, usually a multiple of the maximum drawdown. Don’t stop because of a feeling', '145, 193–195'],
    ['Don’t use all the leverage you are allowed, because too much of it can turn a good algorithm into a losing one', '168–169']] },
};

export const CACH = { vung: 'Stable area', dinh: 'Highest peak', thu: '5 weekday pairs', muoi: '10 pairs' };

export const PHE = {
  khong: 'No hypothesis has an edge in this market.',
  hop: (g, caGrid) => `This market suits ${g}${caGrid ? ' and grid' : ''}.`,
  lai: (s) => `gained ${s}`, lo: (s) => `lost ${s}`,
  boDung: 'You tried all three hypotheses and nothing passed in-sample, so there was nothing to open.',
  boSom: (ten) => `“${ten}” had passed in-sample, but you walked away before opening the out-of-sample data, so you’ll never know whether it held up.`,
  chuaDat: (loNam, lenh) => `This approach didn’t even pass in-sample (${[loNam && `it ${loNam} a year`, lenh && `it made only ${lenh} trades`].filter(Boolean).join(' and ')}), so you shouldn’t have opened the out-of-sample data.`,
  ngoaiLo: (s) => `Out-of-sample it ${s} a year`,
  ngoaiGiam: (s, trong) => `Out-of-sample it made only ${s} a year, less than half of the ${trong} in-sample`,
  vanChay: ', and you ran it anyway.', nenBo: ', so you were right to drop it.',
  mayMan: (s, bo) => `The following year it ${bo ? 'would have gained' : 'gained'} ${s}, but that was only luck.`,
  phong: (s, dinh) => `The following year it would still have ${s}. The edge is real, but ${dinh ? 'picking the highest peak' : 'using that many parameter pairs'} inflated the in-sample result. If you had used a pair from the stable area, the algorithm would have passed.`,
  vanLai: (s, bo) => `The following year it ${bo ? 'would have' : 'still'} gained ${s}, but you didn’t know that when you decided.`,
  boDat: 'This approach met both criteria and you dropped it anyway.',
  tranhLo: (s) => `Dropping it spared you a loss of ${s} the following year, but you didn’t know that when you decided.`,
  dungMaLo: 'You did every step right and still lost money.',
  nhoMay: (n, lot) => `On ${n} markets with no edge like this one, grid with a single pair from the stable area still met both criteria ${lot} times. That is why paper trading, the small account and a stop threshold exist.`,
  quaCa: 'You ran it only after it had met both criteria.',
};
