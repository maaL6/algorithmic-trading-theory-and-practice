import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { dateVi, num, signed } from '../../core/format.js';
import { BA, GIO, GOI, NGUON, XOA, doi } from './du-lieu.js';

const co = (x) => (x ? 'yes' : 'no');
const gia = (x) => (x === null ? 'missing' : num(x, 1));
const VIEC = ['bought 3 contracts', 'freezes', 'restarts, says it holds 0 contracts', 'long 3 contracts', 'signal to buy 3 contracts'];
const TEN_NGUON = [['In use now', 'dropped out 3 times last month'], ['Fast source', 'replaces the current one'], ['Second source', 'runs alongside it']];

function Bang({ ten, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>Simulated</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss03() {
  return (
    <BossShell so={3} bang={(v) => ({
      'x03-goi-du-lieu': <Bang ten="Four data packages" cot={['Package', 'Prices', 'Financial statements', 'Foreign trades', 'Million VND']} dong={GOI.map((g) => ({ id: g.id, o: [`P${g.id}`, g.giay ? 'every second' : 'end of day', co(g.bc), co(g.kn), num(g.gia)] }))} />,
      'x03-loc-bay-phan-tram': <Bang ten="Three days the filter just deleted" cot={['Date', 'Day before', 'That day', 'Change']} dong={XOA.map((d) => ({ id: d[0], o: [dateVi(d[0]), num(d[1]), num(d[2], d[2] < 100 ? 1 : 0), `${signed(doi(d), 1)}%`] }))} />,
      'x03-hai-ban-sao': <Bang ten="Three price sources, minute by minute" cot={['Minute', 'Source A', 'Source B', 'Source C']} dong={BA.map(([p, ...g]) => ({ id: p, o: [p, ...g.map(gia)] }))} />,
      'x03-khoi-dong-lai': <Bang ten="The system and the account this morning" cot={['Time', 'Where', 'What it shows']} dong={GIO.map(([g, o], i) => ({ id: g, o: [g, o === 'tk' ? 'Account' : 'System', VIEC[i]] }))} />,
      'x03-tieu-ba-trieu': <Bang ten="Price sources to choose from" cot={['Source', 'Latency', 'Notes', 'Million VND']} dong={NGUON.map((n, i) => ({ id: i, o: [TEN_NGUON[i][0], `${num(n.tre, n.le)} seconds`, TEN_NGUON[i][1], n.gia ? num(n.gia) : 'paid'] }))} />,
    })[v.id] ?? null} />
  );
}
