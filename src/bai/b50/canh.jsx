import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { money, num, signed } from '../../core/format.js';
import { PHI, SO_BAN } from './mo-phong.js';
import { CAP, cuaAi, GIAY, khung, nam, NGUOI, TIEN, TOI } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 316, CY = 118, RY = 104, KHAY = 262;
function Phong({ k, W }) {
  const cx = W / 2, rx = Math.min(W / 2 - 8, 250), cho = (j) => { const a = Math.PI + (j / SO_BAN) * 2 * Math.PI; return [cx + rx * Math.cos(a), CY + RY * Math.sin(a)]; };
  const mot = k.i === 0, A = 0, B = SO_BAN / 2, [ax, ay] = cho(A), [bx, by] = cho(B), n = nam();
  const phiMot = 2 * PHI, tongNay = mot ? (k.roi === 1 ? -phiMot : 0) : k.p === 1 ? n.tong : -n.phi * k.p, xong = !mot && k.p === 1;
  return (
    <>
      {Array.from({ length: SO_BAN }, (_, j) => { const [x, y] = cho(j); return <circle key={j} class={`dot ${!mot && k.mau ? (n.l[j] > 0 ? 'up' : 'down') : 'b50-mo'}`} cx={x} cy={y} r={rx < 160 ? 3.4 : 5} style={{ strokeWidth: 0 }} />; })}
      {mot && [cho(A), cho(B)].map(([x, y], j) => <circle key={j} class="dot" cx={x} cy={y} r="9" />)}
      {mot && <>
        <Chu c="dam" x={ax + 16} y={ay + 4}>short</Chu><Chu c="dam" x={bx - 16} y={by + 4} g="end">long</Chu>
        <Chu x={cx} y={CY + 36} g="middle" o={k.gia * (1 - k.trao)}>{NHAN.giaLen}</Chu>
        {k.trao === 1 && <><Chu c="dam down" x={ax + 16} y={ay + 24}>{NHAN.nghin(signed(-TIEN / 1000))}</Chu><Chu c="dam up" x={bx - 16} y={by + 24} g="end">{NHAN.nghin(signed(TIEN / 1000))}</Chu></>}
        {k.trao > 0 && k.trao < 1 && <circle class="dot" cx={giua(ax, bx, k.trao)} cy={CY} r="11" />}
        {k.roi > 0 && k.roi < 1 && [[ax, ay], [bx, by]].map(([x, y], j) => <rect key={j} class="xam2" x={giua(x, cx + (j ? 6 : -20), k.roi)} width={14} y={giua(y, KHAY + 8, k.roi)} height={10} />)}
      </>}
      {/* Tiền lãi lỗ chạy thẳng từ desk này sang desk kia. Phí rơi từ chỗ desk xuống khay ở ngoài phòng. */}
      {!mot && CAP.map(([a, b], j) => { const p = k.bay[j], [x1, y1] = cho(a), [x2, y2] = cho(b); return p > 0 && p < 1 && <circle key={j} class="dot" cx={giua(x1, x2, p)} cy={giua(y1, y2, p)} r="6" />; })}
      {!mot && CAP.map(([, b], j) => { const p = k.roi[j], [x, y] = cho(b); return p > 0 && p < 1 && <rect key={j} class="xam2" x={x - 5} width={10} y={giua(y, KHAY + 8, p * p)} height={8} />; })}
      <Chu c="b50-chu" x={cx} y={62} g="middle">{NHAN.cong}</Chu><Chu c={`to b50-chu ${tongNay < 0 ? 'down' : ''}`} x={cx} y={88} g="middle">{tongNay ? money(tongNay) : '0'}</Chu>
      {xong && k.mau === 1 && <Chu c="dam" x={cx} y={CY + 36} g="middle">{NHAN.coLai(num(n.lai), num(SO_BAN))}</Chu>}
      <rect class="khung" x={1} width={W - 2} y={KHAY} height={26} />
      {mot ? k.roi === 1 && <rect class="xam2" x={cx - 14} width={28} y={KHAY + 5} height={16} /> : <rect class="xam2" x={4} width={(W - 8) * k.p} y={KHAY + 3} height={20} />}
      <Chu x={0} y={H - 6}>{NHAN.khay}</Chu><Chu c="dam" x={W} y={H - 6} g="end">{mot ? (k.roi === 1 ? money(phiMot) : '0') : money(n.phi * k.p)}</Chu>
    </>
  );
}

function ve(t, W) {
  const k = khung(t);
  if (k.i < 2) return <Phong k={k} W={W} />;
  const o = W / NGUOI.length, w = Math.min(60, o - 6), y = thang(0, TOI / 5, H - 46, 66);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.congTy(num(k.V))}</Chu>
      <Chu c={`to ${k.tong > 0.5 ? 'up' : ''}`} x={W} y={20} g="end">{signed(k.tong)}</Chu>
      {NGUOI.map((id, j) => {
        const [bo, ve2] = cuaAi(id, k.V), x = o * (j + 0.5), lai = ve2 - bo, daBan = j < 2;
        return (
          <g key={id}>
            <rect class={daBan ? 'o' : 'xam2'} x={x - w / 2} width={w} y={y(Math.min(bo, ve2))} height={y(0) - y(Math.min(bo, ve2))} />
            {Math.abs(lai) > 0.01 && <rect class={lai > 0 ? 'up' : 'down'} x={x - w / 2} width={w} y={y(Math.max(bo, ve2))} height={Math.abs(y(bo) - y(ve2))} />}
            <Chu c={`dam ${lai > 0.5 ? 'up' : lai < -0.5 ? 'down' : ''}`} x={x} y={y(Math.max(bo, ve2)) - 8} g="middle">{signed(lai)}</Chu>
            <Chu c="dam" x={x} y={H - 26} g="middle">{id}</Chu>
          </g>
        );
      })}
      <Chu x={o} y={H - 6} g="middle">{NHAN.daBan}</Chu><Chu x={o * 4.5} y={H - 6} g="middle">{NHAN.dangGiu}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu, ve });
