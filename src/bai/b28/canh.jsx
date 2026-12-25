import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { cache, DAU_DUT, GIAY, HAN_NGAN, HET_HAN, khung, nguonHai, that, TOI, TU } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300;
function ve(t, W) {
  const k = khung(t), l = 52, x = thang(TU, TOI, l, W - 8), y = thang(1214, 1198, 60, H - 34), hai = k.i === 2;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{hai ? NHAN.ttl(HAN_NGAN) : NHAN.khongTtl}</Chu>
      {k.i > 0 && !hai && <Chu c="to down" x={W} y={20} g="end">{NHAN.lech(num(k.lech, 1))}</Chu>}
      <Luoi y={y} vach={[1212, 1208, 1204, 1200]} l={l} W={W} fmt={(v) => num(v)} />
      {k.i > 0 && <><rect class="xam mo" x={x(DAU_DUT)} width={x(k.den) - x(DAU_DUT)} y={50} height={H - 84} /><Chu x={x(DAU_DUT) + 6} y={H - 42}>{NHAN.dut}</Chu></>}
      {!hai && <Duong ds={cache} x={x} y={y} den={k.den} c="tc" dau="tc" />}
      {hai && <Duong ds={cache} x={x} y={y} den={Math.min(k.den, HET_HAN)} c="tc" dau="tc" />}
      <Duong ds={that} x={x} y={y} den={k.den} c={hai ? 'ghost' : ''} dau={!hai} />
      {hai && <Duong ds={nguonHai} x={x} y={y} den={k.den} dau />}
      <Chu c="tc" x={l} y={H - 8}>{hai ? NHAN.hetHan : NHAN.cache}</Chu>
      <Chu c="dam" x={W} y={H - 8} g="end">{hai ? NHAN.nguonHai : NHAN.that}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
