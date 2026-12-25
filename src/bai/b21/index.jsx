import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { giua, useTron } from '../../core/nhip.js';
import { useBan } from '../../ban/ban.jsx';
import { money, num, pct, signed, signedPct } from '../../core/format.js';
import { BUOC, CAT, choi, DA_CHOT, DIEM_DONG, DINH, DUONG, GIUA, hoaVon, loThang, LUOI_BAN, MUC, NGUONG_CAT, PHI, SO_THANG, THANG_QUA, thu, tronThang } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b21.css';

const HET = DUONG.length - 1;
const mau = (x) => (x > 0.5 ? 'up' : x < -0.5 ? 'down' : 'tc');
const tien = (d) => { const t = money(Math.round(d) * DIEM_DONG); return d >= 0.5 ? `+${t}` : t; };
const gia = (bac) => num(GIUA + bac * BUOC);
const TEN = { giu: 'Giữ nguyên grid', them: 'Bán gấp đôi ở các bậc trên', cat: `Đặt stop-loss ${NGUONG_CAT} điểm`, tat: 'Đóng hết ngay từ đầu' };
const TEN_CAT = (c) => (c ? `${num(c)} điểm` : 'Không đặt');

// Bên trái là đường giá, bên phải mỗi cột đỏ là một hợp đồng đang short: từ giá đã bán lên tới giá bây giờ.
function BacThang({ b, t, khoa }) {
  const [ref, w] = useWidth();
  const W = Math.max(w, 280), H = 330, l = 50, tren = 26, day = H - 40, dinh = 12;
  const chia = l + (W - l) * (W < 520 ? 0.32 : 0.4), y = (g) => day - (g / dinh) * (day - tren);
  const x = (i) => l + 6 + (i / HET) * (chia - l - 22), cw = (W - chia) / MUC, xc = (k) => chia + (k - 1) * cw;
  const mo = new Map(b.lenh.map((o) => [o.k, o]));
  const s = useTron(t, khoa, 600), n = Math.floor(s), gn = n < HET ? giua(DUONG[n], DUONG[n + 1], s - n) : DUONG[HET]; // s, gn: nhịp và bậc giá đang hiện trong lúc hình trượt tới nhịp t
  const duong = [...DUONG.slice(0, n + 1).map((g, i) => [i, g]), [s, gn]].map(([i, g], v) => `${v ? 'L' : 'M'}${x(i).toFixed(1)} ${y(g).toFixed(1)}`).join('');
  const so = cw >= 18;
  return (
    <div ref={ref}>
      {w > 0 && (
        <svg class="b21-thang" width={W} height={H} role="img" aria-label={`Giá đang ở ${gia(b.g)}, bậc ${b.g}. ${b.hd ? `Đang short ${b.hd} hợp đồng. Tính từ bậc 1 lên, các hợp đồng này đang lỗ ${b.lenh.map((o) => num(o.lo)).join(', ')} điểm, cộng lại là ${num(-b.treo)} điểm.` : 'Không còn vị thế nào đang mở.'}`}>
          {Array.from({ length: dinh / 2 + 1 }, (_, i) => i * 2).map((k) => <g key={k}><line class="grid" x1={l} x2={W} y1={y(k)} y2={y(k)} /><text class="tick" x={l - 6} y={y(k) + 5} text-anchor="end">{gia(k)}</text></g>)}
          {Array.from({ length: MUC }, (_, i) => i + 1).map((k) => {
            const o = mo.get(k), dau = xc(k) + cw * 0.12, rong = cw * 0.76;
            return (
              <g key={k}>
                {o && gn > k && <rect x={dau} width={rong} y={y(gn)} height={y(k) - y(gn)} />}
                <line class={o ? 'b21-ban' : 'b21-cho'} stroke-dasharray={o ? undefined : '3 4'} x1={dau} x2={dau + rong} y1={y(k)} y2={y(k)} />
                {so && o && (cw >= 25 || k % 2 === 1) && <text class={cw < 25 ? 'b21-so nho' : 'b21-so'} x={dau + rong / 2} y={y(Math.max(gn, k)) - 7} text-anchor="middle">{num(o.lo)}</text>}
                <text class="tick" x={dau + rong / 2} y={day + 17} text-anchor="middle">{k}</text>
              </g>
            );
          })}
          <line class="ref" x1={x(s)} x2={W} y1={y(gn)} y2={y(gn)} />
          <path class="line" d={duong} />
          <circle class="dot tc" cx={x(s)} cy={y(gn)} r="6" />
          <text class="axis" x={l} y={H - 5}>Đường giá</text>
          <text class="axis" x={W} y={H - 5} text-anchor="end">Lệnh bán ở bậc</text>
        </svg>
      )}
    </div>
  );
}

