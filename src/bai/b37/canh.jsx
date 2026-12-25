import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct, signed } from '../../core/format.js';
import { DAI, GHI_SO, LAI, SO_NAM, TEN } from './mo-phong.js';
import { BAO, CHIA, CHO, GIAY, HO, khung, KIEU, nam11, NHOM_NAM } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 304;
// 200 ô, mỗi ô một năm thứ 11. Bước paper trading đổi dần các ô lỗ ở 40 phiên đầu thành ô rỗng.
function haiTram(k, W) {
  const { ds } = nam11(), c = Math.min(W / 20, 26), x0 = (W - c * 20) / 2, y0 = 62, cao = 19, dem = ds.map((d, n) => (n < k.giay ? d.sau : n < k.ngay ? d.ngay : undefined));
  const lo = dem.filter((v) => v !== undefined && v !== null && v < 0).length, ngoai = dem.filter((v) => v === null).length;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{k.giay ? NHAN.giay(GHI_SO) : NHAN.ngay}</Chu>
      <Chu x={0} y={42}>{NHAN.moiO}</Chu>
      {dem.map((v, n) => { const x = x0 + (n % 20) * c, y = y0 + Math.floor(n / 20) * cao; return v === null
        ? <rect key={n} class="xam" x={x + c / 2 - 2} width={4} y={y + cao / 2 - 2} height={4} />
        : <rect key={n} class={v === undefined ? 'o' : v < 0 ? 'down' : 'up'} x={x + 1} width={c - 2} y={y + 1} height={cao - 2} />; })}
      <Chu c="to down" x={0} y={H - 12}>{NHAN.namLo(num(lo))}</Chu>
      <Chu x={W} y={H - 12} g="end" o={k.giay ? 1 : 0}>{NHAN.ngoai(num(ngoai))}</Chu>
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) return haiTram(k, W);
  const n = LAI.length, b = W / (n + 2 * HO), x = (v) => (v + 0.5) * b, y = thang(0.55, -0.35, 66, H - 66), w = b * 0.66, c = (v) => signed(v * 100);
  const vach = (CHIA + HO) * b, dung = k.xep === 0 || k.xep === 1; // các cột đang đổi chỗ thì tạm giấu số, để số không đè nhau
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.dau[k.i]}</Chu>
      <line class="cross" x1={0} x2={W} y1={y(0)} y2={y(0)} />
      {LAI.map((v, i) => {
        const p = k.moc[i], cx = x(k.cho[i]), cuoi = i >= CHIA;
        return p > 0 && (
          <g key={i}>
            <rect class={v < 0 ? 'down' : 'up'} x={cx - w / 2} width={w} y={y(Math.max(0, v * p))} height={Math.abs(y(v * p) - y(0))} />
            {p === 1 && dung && <Chu c={v < 0 ? 'down' : 'up'} x={cx} y={v < 0 ? y(v) + 17 : y(v) - 6} g="middle">{c(v)}</Chu>}
            {dung && <Chu c={cuoi ? 'dam' : ''} x={cx} y={H - 30} g="middle">{i + 1}</Chu>}
            {cuoi && k.i > 0 && <rect class="khung" x={cx - b / 2 + 1.5} width={b - 3} y={H - 47} height={24} />}
          </g>
        );
      })}
      {k.i === 0 && k.kq > 0 && <g style={{ opacity: k.kq }}>
        <line class="mark" x1={vach} x2={vach} y1={34} y2={H - 22} />
        <Chu x={0} y={H - 6}>{NHAN.trong(pct(BAO.trong))}</Chu><Chu c="dam" x={W} y={H - 6} g="end">{NHAN.ngoaiMau(pct(BAO.ngoai))}</Chu>
      </g>}
      {k.i === 1 && KIEU.map((g, j) => { const ds = NHOM_NAM[j].map((i) => CHO[i]); return <Chu key={g} c="dam" x={x((ds[0] + ds[ds.length - 1]) / 2)} y={H - 6} g="middle" o={k.kq}>{TEN[g]}</Chu>; })}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu, ve });
