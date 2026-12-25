import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed } from '../../core/format.js';
import { NGAY_NGAN, PHI } from './mo-phong.js';
import { A, B, GIAY, khung, NAM, PHI_TUAN, TUAN } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300;
const Lan = ({ ds, y, x, buoi }) => ds.map(([a, b], j) => buoi > a && <rect key={j} class={buoi >= b ? 'xam2' : 'xam'} x={x(a) + 1} width={Math.max(1, x(Math.min(buoi, b)) - x(a) - 2)} y={y} height={24} />);

function Tuan({ k, W }) {
  const x = thang(0, 10, 0, W), p = thang(0, PHI_TUAN.ps, 0, W - 62);
  const dong = [['cs', 70, 212], ['ps', 126, 262]];
  return (
    <>
      {NGAY_NGAN.map((d, i) => <g key={d}><line class="grid" x1={x(i * 2)} x2={x(i * 2)} y1={24} y2={150} /><Chu x={x(i * 2) + 5} y={18}>{d}</Chu></g>)}
      {dong.map(([c, y, yp]) => {
        const xong = k.roi[c].filter((r) => r === 1).length, phi = PHI[c];
        return (
          <g key={c}>
            <Chu c="dam" x={5} y={y - 8}>{NHAN.cho[c]}</Chu>
            <Lan ds={TUAN[c]} y={y} x={x} buoi={k.buoi} />
            {k.roi[c].map((r, j) => r > 0 && <rect key={j} class="trang" x={giua(x(Math.min(TUAN[c][j][1], 9.9)) - p(phi), p(phi * j), r) + 1} width={p(phi) - 2} y={giua(y, yp, r)} height={22} />)}
            {xong > 0 && <Chu c="dam" x={p(phi * k.roi[c].filter((r) => r > 0).length) + 8} y={yp + 16}>{num(phi * xong, 2)}</Chu>}
            <Chu x={0} y={yp - 6}>{NHAN.phiCua[c]}</Chu>
          </g>
        );
      })}
    </>
  );
}

function ve(t, W) {
  const k = khung(t);
  if (k.i === 0) return <Tuan k={k} W={W} />;
  const l = 30, x = thang(0, A.vong, l, W - 6), y = thang(0, 60, H - 48, 50), bo = k.i === 2, het = bo ? k.b === B.vong : k.a === A.vong;
  // Vạch đứng nối tiền lãi với tiền phí ở cùng số round trip: đỏ là phí nhiều hơn, xanh là lãi nhiều hơn.
  const vach = (tt, den, buoc, c) => Array.from({ length: Math.floor(den / buoc + 1e-9) }, (_, j) => { const n = (j + 1) * buoc, a = y(n * tt.lai), b = y(n * PHI.ps); return <rect key={j} class={c} x={x(n) - 1.5} width={3} y={Math.min(a, b)} height={Math.abs(a - b)} />; });
  return (
    <>
      <Chu c="dam" x={0} y={18}>{bo ? NHAN.namB : NHAN.namA}</Chu>
      {het && <Chu c={`to ${bo ? 'up' : 'down'}`} x={W} y={20} g="end">{NHAN.trieu(signed(bo ? NAM.b.con : NAM.a.con))}</Chu>}
      <Luoi y={y} vach={[0, 20, 40, 60]} l={l} W={W} fmt={(v) => num(v)} />
      {[B.vong, A.vong].map((v) => <Chu key={v} x={x(v)} y={H - 28} g={v === A.vong ? 'end' : 'middle'}>{num(v)}</Chu>)}
      <Chu x={W} y={H - 8} g="end">{NHAN.truc}</Chu>
      <g style={{ opacity: 1 - 0.68 * k.mo }}>
        {vach(A, k.a, 20, 'down')}
        <Duong ds={[[0, 0], [A.vong, NAM.a.gop]]} x={x} y={y} den={k.a} c="up" />
        {!bo && k.a === A.vong && <Chu c="up" x={W - 6} y={y(9)} g="end">{NHAN.lai(num(NAM.a.gop))}</Chu>}
      </g>
      <Duong ds={[[0, 0], [A.vong, NAM.a.phi]]} x={x} y={y} den={k.a} />
      {!bo && k.a === A.vong && <Chu x={x(A.vong * 0.76)} y={y(54)} g="end">{NHAN.phi(num(NAM.a.phi))}</Chu>}
      {bo && <>{vach(B, k.b, 10, 'up')}<Duong ds={[[0, 0], [B.vong, NAM.b.gop]]} x={x} y={y} den={k.b} c="up" dau="up" />
        {het && <><Chu c="up" x={x(B.vong)} y={y(NAM.b.gop) - 12} g="middle">{NHAN.lai(num(NAM.b.gop))}</Chu><Chu x={x(B.vong) + 8} y={y(NAM.b.phi) + 22}>{NHAN.phi(num(NAM.b.phi))}</Chu></>}</>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