function Grid({ guess, play, keep, unlock, unlocked, read }) {
  const { t = 0, dong, thu: daThu = [], chieu = 2, chot } = play ?? {};
  const xong = dong !== undefined || t === HET;
  return (
    <>
      <div class="lead">
        <h2>Canh grid trong lúc giá chạy</h2>
        <p>Grid đang short 2 hợp đồng, bán ở bậc 1 và bậc 2. Mỗi nhịp, giá lên hoặc xuống một bậc. Giá lên thì grid bán thêm, giá xuống thì grid mua lại để chốt lời.</p>
      </div>
      <TrongGrid guess={guess} t={t} dong={dong} xong={xong} keep={keep} />
      {xong && <DatStop daThu={daThu} chieu={chieu} chot={chot} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">{!xong ? 'Giá ở đây là mô phỏng.' : `Đường giá ở việc 1 được web dựng sẵn để đi lên một chiều. ${SO_THANG * 2} tháng ở việc 2 là mô phỏng theo giả định của web: tháng đi ngang thì giá luôn bị kéo về mức giữa, còn tháng có xu hướng thì giá đi khoảng 180 điểm về một phía.`} Phí là {num(PHI, 2)} điểm mỗi <Term k="vonggiaodich">round trip</Term>.</p>
    </>
  );
}

function TrongGrid({ guess, t, dong, xong, keep }) {
  const goc = useMemo(() => choi('giu'), []);
  const [xem, setXem] = useState(dong !== undefined ? DINH : t);
  const nhip = xong ? xem : t, b = goc.buoc[nhip];
  const cua = useMemo(() => (dong !== undefined ? choi('giu', dong) : goc), [dong]);
  const di = () => { keep({ t: t + 1 }); setXem(t + 1); };
  const dongHet = () => { keep({ dong: t }); setXem(DINH); };
  const luat = ['giu', 'them', 'cat', 'tat'].map((id) => ({ id, x: choi(id) }));
  const kq = cua.cuoi.tong, doan = luat.find((l) => l.id === guess).x;
  return (
    <div class="board">
      <div class="board-head"><h3>Việc 1: theo dõi từng nhịp</h3><span>Giá mô phỏng</span></div>
      <p class="b21-tin" aria-live="polite">{nhip === 0 ? <>Giá {gia(2)}. Tháng qua grid chốt lời được {THANG_QUA} round trip, tổng cộng {money(Math.round(DA_CHOT) * DIEM_DONG)}.</> : <>{dong !== undefined && nhip > dong ? `Bạn đã đóng ở nhịp ${dong}. Nếu không đóng thì tới nhịp ${nhip}` : `Nhịp ${nhip}`}, giá {gia(b.g)}: {b.viec}.</>} {!xong && b.hd > 2 && 'Bạn giữ tiếp hay đóng?'}</p>
      {!xong && <div class="actions">
        <button type="button" class="btn led solid" onClick={di}>Giữ grid, xem nhịp tiếp theo</button>
        <button type="button" class="btn led" onClick={dongHet}>Đóng hết và dừng grid</button>
      </div>}
      {xong && <div class="controls"><Slider label="Xem lại từng nhịp nếu cứ giữ grid" min={0} max={HET} value={xem} fmt={(v) => `nhịp ${v}`} onInput={setXem} /></div>}
      <figure class="solo">
        <figcaption>Mỗi cột đỏ là một hợp đồng đang short, kéo từ giá đã bán (vạch trắng) lên tới giá hiện tại (vạch vàng). Cột càng cao thì hợp đồng đó càng lỗ. Vạch chấm là lệnh còn chờ khớp.</figcaption>
        <BacThang b={b} t={nhip} khoa={`${t}/${dong}`} />
      </figure>
      <div class="stats">
        <Stat label="Đã chốt lời" value={tien(b.chot)} tone={mau(b.chot)} note={`${num(Math.round(b.chot / (BUOC - PHI)))} round trip`} />
        <Stat label={<Term k="lailochuachot">Unrealized P&L</Term>} value={tien(b.treo)} tone={mau(b.treo)} note={`${num(b.treo)} điểm`} />
        <Stat label="Cộng lại" value={tien(b.tong)} tone={mau(b.tong)} note="tính theo giá lúc này" />
        <Stat label="Đang short" value={`${b.hd} hợp đồng`} note={b.hd >= MUC ? 'đã hết bậc' : `còn ${MUC - b.hd} bậc đang chờ`} />
      </div>
      {xong && <div class="verdict">
        <p>{dong === undefined ? <><b>Bạn giữ tới cuối, kết quả là <span class={mau(kq)}>{tien(kq)}</span></b>, chưa trừ phí đóng các vị thế còn mở.</> : <><b>Bạn đóng ở nhịp {dong}, kết quả là <span class={mau(kq)}>{tien(kq)}</span>.</b> Nếu không đóng thì tới cuối đường giá là {tien(goc.cuoi.tong)}.</>} Khi giá lên tới bậc 10 (nhịp 14), mười hợp đồng lỗ lần lượt 90, 80, 70… cho tới 0 điểm, cộng lại là {num(loThang(10))} điểm. Còn ở bậc 5, tổng lỗ mới chỉ {num(loThang(5))} điểm. Giá đi xa gấp đôi mà lỗ gấp bốn lần rưỡi.</p>
        <div class="b21-cot"><Bars label="Kết quả của bốn cách trên cùng đường giá này" fmt={tien} rows={luat.map(({ id, x }) => ({ id, ten: TEN[id], v: x.cuoi.tong, tone: mau(x.cuoi.tong), note: id === guess ? 'bạn chọn' : '' }))} /></div>
        <p>Cách bạn chọn lúc đầu, <b>{TEN[guess].toLowerCase()}</b>, cho kết quả {tien(doan.cuoi.tong)} trên đường giá này. {guess === 'tat' ? 'Lần này đó là cách tốt nhất, nhưng bạn chưa thấy những tháng mà giá quay lại.' : guess === 'cat' ? 'Bạn trả lại gần hết khoản lãi tháng trước, nhưng tránh được phần lỗ phía sau.' : `Tháng qua bạn thắng liền ${THANG_QUA} round trip, vậy mà một đợt giá lên đã lấy lại gấp nhiều lần số đó.`} Chỉ một đường giá thì chưa kết luận được gì, nên bạn hãy thử trên nhiều tháng.</p>
      </div>}
    </div>
  );
}

function DatStop({ daThu, chieu, chot, keep, unlock, unlocked, read }) {
  const [c, setC] = useState(chot ?? daThu[daThu.length - 1] ?? 0);
  const da = daThu.includes(c), n = da && thu('ngang', c), m = da && thu('chieu', c), khoa = chot !== undefined;
  const ds = CAT.filter((v) => daThu.includes(v)), tot = CAT.reduce((a, b) => (tronThang(b, chieu) > tronThang(a, chieu) ? b : a));
  const thang = (v) => `${num(hoaVon(v) * 10, 1)} tháng`;
  return (
    <div class="board b21-viec">
      <div class="board-head"><h3>Việc 2: đặt stop-loss từ trước</h3><span>Giá mô phỏng</span></div>
      <p class="lead-in"><Term k="catlo">Stop-loss</Term> ở đây tính cho cả grid: khi <Term k="lailochuachot">unrealized P&L</Term> của cả grid lỗ tới mức này thì đóng hết và nghỉ tới tháng sau. Bạn thử vài mức trên {SO_THANG} tháng đi ngang và {SO_THANG} tháng có xu hướng, rồi chốt một mức.</p>
      <div class="controls"><Segments label="Mức stop-loss của cả grid" value={c} onChange={setC} disabled={khoa} options={CAT.map((v) => ({ v, ten: TEN_CAT(v) }))} /></div>
      {!khoa && <div class="actions">
        <button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ thu: [...daThu, c] })}>{da ? 'Đã thử mức này' : `Thử ${c ? `stop-loss ${TEN_CAT(c)}` : 'khi không đặt stop-loss'}`}</button>
        <button type="button" class={`btn led ${da && ds.length > 1 ? 'solid' : ''}`} disabled={!da || ds.length < 2} onClick={() => { keep({ chot: c }); unlock(); }}>Chốt: {c ? `stop-loss ${TEN_CAT(c)}` : 'không đặt stop-loss'}</button>
        {ds.length < 2 && <span class="hint">Bạn cần thử ít nhất hai mức trước khi chốt.</span>}
      </div>}
      {da && <div class="stats">
        <Stat label="Tháng đi ngang, trung bình" value={tien(n.tb)} tone={mau(n.tb)} note={c ? `${num(n.tat)}/${SO_THANG} tháng chạm stop-loss` : 'không có stop-loss'} />
        <Stat label="Tháng có xu hướng, trung bình" value={tien(m.tb)} tone={mau(m.tb)} note={c ? `${num(m.tat)}/${SO_THANG} tháng chạm stop-loss` : 'giữ tới hết tháng'} />
        <Stat label="Tháng tệ nhất" value={tien(Math.min(n.te, m.te))} tone="down" note={`trong ${SO_THANG * 2} tháng thử`} />
        <Stat label="Grid hết lãi khi có" value={thang(c)} note="có xu hướng trên mỗi 10 tháng" />
      </div>}
      {ds.length > 0 && <NhatKy label="Các mức stop-loss đã thử" cot={['Stop-loss', 'Đi ngang (triệu)', 'Có xu hướng (triệu)', 'Hết lãi khi xu hướng chiếm']}
        dong={ds.map((v) => ({ id: v, o: [TEN_CAT(v), signed(thu('ngang', v).tb / 10, 1), signed(thu('chieu', v).tb / 10, 1), `${num(hoaVon(v) * 10, 1)} trên 10 tháng`] }))} />}
      {ds.length > 1 && <>
        <div class="controls"><Slider label="Trong 10 tháng, có mấy tháng có xu hướng?" min={0} max={10} value={chieu} fmt={(v) => `${v} tháng`} onInput={(v) => keep({ chieu: v })} /></div>
        <div class="b21-cot"><Bars label={`Trung bình mỗi tháng nếu ${chieu} trong 10 tháng có xu hướng`} fmt={tien} rows={ds.map((v) => ({ id: v, ten: TEN_CAT(v), v: tronThang(v, chieu), tone: mau(tronThang(v, chieu)), note: 'mỗi tháng' }))} /></div>
        <p class="hint">Ngoài đời không ai biết trước con số này, nên bạn hãy chọn mức stop-loss chịu được nhiều trường hợp.</p>
      </>}
      {unlocked && khoa && <div class="verdict">
        <p><b>Bạn chốt {chot ? `stop-loss ${TEN_CAT(chot)}` : 'không đặt stop-loss'}.</b> {chot === 0 ? `Với cách này, chỉ cần ${thang(0)} có xu hướng trên 10 tháng là grid hết lãi, và tháng tệ nhất mất ${tien(thu('chieu', 0).te).replace('−', '')}.` : chot === 30 ? `Mức này quá sát: ngay cả khi đi ngang, ${num(thu('ngang', 30).tat)} trên ${SO_THANG} tháng cũng chạm stop-loss, nên lãi gần như không còn.` : `Grid chịu được tới ${thang(chot)} có xu hướng trên 10 tháng, trong khi không đặt stop-loss thì chỉ chịu được ${thang(0)}.`} Stop-loss giống như mua bảo hiểm. Tháng đi ngang thì bạn mất phí, đổi lại tháng có xu hướng thì bạn không lỗ quá nặng. Nếu đặt quá sát, phí bảo hiểm sẽ ăn hết lãi.</p>
        <p class="hint">Nếu {chieu} trong 10 tháng có xu hướng thì mức tốt nhất trong bốn mức là {tot ? TEN_CAT(tot) : 'không đặt stop-loss'}. Ngoài đời còn khó hơn, vì lệnh stop-loss thường khớp ở giá xấu hơn mức đã đặt.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
      </div>}
    </div>
  );
}

