import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { DAU, GIAY, HANG, khung, THU_TU } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 350, TREN = 30, CAO = 24, PW = 20; // TREN: chỗ hàng đầu tiên. PW: bề ngang tờ lệnh
function ve(t, W) {
  const k = khung(t), R = Math.min(130, W * 0.36), B = Math.min(110, W * 0.2), S = B, xs = W - S, xb = (R + xs - B) / 2, dai = THU_TU.length * HANG + 8, cho = xb - PW - 5, xT = xs + (S - PW) / 2; // cho: chỗ tờ lệnh nằm lại khi không có ai duyệt
  const Ong = ({ a, b, y, o = 1 }) => <line class="net mo" x1={a} x2={b} y1={y} y2={y} style={{ opacity: o }} />;
  return (
    <>
      <Chu x={R / 2} y={18} g="middle">{NHAN.may}</Chu><Chu c={k.vang < 0.5 ? 'dam' : ''} x={xb + B / 2} y={18} g="middle">{k.vang < 0.5 ? NHAN.ban : NHAN.vang}</Chu><Chu x={xs + S / 2} y={18} g="middle">{NHAN.san}</Chu>
      {k.xep === 0 && <rect class="khung" x={xs + 1} y={TREN} width={S - 2} height={dai} />}
      {k.xep === 1 && DAU.map((d) => <Chu key={d.id} c="dam" x={0} y={TREN + d.y + 17}>{NHAN.nhom[d.id]}</Chu>)}
      {THU_TU.map((m, j) => {
        const r = k.may[j], y = TREN + r.y + giua(HANG / 2 + 4, 14, k.xep), x = r.phieu > 1 ? giua(cho, xT, r.phieu - 1) : giua(R + 4, cho, r.phieu);
        return (
          <g key={m.id}>
            {m.gui ? <Ong a={R} b={xT} y={y} /> : <><Ong a={R} b={xb} y={y} /><Ong a={xb + B} b={xT} y={y} o={1 - k.vang} /><line class="net" x1={xb} x2={xb} y1={y - 9} y2={y + 9} style={{ opacity: k.vang }} /></>}
            <rect class="o" x={0} y={y - CAO / 2} width={R} height={CAO} /><Chu c="dam" x={8} y={y + 5}>{m.ten}</Chu>
            {r.phieu > 0 && <rect class="trang" x={x} y={y - 7} width={PW} height={14} />}
          </g>
        );
      })}
      {/* Chỗ của bạn vẽ sau cùng: bạn còn ngồi đó thì che mất đoạn ống phía sau. */}
      {k.vang < 1 && <rect class="xam" x={xb} y={TREN} width={B} height={dai} style={{ opacity: 1 - k.vang }} />}
      {k.xep === 0 && k.vang > 0 && <rect class="vien" x={xb} y={TREN} width={B} height={dai} style={{ opacity: k.vang }} />}
      <Chu c="dam" x={W} y={H - 6} g="end">{NHAN.dem(k.toi, THU_TU.length)}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
