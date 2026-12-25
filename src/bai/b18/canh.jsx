import { Chu, Cot, taoCanh, thang as doi } from '../../ui/canh-ve.jsx';
import { num, signed } from '../../core/format.js';
import { BOT, DAU } from './mo-phong.js';
import { CAN, DAI, DUOC, GIAY, khung, LENH, MAT, thang, TRAM } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 320;
function Gia({ k, W }) {
  const l = 42, x = doi(0, Math.sqrt(DAI), l, W - 12), y = doi(BOT.loi, -BOT.lo, 66, H - 14);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.gia(DAU)}</Chu>
      <Chu c="to up" x={0} y={46}>{NHAN.thang(k.thang)}</Chu><Chu c={`to ${k.thua ? 'down' : ''}`} x={W} y={46} g="end">{NHAN.thua(k.thua)}</Chu>
      <rect class="up" x={l} width={W - l} y={y(BOT.loi) - 1.5} height="3" /><rect class="down" x={l} width={W - l} y={y(-BOT.lo) - 1.5} height="3" />
      <Chu x={l - 8} y={y(BOT.loi) + 3} g="end">{signed(BOT.loi)}</Chu><Chu x={l - 8} y={y(-BOT.lo) + 5} g="end">{signed(-BOT.lo)}</Chu>
      <Chu x={W} y={y(BOT.loi) + 20} g="end">{NHAN.tp}</Chu><Chu x={l + 6} y={y(-BOT.lo) - 9}>{NHAN.sl}</Chu>
      {LENH.map((ds, j) => {
        const n = Math.min(ds.length - 1, Math.floor(k.di[j] ** 2 + 1e-6)), d = ds.slice(0, n + 1).map((v, i) => `${i ? 'L' : 'M'}${x(Math.sqrt(i)).toFixed(1)} ${y(v).toFixed(1)}`).join('');
        return n > 0 && <g key={j}><path class={thang(ds) ? 'net mo' : 'net'} style={thang(ds) ? { strokeWidth: 1.5 } : undefined} d={d} />{k.xong[j] && <circle class={`dot ${thang(ds) ? 'up' : 'down'}`} cx={x(Math.sqrt(n))} cy={y(ds[n])} r={thang(ds) ? 5 : 8} />}</g>;
      })}
    </>
  );
}
function Leo({ k, W }) {
  const n = CAN + 1, b = W / (n + 1), y = doi(0, CAN * DUOC, H - 44, 62), leo = Math.floor(k.leo + 1e-9), dinh = CAN * DUOC, xc = b * (CAN + 1);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.congDon}</Chu>
      <line class="ref" x1={0} x2={W} y1={y(0)} y2={y(0)} />
      {Array.from({ length: leo }, (_, i) => <Cot key={i} c="up" x={b * (i + 0.5)} w={Math.max(2, b - 1.5)} y={y} a={i * DUOC} b={(i + 1) * DUOC} />)}
      {k.roi > 0 && <Cot c="down" x={xc} w={b * 2 - 2} y={y} a={dinh} b={dinh - MAT * k.roi} />}
      {leo > 0 && <Chu c="to up" x={0} y={y(dinh) + 8}>{signed(leo * DUOC, 1)}</Chu>}
      {leo > 0 && <Chu x={0} y={y(dinh) + 28}>{NHAN.lenhThang(leo)}</Chu>}
      {k.roi === 1 && <><Chu c="to down" x={W} y={H - 22 + 16} g="end">{signed(-MAT, 1)}</Chu><Chu x={W - 74} y={H - 7} g="end">{NHAN.motThua}</Chu></>}
    </>
  );
}
function Tram({ k, W }) {
  const y = doi(0, TRAM.mat, H - 30, 46), w = Math.min(150, W * 0.36), x1 = W * 0.27, x2 = W * 0.73, moi = TRAM.mat / TRAM.thua;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.tram}</Chu>
      <Cot c="up" x={x1} w={w} y={y} b={TRAM.duoc * k.duoc} />
      {k.duoc === 1 && <Chu c="toi" x={x1} y={y(TRAM.duoc / 2) + 5} g="middle">{signed(TRAM.duoc, 1)}</Chu>}
      <Chu x={x1} y={H - 8} g="middle">{NHAN.lenhThang(TRAM.thang)}</Chu>
      {Array.from({ length: TRAM.thua }, (_, i) => { const p = Math.min(1, Math.max(0, k.thuaTram - i)); return p > 0 && <g key={i}><rect class="down" x={x2 - w / 2} width={w} y={y(moi * (i + p)) + 1} height={Math.max(0, y(0) - y(moi * p) - 2)} />{p === 1 && <Chu c="toi" x={x2} y={y(moi * (i + 0.5)) + 5} g="middle">{signed(-MAT, 1)}</Chu>}</g>; })}
      <Chu x={x2} y={H - 8} g="middle">{NHAN.lenhThua(TRAM.thua)}</Chu>
      {k.thieu > 0 && <g style={{ opacity: k.thieu }}><rect class="vien" x={x1 - w / 2 + 1} width={w - 2} y={y(TRAM.mat) + 1} height={y(TRAM.duoc) - y(TRAM.mat) - 4} /><Chu c="to" x={x1} y={y((TRAM.mat + TRAM.duoc) / 2)} g="middle">{num(TRAM.phi)}</Chu><Chu x={x1} y={y((TRAM.mat + TRAM.duoc) / 2) + 20} g="middle">{NHAN.thieu}</Chu></g>}
    </>
  );
}
const ve = (t, W) => { const k = khung(t), C = [Gia, Leo, Tram][k.i]; return <C k={k} W={W} />; };
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
