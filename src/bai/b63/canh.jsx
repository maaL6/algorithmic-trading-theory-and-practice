import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed } from '../../core/format.js';
import { GIA_NAY, N, TRAN } from './mo-phong.js';
import { DONG, GIAY, khung, TOI_DA } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300, hang = (j) => 74 + j * 42;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 1) {
    const O = 14, o = W / (O + 1), xo = (j) => (j - k.vao) * o + o / 2, y = thang(GIA_NAY, TRAN, 246, 134), xc = 26, xm = 74;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.cuaSo(num(N))}</Chu>
        {Array.from({ length: O + 1 }, (_, j) => { const cu = j === 0, moi = j === O; return <rect key={j} class={cu || moi ? 'trang' : 'xam'} x={xo(j) + 1.5} width={o - 3} y={cu ? giua(32, 62, k.vao) : moi ? giua(2, 32, k.vao) : 32} height={26} style={{ opacity: cu ? 1 - k.vao : moi ? k.vao : 1 }} />; })}
        <Chu x={W / 2} y={80} g="middle" o={k.vao}>{NHAN.giuNguyen(num(N - 1))}</Chu>
        <line class="grid" x1={0} x2={W} y1={y(TRAN)} y2={y(TRAN)} /><line class="grid" x1={0} x2={W} y1={y(GIA_NAY)} y2={y(GIA_NAY)} />
        <Chu x={W} y={y(TRAN) - 8} g="end">{NHAN.tran(num(TRAN, 1))}</Chu><Chu x={W} y={y(GIA_NAY) + 20} g="end">{NHAN.moi(num(GIA_NAY, 1))}</Chu>
        {k.vao === 1 && <><circle class="dot" cx={xc} cy={y(GIA_NAY)} r="6" /><Chu x={xc} y={y(GIA_NAY) + 20} g="middle">{NHAN.moiNgan}</Chu><Chu c="dam" x={xm} y={y(k.cu) - 12} g="middle">{NHAN.cuNgan}</Chu></>}
        {k.cach > 0 && <line class="net" x1={xm} x2={xm} y1={y(GIA_NAY)} y2={y(k.cu)} />}
        {k.vao === 1 && <circle class="dot" cx={xm} cy={y(k.cu)} r="6" />}
        <Chu c="dam" x={xm + 12} y={(y(GIA_NAY) + y(TRAN)) / 2 - 6} o={k.cach > 0 ? 1 : 0}>{NHAN.cach(num(k.cach, 1))}</Chu>
        <Chu c="dam" x={xm + 12} y={(y(GIA_NAY) + y(TRAN)) / 2 + 16} o={k.chia}>{NHAN.chia(num(N), num(TOI_DA, 2))}</Chu>
        <Chu x={0} y={H - 6}>{NHAN.cu}</Chu>
      </>
    );
  }
  if (k.i === 0) {
    const c1 = W * 0.62, c2 = W;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.log}</Chu>
        <Chu x={0} y={46}>{NHAN.gio}</Chu><Chu x={c1} y={46} g="end">{NHAN.truoc}</Chu><Chu x={c2} y={46} g="end">{NHAN.nay}</Chu>
        <line class="grid" x1={0} x2={W} y1={54} y2={54} />
        {DONG.map((d, j) => k.hien[j] && <g key={d.id}><Chu x={0} y={hang(j) + 5}>{d.gio}</Chu><Chu c="dam" x={c1} y={hang(j) + 5} g="end">{num(d.truoc, 2)}</Chu><Chu c="dam" x={c2} y={hang(j) + 5} g="end">{num(d.nay, 2)}</Chu></g>)}
        <Chu x={0} y={H - 6}>{NHAN.dungYen(num(GIA_NAY, 1))}</Chu>
      </>
    );
  }
  const x = thang(-0.7, 0.7, 58, W - 30), xa = x(-TOI_DA), xb = x(TOI_DA);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.doi}</Chu>
      <Chu c="tc" x={x(0)} y={42} g="middle">{NHAN.toiDa(num(TOI_DA, 2))}</Chu>
      <line class="ref" x1={xa} x2={xa} y1={50} y2={H - 26} /><line class="ref" x1={xb} x2={xb} y1={50} y2={H - 26} />
      {DONG.map((d, j) => { const v = k.cot[j]; return (
        <g key={d.id}>
          <Chu x={0} y={hang(j) + 5}>{signed(d.doi, 2)}</Chu>
          <rect class={d.sai ? 'trang' : 'xam2'} x={Math.min(x(0), x(v))} width={Math.abs(x(v) - x(0))} y={hang(j) - 10} height={20} />
          <Chu c="dam" x={W} y={hang(j) + 6} g="end" o={k.dau[j]}>{d.sai ? '✕' : '✓'}</Chu>
        </g>); })}
      <Chu x={0} y={H - 6} o={k.dau[DONG.length - 1]}>{NHAN.ket(DONG.filter((d) => d.sai).length, DONG.length)}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
