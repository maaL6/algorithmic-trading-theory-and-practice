import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { signed } from '../../core/format.js';
import { lenh, NGUONG } from './mo-phong.js';
import { GIAY, khung, tenMa } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 336, TRUC = 236, CAO = 0.3, KHOANG = 400; // TRUC: chỗ đòn cân tựa. CAO: điểm ảnh cho mỗi tỷ
function ve(t, W) {
  const k = khung(t), giua = W / 2, tay = Math.min(150, W / 2 - 50), w = Math.min(120, tay + 4), lech = (k.tong / KHOANG) * 30, x = thang(-KHOANG, KHOANG, 4, W - 4);
  const kq = lenh(Math.round(k.tong)), chong = { trai: 0, phai: 0 };
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.tong}</Chu>
      <Chu c={`to ${k.tong > 0.5 ? 'up' : k.tong < -0.5 ? 'down' : ''}`} x={0} y={42}>{NHAN.ty(signed(k.tong))}</Chu>
      <path class="net" d={`M${giua - tay} ${TRUC - lech}L${giua + tay} ${TRUC + lech}M${giua} ${TRUC}L${giua - 14} ${TRUC + 32}H${giua + 14}Z`} />
      {[-1, 1].map((b) => <path key={b} class="net" d={`M${giua + b * tay} ${TRUC + b * lech}v-16M${giua + b * tay - w / 2} ${TRUC + b * lech - 16}h${w}`} />)}
      {k.ma.map((m) => {
        const b = m.rong > 0 ? 1 : -1, ben = b > 0 ? 'phai' : 'trai', cao = Math.abs(m.rong) * CAO, day = TRUC + b * lech - 17 - chong[ben], cx = giua + b * tay;
        chong[ben] += cao;
        const o = m.vao * (1 - m.bo), y = day - cao - 50 * (1 - m.vao) - 46 * m.bo, chu = `${tenMa[m.id]} ${signed(m.rong)}`;
        return o > 0 && (
          <g key={m.id} style={{ opacity: o }}>
            <rect class={b > 0 ? 'up' : 'down'} x={cx - w / 2} width={w} y={y} height={Math.max(2, cao - 1.5)} />
            {cao > 16 ? <Chu c="toi nho" x={cx} y={y + cao / 2 + 4} g="middle">{chu}</Chu> : <Chu c="nho" x={cx - b * (w / 2 + 5)} y={y + cao / 2 + 4} g={b > 0 ? 'end' : 'start'}>{chu}</Chu>}
          </g>);
      })}
      <line class="grid" x1={4} x2={W - 4} y1={H - 34} y2={H - 34} />
      {[-NGUONG, NGUONG].map((v) => <line key={v} class="ref" x1={x(v)} x2={x(v)} y1={H - 44} y2={H - 26} />)}
      {[['ban', -(KHOANG + NGUONG) / 2], ['ngoai', 0], ['mua', (KHOANG + NGUONG) / 2]].map(([id, v]) => <Chu key={id} c={kq === id ? 'dam' : ''} x={x(v)} y={H - 10} g="middle">{NHAN.lenh[id]}</Chu>)}
      <circle class="dot" cx={x(k.tong)} cy={H - 34} r="7" />
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
