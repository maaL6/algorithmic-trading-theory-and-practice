import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';

const THUOC = [
  { id: 'x', o: ['X', 'Holds stocks', '26%', '34%'] },
  { id: 'y', o: ['Y', 'Market-neutral', '8%', '4%'] },
];
const DAO = [
  { id: 'p', o: ['P', '28%', '25%'] },
  { id: 'q', o: ['Q', '13%', '8%'] },
];
const HOSO = [
  { id: 'z', o: ['Z', '6', '5', '83%'] },
  { id: 'w', o: ['W', '2,000', '1,100', '55%'] },
];
const DU = [200, 260, 221, 234, 208, 300, 252, 290].map((v, i) => ({ id: i, o: [String(i + 1), String(v)] }));

function Bang({ ten, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>Hypothetical figures</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss08() {
  return (
    <BossShell so={8} bang={(v) => ({
      'x08-hai-thuoc': <Bang ten="January: two proposals for 100 million" cot={['Proposal', 'What it does', 'Return', 'Benchmark']} dong={THUOC} />,
      'x08-cung-dao-dong': <Bang ten="March: volatility capped at 16%" cot={['Algorithm', 'Return per year', 'Volatility']} dong={DAO} />,
      'x08-hai-tram-ho-so': <Bang ten="May: two of the 200 applicants" cot={['Applicant', 'Trades', 'Wins', 'Win rate']} dong={HOSO} />,
      'x08-tim-sut': <Bang ten="Month-end balance, million VND" cot={['Month', 'Balance']} dong={DU} />,
    })[v.id] ?? null} />
  );
}
