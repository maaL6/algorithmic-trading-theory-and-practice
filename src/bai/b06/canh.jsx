import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signedPct } from '../../core/format.js';
import { STEPS } from '../../data/steps.js';
import { CON } from './mo-phong.js';
import { GIAY, khung, SO, TIEN } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 318, hang = (i) => 62 + i * 66, CAO = 26;
const moc = (g) => [8, 7, 6, 4, 1].find((m) => m <= g); // số đo mới nhất đã có tới bước g
function ve(t, W) {
  const k = khung(t), c = W / 9;
  if (k.i === 2) {
    const x = thang(0, 160, 0, W - 34);
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.giaoLuon}</Chu><Chu x={W} y={18} g="end">{NHAN.phien(num(k.phien))}</Chu>
        {k.con.map(({ id }, i) => { const v = TIEN[id][k.phien][1], y = hang(i); return <g key={id}><Chu c="dam" x={0} y={y}>{CON[id].ten}</Chu><rect class={v >= 100 ? 'up' : 'down'} x={0} width={x(v)} y={y + 9} height={CAO} /><Chu c={`dam ${v >= 100 ? 'up' : 'down'}`} x={x(Math.max(v, 100)) + 8} y={y + 27}>{num(v)}</Chu></g>; })}
        <line class="ref" x1={x(100)} x2={x(100)} y1={44} y2={H - 14} />
      </>
    );
  }
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.buoc(k.buoc, STEPS[k.buoc - 1].name)}</Chu>
      {k.con.map((a, i) => {
        const y = hang(i), m = moc(a.do), v = SO[a.id][m], nay = Math.round(a.o);
        return (
          <g key={a.id}>
            <Chu c="dam" x={0} y={y}>{CON[a.id].ten}</Chu>
            <Chu c={v < 0 ? 'dam down' : ''} x={W} y={y} g="end">{NHAN.do[m](signedPct(v, m > 6 ? 1 : 0))}</Chu>
            {Array.from({ length: 9 }, (_, j) => <rect key={j} class={j + 1 < a.o ? 'xam' : 'o'} x={j * c + 1} width={c - 2} y={y + 9} height={CAO} />)}
            <rect class="trang" x={(a.o - 1) * c + 1} width={c - 2} y={y + 9} height={CAO} />
            {a.ve > 0 && <rect class="vien" x={(a.do - 1) * c + 2} width={c - 4} y={y + 10} height={CAO - 2} />}
            {Array.from({ length: 9 }, (_, j) => (a.hong && j + 1 === a.do ? <Chu key={j} c={a.ve > 0.3 ? 'dam' : 'toi'} x={(j + 0.5) * c} y={y + 27} g="middle">✕</Chu> : <Chu key={j} c={j + 1 === nay ? 'toi' : j + 1 < a.o ? 'dam' : ''} x={(j + 0.5) * c} y={y + 27} g="middle">{j + 1}</Chu>))}
          </g>
        );
      })}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
