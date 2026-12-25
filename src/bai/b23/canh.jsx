import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { DAI, GIO } from './mo-phong.js';
import { CO1, DAI1, GIAY, GOM, HAI, khung, LENH } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 316;
// Mỗi nhóm chấm là một nét gồm nhiều đoạn dài 0, đầu tròn, để nghìn lệnh vẫn vẽ nhẹ.
const Cham = ({ ds, P, x, y, w, h, r, c = '', o }) => <path class={`line ${c}`} style={{ strokeWidth: r * 2, opacity: o }} d={ds.map((l) => `M${(x + ((l.t % P) / P) * w).toFixed(1)} ${(y + ((Math.floor(l.t / P) + 0.5) / Math.ceil(GIO / P)) * h).toFixed(1)}h0`).join('')} />;
const Dai = ({ tu, P, x, y, w, h }) => (tu + DAI > P ? [[tu, P], [0, tu + DAI - P]] : [[tu, tu + DAI]]).map(([a, b]) => <rect key={a} class="b23-dai" x={x + (a / P) * w} width={((b - a) / P) * w} y={y} height={h} />);
function ve(t, W) {
  const k = khung(t);
  if (k.i < 2) {
    const o = { P: k.P, x: 4, y: 34, w: W - 8, h: H - 66 }, daToi = (l) => l.t <= k.toi;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{k.khac > 0 ? NHAN.lenh(num(LENH.filter(daToi).length)) : NHAN.cung(num(GOM.length), num(CO1))}</Chu>
        <rect class="b23-khung" x={0} y={30} width={W} height={H - 58} />
        {k.khac > 0 && <Cham {...o} ds={LENH.filter((l) => l.kl !== CO1 && daToi(l))} r={1.7} c="ghost" o={k.khac} />}
        {k.lo > 0 && <Cham {...o} ds={GOM.filter((l) => !l.len)} r={2} c="ghost" />}
        <Cham {...o} ds={GOM.filter((l) => daToi(l) && (l.len || !k.lo))} r={2.2} />
        {k.lo === 1 && <Dai {...o} tu={DAI1.tu} />}
        <Chu x={0} y={H - 8}>{NHAN.hang(num(k.P))}</Chu>
        {k.lo === 1 && <Chu c="dam" x={W} y={H - 8} g="end">{NHAN.trongDai(DAI1.dem)}</Chu>}
      </>
    );
  }
  const w = (W - 16) / 2, h = 86;
  return HAI.map((m, j) => {
    const g = j * 164;
    return (
      <g key={m.id}>
        <Chu c="dam" x={0} y={g + 18}>{NHAN.ma[m.id]}</Chu><Chu x={W} y={g + 18} g="end">{NHAN.nhip(num(m.co), num(m.P))}</Chu>
        {m.gio.map((a, i) => { const o = { P: m.P, x: i * (w + 16) + 3, y: g + 31, w: w - 6, h: h - 6 }, hien = i ? k.sau : GIO; return (
          <g key={i}>
            <rect class="b23-khung" x={i * (w + 16)} y={g + 28} width={w} height={h} />
            <Cham {...o} ds={a.l.filter((l) => l.t <= hien)} r={1.5} /><Dai {...o} tu={m.tu} />
            <Chu c="dam" x={i * (w + 16)} y={g + 134}>{i === 0 ? NHAN.gioNay(a.dem) : k.sau === GIO ? NHAN.gioSau(a.dem) : NHAN.dangCho}</Chu>
          </g>); })}
      </g>);
  });
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
