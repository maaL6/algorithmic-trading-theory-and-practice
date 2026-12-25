import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { HAN } from './mo-phong.js';
import { GIAY, khung, phaiLai, PHAN, SAU, TRUOC } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 326, TREN = 34, DAY = 84, HO = 44, CAO = 38, C = 16; // tấm đế từ TREN tới DAY; HO: khoảng cách lúc chưa cắm; C: chốt cao bao nhiêu
// Hình chốt, gốc ở giữa mép trên của khối. tron là hình đoán bừa.
const TRON = `M-12 0V-4A12 12 0 0 1 12 -4V0Z`;
const CHOT = { kho: `M-7 0L-14 ${-C}H14L7 0Z`, api: `M-14 0L0 ${-C}L14 0Z`, gia: `M-13 0V${-C}H-4V0ZM4 0V${-C}H13V0Z`, so: TRON };

function Lich({ r, den, x, y, ten, mo }) {
  return (
    <g>
      <Chu x={0} y={y - 7} c={mo ? '' : 'dam'}>{ten}</Chu>
      <Chu x={x(40)} y={y - 7} g="end" c={mo ? '' : 'dam'}>{NHAN.tuan(Math.round(den))}</Chu>
      <rect class="o" x={0} y={y} width={x(40)} height={14} />
      {r.khoi.map((k, i) => den > k.tu && <rect key={i} class={mo ? 'xam2' : k.loai === 'lai' ? 'vien' : 'trang'} x={x(k.tu) + (k.loai === 'lai' && !mo ? 1 : 0)} y={y + (k.loai === 'lai' && !mo ? 1 : 0)} width={Math.max(0, x(Math.min(den, k.den)) - x(k.tu) - 2)} height={k.loai === 'lai' && !mo ? 12 : 14} />)}
    </g>
  );
}
function ve(t, W) {
  const k = khung(t), o = W / PHAN.length, w = Math.min(o - 10, 96), x = thang(0, 40, 0, W), cuoi = k.i === 2;
  return (
    <>
      <Chu c="dam" x={0} y={20}>{cuoi ? NHAN.truoc : NHAN.sau}</Chu>
      <rect class="vien" x={1} y={TREN} width={W - 2} height={DAY - TREN} style={{ opacity: 1 - k.ro }} />
      <rect class="o" x={0} y={TREN} width={W} height={DAY - TREN} style={{ opacity: k.ro }} />
      <Chu c={k.ro === 1 ? 'dam' : ''} x={W / 2} y={TREN + 22} g="middle">{k.ro === 1 ? NHAN.tt : NHAN.chuaRo}</Chu>
      {PHAN.map((v, i) => {
        const p = k.phan[i], cx = o * (i + 0.5), mep = DAY + (p.hong || (p.tron && k.i === 0) ? HO - (HO - C) * p.len : HO * (1 - p.len));
        return (
          <g key={v}>
            <path class="toi" d={CHOT[v]} transform={`translate(${cx} ${DAY + 0.5})`} style={{ opacity: k.ro === 1 ? 1 : 0 }} />
            <g transform={`translate(${cx} ${mep})`}>
              <rect class="khung" x={-w / 2 + 1} y={1} width={w - 2} height={CAO - 2} style={{ opacity: p.day > 0 ? 1 : 0.4 }} />
              <rect class={p.hong ? 'xam' : 'trang'} x={-w / 2} y={CAO * (1 - p.day)} width={w} height={CAO * p.day} />
              {p.day === 1 && <path class={p.hong ? 'xam' : 'b04-chot'} d={p.tron ? TRON : CHOT[v]} transform="translate(0 0.5)" />}
              {p.hong && <Chu c="dam" x={0} y={CAO / 2 + 5} g="middle">✕</Chu>}
              <Chu c={p.day > 0 ? 'dam' : ''} x={0} y={CAO + 17} g="middle">{NHAN.phan[v]}</Chu>
              {k.i === 1 && phaiLai(v) && !p.hong && <Chu c="nho" x={0} y={CAO + 33} g="middle">{NHAN.lai}</Chu>}
            </g>
          </g>
        );
      })}
      <Lich r={SAU} den={cuoi ? SAU.tong : k.tuan} x={x} y={226} ten={NHAN.lichSau} mo={cuoi} />
      {cuoi && <Lich r={TRUOC} den={k.tuan} x={x} y={276} ten={NHAN.lichTruoc} />}
      <line class="ref" x1={x(HAN)} x2={x(HAN)} y1={222} y2={cuoi ? 296 : 246} />
      <Chu c="tc" x={x(HAN)} y={cuoi ? 313 : 263} g="middle">{NHAN.han(HAN)}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
