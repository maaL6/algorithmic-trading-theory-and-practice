import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signedPct } from '../../core/format.js';
import { DAY } from './mo-phong.js';
import { DOT, GIA, GIAY, khung, SO_DOT, VAO } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 306, mau = (v) => (v > 0 ? 'up' : 'down');
const Hang = ({ d, k, W, y, w }) => d.o.map((v, i) => { const x = (W / SO_DOT) * (i + 0.5), cao = Math.abs(y(v) - y(0)) * k[i]; return cao > 0 && <rect key={i} class={mau(v)} x={x - w / 2} width={w} y={v > 0 ? y(0) - cao : y(0)} height={cao} />; });
function ve(t, W) {
  const k = khung(t);
  if (k.i === 0) {
    const l = 36, dinh = DAY * 100, x = thang(-25, 10, l + 10, W - 6), y = thang(0, 6, H - 58, 40);
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.gia}</Chu>
        <Luoi y={y} vach={[0, 2, 4]} l={l} W={W} fmt={(v) => num(v)} />
        <Duong ds={GIA} x={x} y={y} den={k.phien} dau={k.phien < 10} />
        {VAO.map((v) => k.phien >= v.t && (
          <g key={v.id}>
            {k.con > 0 && <rect class="trang" x={x(v.t) - 4} width={8} y={y(v.gia + v.con * k.con)} height={y(v.gia) - y(v.gia + v.con * k.con)} />}
            <circle class="dot" cx={x(v.t)} cy={y(v.gia)} r="6.5" />
            {k.con === 1 && <Chu c="dam" x={x(v.t)} y={y(dinh) - 9} g="middle">{num(v.con, 1)}</Chu>}
            <Chu x={x(v.t)} y={H - 34} g="middle">{num(-v.t)}</Chu>
          </g>))}
        {k.phien >= 0 && <><line class="grid" x1={x(0)} x2={x(0)} y1={y(dinh)} y2={y(0)} /><Chu c="dam" x={x(0)} y={H - 34} g="middle">{NHAN.quy}</Chu></>}
        <Chu x={l} y={H - 8}>{NHAN.phien}</Chu>
      </>
    );
  }
  if (k.i === 1) {
    const d = DOT[0], y = thang(-0.012, 0.05, H - 14, 50), saiDau = d.o.indexOf(d.lo), xong = k.hang[0][SO_DOT - 1] === 1;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.cach.som}</Chu>
        {xong && <Chu c="to up" x={W} y={20} g="end">{NHAN.tb(signedPct(d.tb, 1))}</Chu>}
        <line class="grid" x1={0} x2={W} y1={y(0)} y2={y(0)} />
        <Hang d={d} k={k.hang[0]} W={W} y={y} w={W / SO_DOT - 8} />
        {k.hang[0][0] === 1 && <Chu c="dam up" x={4} y={y(d.dung) - 9}>{NHAN.dung(signedPct(d.dung, 1))}</Chu>}
        {k.hang[0][saiDau] === 1 && <Chu c="dam down" x={0} y={y(d.lo) + 22}>{NHAN.sai(signedPct(d.lo, 1))}</Chu>}
      </>
    );
  }
  return DOT.map((d, j) => {
    const g = j * 102, y = thang(0, 0.045, g + 78, g + 32);
    return k.hang[j][0] > 0 && (
      <g key={d.id}>
        <Chu c="dam" x={0} y={g + 18}>{NHAN.cach[d.id]}</Chu>
        {k.hang[j][SO_DOT - 1] === 1 && <Chu c="to up" x={W} y={g + 20} g="end">{signedPct(d.tb, 1)}</Chu>}
        <line class="grid" x1={0} x2={W} y1={y(0)} y2={y(0)} />
        <Hang d={d} k={k.hang[j]} W={W} y={y} w={W / SO_DOT - 8} />
      </g>);
  });
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
