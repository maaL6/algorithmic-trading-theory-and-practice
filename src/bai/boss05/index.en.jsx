import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { BA_CAP, NAM_CAP, SO_LUAT, VON_THANG } from './mo-phong.js';

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss05() {
  return (
    <BossShell so={5} bang={(v) => ({
      'x05-thuoc': <Bang ten="How the three pairs did" ghi="Made-up numbers" cot={['', 'Profit', 'Max drawdown']} dong={BA_CAP.map((c) => ({ id: c.ten, o: [c.ten, `${num(c.lai)}%`, `−${num(c.sut)}%`] }))} />,
      'x05-so-luat': <Bang ten="Sharpe ratio of the four versions" ghi="Made-up numbers" cot={['Version', 'Training set', 'Validation set']} dong={SO_LUAT.map((c) => ({ id: c.n, o: [`${c.n} rules`, num(c.hl, 1), num(c.hc, 1)] }))} />,
      'x05-nam-cap': <Bang ten="Your colleague’s five pairs" ghi="Made-up numbers" cot={['Day', 'N (days)', 'α (threshold)']} dong={NAM_CAP.map((c) => ({ id: c.thu, o: [c.thu, num(c.N), `${num(c.a, c.a ? 1 : 0)}%`] }))} />,
      'x05-nguong': <Bang ten="The live account" ghi="Million VND, made-up numbers" cot={['When', 'Capital']} dong={VON_THANG.map((c) => ({ id: c.thang, o: [c.thang, num(c.von, 1)] }))} />,
    })[v.id] ?? null} />
  );
}
