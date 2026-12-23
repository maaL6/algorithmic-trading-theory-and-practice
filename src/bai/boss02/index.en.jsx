import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';
import { BAI_DANG, GIA_LUOI, HAI_DOAN, LENH, LUOI, MA_G, NGUONG_BAI } from './du-lieu.js';

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss02() {
  return (
    <BossShell so={2} bang={(v) => ({
      'x02-khop-dat': <Bang ten="The last five trades" ghi="Simulated" cot={['At the signal', 'Bought at', 'Sold at', 'Profit before fees']} dong={LENH.map(([a, b, c], i) => ({ id: i, o: [num(a, 1), num(b, 1), num(c, 1), `${signed(c - b, 1)} points`] }))} />,
      'x02-bai-dang': <Bang ten="The last nine sessions of stock K" ghi="Simulated" cot={['Session', 'Price change', 'Posts about K']} dong={BAI_DANG.map(([g, n], i) => ({ id: i, tone: n > NGUONG_BAI ? 'tc' : undefined, o: [String(i + 1), `${signed(g, 1)}%`, num(n)] }))} />,
      'x02-ra-khoi-luoi': <Bang ten={`Four short positions, price now ${num(GIA_LUOI)}`} ghi="Simulated" cot={['Sold at', 'Loss (points)', 'Loss (million VND)']} dong={LUOI.map((g) => ({ id: g, o: [num(g), num(GIA_LUOI - g), num((GIA_LUOI - g) / 10, 1)] }))} />,
      'x02-doi-kieu': <Bang ten="The momentum rule on VN30 futures" ghi="Simulated" cot={['Period', 'Price', 'Trades', 'Million VND']} dong={HAI_DOAN.map(([d, a, b, t, lt, h, lh]) => ({ id: d, o: [d, `${num(a)} to ${num(b)}`, `${t} won, ${h} lost`, signed(t * lt - h * lh)] }))} />,
      'x02-re-gia': <Bang ten="Stock G in numbers" ghi="Simulated" cot={['', 'Last year', 'This year']} dong={[['Earnings per share (VND)', num(MA_G.cu), num(MA_G.moi)], ['P/E the bot is using', num(MA_G.gia / MA_G.cu), 'not updated']].map((o, i) => ({ id: i, o }))} />,
    })[v.id] ?? null} />
  );
}