const CUA_DESK = () => {
  const { desk } = useBan();
  return (
    <p>{desk.giaThuyet === 'luoi' ? 'Desk của bạn đang chạy đúng chiến lược grid.' : desk.giaThuyet ? 'Grid là một trong ba chiến lược của desk, còn bạn đang chạy chiến lược khác.' : 'Grid là một trong ba chiến lược bạn có thể chọn cho desk.'} Grid của desk gọn hơn: tối đa ba bậc, mỗi bậc một phần ba vốn, giữ qua đêm và không đặt stop-loss. Trên thị trường mô phỏng đi ngang, nó lãi khoảng {pct(LUOI_BAN.ngang)} một năm. Đem đúng grid đó sang thị trường có <Term k="xuhuong">xu hướng</Term> thì kết quả là {signedPct(LUOI_BAN.xuHuong)} (<Term k="trungvi">trung vị</Term> của {LUOI_BAN.soLan} lần thử). Vì vậy <a href="#/ban">hồ sơ desk</a> cần có một <Term k="nguongdung">ngưỡng dừng</Term> chốt từ trước.</p>
  );
};

const DOAN = { giu: 'giữ nguyên grid', them: 'bán gấp đôi ở các bậc trên', cat: `giữ grid và đặt stop-loss ${NGUONG_CAT} điểm`, tat: 'đóng hết ngay' };
const DOI = {
  giu: 'Giữ tới cuối đường giá này thì lỗ 52,6 triệu đồng, dù đã cộng lãi tháng trước.',
  them: 'Giữ tới cuối đường giá này thì lỗ 93,7 triệu đồng dù đã cộng lãi tháng trước, nặng nhất trong bốn cách.',
  cat: 'Trên đường giá này, bạn trả lại gần hết lãi tháng trước rồi dừng ở quanh mức hòa vốn.',
  tat: 'Lần này bạn giữ được 8,5 triệu đồng. Nhưng nếu cứ lên bậc 2 là đóng thì grid không kịp có lãi trong những tháng đi ngang.',
};
export default function Bai21() {
  const hang = [[2, 'Bán', 1], [1, 'Bán', 0], [0, '', null], [-1, 'Mua', 0], [-2, 'Mua', -1]];
  return (
    <LessonShell id={21}
      intro={
        <div class="prose">
          <p>Bạn đang chạy một <Term k="luoi">grid</Term> trên <Term k="hopdongtuonglai">hợp đồng</Term> VN30. <Term k="buocluoi">Grid step</Term> là {BUOC} <Term k="diem">điểm</Term>, mỗi phía có {MUC} bậc, mỗi bậc 1 hợp đồng. Đây là năm bậc ở giữa:</p>
          <div class="board small">
            <table class="quote b21-luoi">
              <thead><tr><th scope="col">Bậc</th><th scope="col">Giá</th><th scope="col">Lệnh chờ</th><th scope="col">Chốt lời ở</th></tr></thead>
              <tbody>{hang.map(([k, l, c]) => <tr key={k}><th scope="row">{num(k)}</th><td class={k ? '' : 'tc'}>{gia(k)}</td><td>{l || 'mức giữa'}</td><td>{c === null ? '' : gia(c)}</td></tr>)}</tbody>
            </table>
          </div>
          <p>Tháng qua giá đi ngang. Grid chốt lời được {THANG_QUA} <Term k="vonggiaodich">round trip</Term>, không thua lần nào, tổng cộng {money(Math.round(DA_CHOT) * DIEM_DONG)}. Sáng nay giá lên tới bậc 2 nên grid đang <Term k="vitheban">short</Term> 2 hợp đồng.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Giá đang lên. Bạn xử lý grid thế nào?',
        options: [
          { id: 'giu', text: `Giữ nguyên, vì ${THANG_QUA} lần vừa rồi giá đều quay lại` },
          { id: 'cat', text: `Giữ, nhưng nếu cả grid đang lỗ tới ${NGUONG_CAT} điểm (10 triệu đồng) thì đóng hết` },
          { id: 'tat', text: 'Đóng hết ngay, giữ lại khoảng 8,5 triệu đồng tiền lãi' },
          { id: 'them', text: 'Bán gấp đôi ở các bậc trên để khi giá quay lại thì lãi nhiều hơn' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Grid {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>Bạn đã chọn {DOAN[g]}. {DOI[g]}</p>
          <p>Grid có lãi khi thị trường đi ngang mà biên độ lên xuống lớn (<Page n="63" />). Loại trong bài là grid trung lập: lúc đầu chưa có vị thế nào, giá lên thì gom dần short, giá xuống thì gom dần long (<Page n="64" />). Khi giá đi mãi một phía, vị thế cũ lỗ thêm mà vị thế mới vẫn mở, nên lỗ tăng rất nhanh.</p>
          <p>Sách có câu nói grid lãi trong bất kỳ thị trường nào (<Page n="63" />), trái với chính cảnh báo ở <Page n="64" /> (<a href="#/dinh-chinh">đính chính</a>).</p>
          <p>Trước khi chạy, bạn phải chốt ba tham số: khoảng giá, grid step (theo điểm hoặc theo phần trăm) và stop-loss (<Page n="64" />). Còn grid hướng lên hoặc hướng xuống thì có sẵn vài vị thế từ đầu, tức là bạn đã đoán hướng giá.</p>
          <p>Luật của grid đơn giản nên dễ tự động hóa. Ở Việt Nam phải kiểm soát rủi ro thật chặt, vì thị trường nhỏ dao động rất mạnh (<Page n="65" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<><CUA_DESK /><HienNay k="ban-khong" gon /></>}
    />
  );
}
