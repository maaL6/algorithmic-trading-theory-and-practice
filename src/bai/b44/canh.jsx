import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct } from '../../core/format.js';
import { BA_DUONG, GIA, HINH18 } from './mo-phong.js';
import { DAY, DINH, DINH_TOI, DUOI, GIAY, GO, khung, MDD_LUC, SUT_GIA } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 330, diem = (d) => d.map((v, i) => [i, v]);
// Trục bắt đầu từ 0, nên phần đỏ chiếm đúng 21,74% chiều cao của cột đỉnh.
function BonMoc({ k, W }) {
  const x = thang(0, 3, 26, W - 30), y = thang(0, 125, H - 30, 44), { dinh, day } = BA_DUONG.gia, w = 44, xd = x(day);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.gia}</Chu>
      <Chu c="to down" x={W} y={20} g="end" o={k.roi}>{`−${pct(SUT_GIA, 2)}`}</Chu>
      <line class="grid" x1={0} x2={W} y1={y(0)} y2={y(0)} />
      {k.cot > 0 && <g style={{ opacity: k.cot }}><rect class="xam" x={xd - w / 2} width={w} y={y(DAY)} height={y(0) - y(DAY)} /><line class="net" stroke-dasharray="4 5" x1={x(dinh)} x2={xd + w / 2} y1={y(DINH)} y2={y(DINH)} /></g>}
      {k.roi > 0 && <rect class="down" x={xd - w / 2} width={w} y={y(DINH)} height={(y(DAY) - y(DINH)) * k.roi} />}
      <Duong ds={diem(GIA)} x={x} y={y} den={k.den} dau />
      {GIA.map((v, i) => k.den >= i && <g key={i}><circle class="dot" cx={x(i)} cy={y(v)} r="5.5" /><Chu c="dam" x={i === day ? xd - w / 2 - 8 : x(i)} y={i === day ? y(v) + 20 : y(v) - 12} g={i === day ? 'end' : 'middle'}>{num(v)}</Chu></g>)}
      <Chu x={xd} y={H - 10} g="middle" o={k.roi}>{NHAN.phep(num(DINH - DAY), num(DINH))}</Chu>
    </>
  );
}
function TamThang({ k, W }) {
  const l = 46, x = thang(0, HINH18.length - 1, l + 12, W - 16), y = thang(1100, 1650, 186, 44), z = thang(0, 0.2, 226, 290), toi = Math.floor(k.den + 1e-9);
  let sau = 0; // drawdown sâu nhất đã gặp tính tới lúc này
  for (let i = 1; i <= toi; i++) if (DUOI[i] > DUOI[sau]) sau = i;
  // Mức đỉnh đứng yên khi vốn giảm và đi cùng vốn khi vốn vượt đỉnh cũ, nên phải thêm điểm ở chỗ vượt.
  const mucDinh = HINH18.flatMap((v, i) => (i && v > DINH_TOI[i - 1] ? [[i - 1 + (DINH_TOI[i - 1] - HINH18[i - 1]) / (v - HINH18[i - 1]), DINH_TOI[i - 1]], [i, v]] : [[i, DINH_TOI[i]]]));
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.von}</Chu>
      {[1200, 1400, 1600].map((v) => <g key={v}><line class="grid" x1={l} x2={W} y1={y(v)} y2={y(v)} /><Chu x={l - 8} y={y(v) + 5} g="end">{num(v)}</Chu></g>)}
      {HINH18.map((v, i) => i <= toi && DUOI[i] > 0 && <rect key={i} class="xam" x={x(i) - 1.5} width={3} y={y(DINH_TOI[i])} height={y(v) - y(DINH_TOI[i])} />)}
      <Duong ds={mucDinh} x={x} y={y} den={k.den} c="dash" />
      <Duong ds={diem(HINH18)} x={x} y={y} den={k.den} dau />
      <Chu c="dam" x={0} y={216}>{NHAN.duoi}</Chu>
      <line class="grid" x1={l} x2={W} y1={z(0)} y2={z(0)} />
      {HINH18.map((_, i) => i <= toi && DUOI[i] > 0 && <g key={i}><rect class={i === sau ? 'down' : 'xam2'} x={x(i) - 13} width={26} y={z(0)} height={z(DUOI[i]) - z(0)} /><Chu c={i === sau ? 'dam down' : ''} x={x(i)} y={z(DUOI[i]) + 17} g="middle">{pct(DUOI[i], i === MDD_LUC ? 2 : 1)}</Chu></g>)}
      {HINH18.map((_, i) => <Chu key={i} c="nho" x={x(i)} y={H - 5} g="middle">{num(i + 1)}</Chu>)}
      <Chu c="nho" x={0} y={H - 5}>{NHAN.thang}</Chu>
    </>
  );
}
// Mỗi cột cao bằng đỉnh cũ. Phần đỏ mất đi, rồi phần còn lại phải chồng thêm bao nhiêu khối bằng chính nó mới đầy lại.
function GoLai({ k, W }) {
  const cao = 188, day = 254, b = W / 3, w = Math.min(76, b - 24);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.go}</Chu>
      {GO.map((g, j) => {
        const x = b * (j + 0.5), hc = cao * g.con, p = k.go[j], du = g.lai * p, khoi = Math.ceil(g.lai - 1e-9);
        return (
          <g key={j}>
            <line class="ref" x1={x - w / 2 - 8} x2={x + w / 2 + 8} y1={day - cao} y2={day - cao} />
            <rect class="trang" x={x - w / 2} width={w} y={day - hc} height={hc} />
            <rect class="down" x={x - w / 2} width={w} y={day - cao} height={cao * g.mat * (1 - k.mat)} />
            {Array.from({ length: khoi }, (_, n) => { const d = Math.min(1, Math.max(0, du - n)); return d > 0 && <rect key={n} class="up" x={x - w / 2} width={w} y={day - hc * (n + 1 + d) + 0.5} height={Math.max(0.5, hc * d - 2)} />; })}
            <Chu x={x} y={day + 24} g="middle">{NHAN.mat(pct(g.mat, Number.isInteger(Math.round(g.mat * 1e6) / 1e4) ? 0 : 2))}</Chu>
            <Chu c="dam up" x={x} y={day + 50} g="middle" o={p}>{NHAN.lai(pct(g.lai, j ? 0 : 2))}</Chu>
          </g>
        );
      })}
    </>
  );
}
const ve = (t, W) => { const k = khung(t), P = [BonMoc, TamThang, GoLai][k.i]; return <P k={k} W={W} />; };
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
