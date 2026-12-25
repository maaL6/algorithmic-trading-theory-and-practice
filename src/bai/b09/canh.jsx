import { Chu, Cot, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { CHOT_LOI, NHIP } from './mo-phong.js';
import { CAT4, CO, DAU, DUOC, GIA, GIAY, khung, KHONG, PHI, THUA1 } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 316, THANG = GIA.filter((_, i) => i !== THUA1), LO = GIA[THUA1], SAN = Math.min(...GIA.flat().map((p) => p[1])) - 1;
function ve(t, W) {
  const k = khung(t), l = 40;
  if (k.i === 0) {
    const x = thang(0, NHIP, l, W - 8), y = thang(SAN, CHOT_LOI, H - 62, 62), xong = k.nhip === NHIP;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.gia(DAU)}</Chu>
        <Luoi y={y} vach={[0, -5, -10].filter((v) => v > SAN)} l={l} W={W} fmt={(v) => signed(v)} />
        <line class="ref" x1={l} x2={W} y1={y(CHOT_LOI)} y2={y(CHOT_LOI)} /><Chu c="tc" x={W} y={y(CHOT_LOI) - 8} g="end">{NHAN.chot(CHOT_LOI)}</Chu><Chu x={l - 8} y={y(CHOT_LOI) + 5} g="end">{signed(CHOT_LOI)}</Chu>
        {THANG.slice(0, k.thang).map((d, i) => <g key={i}><Duong ds={d} x={x} y={y} c="ghost" /><circle class="dot up" cx={x(d.at(-1)[0])} cy={y(CHOT_LOI)} r="5" /></g>)}
        {k.nhip > 0 && <Duong ds={LO} x={x} y={y} den={k.nhip} c="down" dau="down" />}
        {k.thang > 0 && <><Chu x={0} y={H - 32}>{NHAN.thang(k.thang)}</Chu><Chu c="to up" x={0} y={H - 8}>{signed(DUOC * k.thang, 2)}</Chu></>}
        {xong && <><Chu x={W} y={H - 32} g="end">{NHAN.thua(1)}</Chu><Chu c="to down" x={W} y={H - 8} g="end">{signed(LO.at(-1)[1] - PHI, 2)}</Chu></>}
      </>
    );
  }
  const B = k.i === 1 ? KHONG : CO, n = k.n, x = thang(0, KHONG.n, l, W), y = thang(-36, 3, H - 62, 48), w = Math.max(1.4, (x(1) - x(0)) * 0.72), kq = B.kq.slice(0, n), t1 = kq.filter((v) => v > 0).length;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{k.i === 1 ? NHAN.khong : NHAN.co(CAT4)}</Chu>
      <Chu c={`to ${B.von[n] < 100 ? 'down' : B.von[n] > 100 ? 'up' : ''}`} x={W} y={20} g="end">{NHAN.trieu(num(B.von[n], 1))}</Chu>
      <Luoi y={y} vach={[0, -10, -20, -30]} l={l} W={W} fmt={(v) => signed(v)} />
      {k.i === 2 && k.xoa < 1 && KHONG.kq.map((v, i) => <Cot key={i} x={x(i + 0.5)} w={w} y={y} b={v} c={v > 0 ? 'up' : 'down'} o={1 - k.xoa} />)}
      {k.i === 2 && k.xoa === 1 && KHONG.kq.map((v, i) => v < 0 && <Cot key={i} x={x(i + 0.5)} w={w} y={y} b={v} c="o" />)}
      {kq.map((v, i) => <Cot key={`n${i}`} x={x(i + 0.5)} w={w} y={y} b={v} c={v > 0 ? 'up' : 'down'} />)}
      {n > 0 && <><Chu x={0} y={H - 32}>{NHAN.thang(t1)}</Chu><Chu c="to up" x={0} y={H - 8}>{signed(kq.reduce((a, v) => a + Math.max(0, v), 0), 1)}</Chu><Chu x={W} y={H - 32} g="end">{NHAN.thua(n - t1)}</Chu><Chu c="to down" x={W} y={H - 8} g="end">{signed(kq.reduce((a, v) => a + Math.min(0, v), 0), 1)}</Chu></>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
