import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { SO } from './mo-phong.js';
import { CHAM, CUOI, GIAY, GIAY_TO, khung, SUA } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310, het = [...GIAY_TO, ...CHAM, ...SUA].map((p) => p[1]), LO = Math.min(0, ...het), HI = Math.max(...het);
function ve(t, W) {
  const k = khung(t), l = 40, phai = 48, x = thang(0, SO, l, W - phai), y = thang(LO, HI, H - 40, 42);
  const cuoi = (v, c) => <Chu c={`dam ${c}`} x={W} y={y(v) + 5} g="end">{signed(v)}</Chu>;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{[NHAN.giay, NHAN.cham, NHAN.sua][k.i]}</Chu>
      <Luoi y={y} vach={[0, 20, 40].filter((v) => v <= HI + 5)} l={l} W={W - phai} fmt={(v) => num(v)} />
      <Duong ds={GIAY_TO} x={x} y={y} den={k.giay} c="dash" dau="dash" />{k.giay === SO && cuoi(CUOI.giay, '')}
      {k.cham > 0 && <Duong ds={CHAM} x={x} y={y} den={k.cham} c={k.i === 2 ? 'ghost' : 'down'} dau={k.i === 1 ? 'down' : undefined} />}{k.cham === SO && cuoi(CUOI.cham, 'down')}
      {k.sua > 0 && <Duong ds={SUA} x={x} y={y} den={k.sua} c="up" dau="up" />}{k.sua === SO && cuoi(CUOI.sua, 'up')}
      <Chu x={l} y={H - 8}>{NHAN.truc(SO)}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
