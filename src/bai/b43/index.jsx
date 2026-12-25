import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct, signed } from '../../core/format.js';
import { donBay, HO_SO, hon, sharpeCua, TEN, tungXu, tyLe, xep } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b43.css';

const p = (x) => pct(x, 0), diem = (x) => `${signed(x * 100)} điểm`;
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const BUOC = [{ v: 1, ten: 'Benchmark' }, { v: 2, ten: 'Rủi ro' }, { v: 3, ten: 'May hay giỏi' }];
const THUOC = [{ v: 'index', ten: 'VN-Index, +34%' }, { v: 'rf', ten: 'Risk-free, +3%' }];

// Bảng chung nằm trên cùng, đầy dần theo từng bước.
function BangDuyet({ guess, cham, sd, xu }) {
  const chua = <span class="b43-chua">chưa xem</span>;
  return (
    <div class="board">
      <div class="board-head"><h3>Bảng duyệt vốn</h3><span>Ban đầu bạn chọn {guess}</span></div>
      <div class="table-scroll">
        <table class="quote b43-bang">
          <thead><tr><th scope="col">Hồ sơ</th><th scope="col">Return</th><th scope="col">So với benchmark</th><th scope="col">Sharpe</th><th scope="col">Tung xu</th></tr></thead>
          <tbody>
            {TEN.map((k) => (
              <tr key={k} class={k === guess ? 'b43-chon' : ''}>
                <th scope="row">{k}</th>
                <td>{p(HO_SO[k].lai)}</td>
                <td class={cham ? mau(hon(k)) : ''}>{cham ? diem(hon(k)) : chua}</td>
                <td>{sd ? num(sharpeCua(k), 2) : chua}</td>
                <td>{xu ? `${num(tungXu(k))}` : chua}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p class="hint">{xu ? 'Cột cuối cho biết: trong 1.000 người vào lệnh bằng cách tung đồng xu, có bao nhiêu người thắng được nhiều lệnh bằng hoặc hơn hồ sơ đó.' : 'Mức lãi 20% của A và B, mức 34% của VN-Index và 3% của risk-free rate lấy từ ví dụ trong sách. Các số còn lại là giả định.'}</p>
    </div>
  );
}

const VI_SAO = {
  index: (k) => `${k} giữ cổ phiếu nên khi cả thị trường lên thì nó cũng lên theo.`,
  rf: (k) => `${k} giao dịch cả hai chiều và không giữ vị thế qua đêm, nên thị trường tăng cả năm cũng không giúp gì cho nó.`,
};
function Buoc1({ thuoc, cham, keep }) {
  const du = TEN.every((k) => thuoc[k]);
  return (
    <>
      <p class="lead-in">Không cần thuật toán nào, bạn vẫn có thể kiếm được một mức lãi nhất định: mua cả rổ <Term k="vnindex">VN-Index</Term> rồi để yên, hoặc gửi tiền ở chỗ an toàn để hưởng <Term k="laiphiruiro">risk-free rate</Term>. Mức lãi đem ra so như vậy gọi là <Term k="doichuan">benchmark</Term>. <b>Bạn hãy đọc cách kiếm tiền của từng hồ sơ rồi chọn benchmark phù hợp.</b></p>
      <div class="b43-the">
        {TEN.map((k) => {
          const h = HO_SO[k], dung = thuoc[k] === h.thuoc, lech = hon(k, thuoc[k]);
          return (
            <div key={k} class="b43-mot">
              <p><b>Hồ sơ {k}, lãi {p(h.lai)}.</b> {h.lam}</p>
              <Segments label={`Benchmark cho hồ sơ ${k}`} value={thuoc[k]} options={THUOC} disabled={cham} onChange={(v) => keep({ thuoc: { ...thuoc, [k]: v } })} />
              {cham && <p class="hint">{dung ? '✓ ' : `✕ So với benchmark bạn chọn thì ${k} ${lech > 0 ? 'hơn' : 'kém'} ${num(Math.abs(lech) * 100)} điểm. Nhưng `}{VI_SAO[h.thuoc](k)} {dung ? 'So với benchmark này: ' : 'So với benchmark phù hợp: '}<b class={mau(hon(k))}>{diem(hon(k))}</b></p>}
            </div>
          );
        })}
      </div>
      {!cham ? <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={() => keep({ cham: true })}>So với benchmark đã chọn</button>{!du && <span class="hint">Còn {TEN.filter((k) => !thuoc[k]).length} hồ sơ chưa có benchmark.</span>}</div>
        : (
          <div class="verdict">
            <p><b>A và B cùng lãi 20%, nhưng A thua benchmark còn B thì hơn.</b> Giao 1 tỷ cho A thì cuối năm lãi 200 triệu, trong khi chỉ cần mua cả rổ VN-Index rồi để yên cũng đã lãi 340 triệu. Giao cho B thì cũng lãi 200 triệu, còn đem gửi ở chỗ an toàn chỉ được 30 triệu.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>Sang câu 2 về rủi ro</button></div>
          </div>
        )}
    </>
  );
}

// Mỗi hồ sơ là một chấm: ngang là độ dao động, dọc là lãi. Tia đi từ mức 3% là các hồ sơ có cùng Sharpe.
function BanDo({ L }) {
  const [ref, w] = useWidth();
  const W = Math.max(w, 260), H = 290, m = { l: 44, r: 14, t: 12, b: 42 };
  const x = (v) => m.l + (v / 0.6) * (W - m.l - m.r), y = (v) => m.t + (1 - v / 0.7) * (H - m.t - m.b);
  const b = donBay('B', L);
  const tia = [[1, 0.6], [2, 0.335], [3, 0.67 / 3]];
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={H} role="img" aria-label={`Return theo độ dao động. ${TEN.map((k) => `${k}: return ${p(HO_SO[k].lai)}, độ dao động ${p(HO_SO[k].sd)}`).join('. ')}. B với leverage ${num(L, 2)} lần: return ${p(b.lai)}, độ dao động ${p(b.sd)}.`}>
          {[0, 0.2, 0.4, 0.6].map((t) => <g key={t}><line class="grid" x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} /><text class="tick" x={m.l - 7} y={y(t) + 4} text-anchor="end">{p(t)}</text><text class="tick" x={x(t)} y={H - m.b + 18} text-anchor={t ? (t === 0.6 ? 'end' : 'middle') : 'start'}>{p(t)}</text></g>)}
          <text class="axis" x={W - m.r} y={H - 5} text-anchor="end">Độ dao động mỗi năm</text>
          {tia.map(([s, e]) => <g key={s}><line class="b43-tia" x1={x(0)} y1={y(0.03)} x2={x(e)} y2={y(0.03 + s * e)} /><text class="mark-label b43-mo" x={s === 1 ? x(0.42) : x(e) + (s === 3 ? -10 : 0)} y={s === 1 ? y(0.45) + 24 : y(0.03 + s * e) + 14} text-anchor={s === 3 ? 'end' : 'start'}>Sharpe {s}</text></g>)}
          <line class="line dash" x1={x(HO_SO.B.sd)} y1={y(HO_SO.B.lai)} x2={x(b.sd)} y2={y(b.lai)} />
          {TEN.map((k) => <g key={k}><circle class="dot white" cx={x(HO_SO[k].sd)} cy={y(HO_SO[k].lai)} r="5.5" /><text class="mark-label b43-ten" x={x(HO_SO[k].sd) + (k === 'C' ? -11 : k === 'B' ? 15 : 10)} y={y(HO_SO[k].lai) + (k === 'C' ? -8 : 17)} text-anchor={k === 'C' ? 'end' : 'start'}>{k}</text></g>)}
          <circle class="b43-tay" cx={x(b.sd)} cy={y(b.lai)} r="11" />
        </svg>
      )}
    </div>
  );
}

function Buoc2({ d, c, keep }) {
  const [L, setL] = useState(c ? 3.35 : d ? 2 : 1);
  const b = donBay('B', L), s = tyLe(b.lai, b.sd);
  // Thả tay gần đích thì kéo hẳn vào đích, vì trên điện thoại mỗi nấc chỉ rộng vài điểm ảnh.
  const tha = (v) => {
    if (!d && Math.abs(v - 2) < 0.11) { setL(2); keep({ d: true }); }
    if (d && !c && Math.abs(v - 3.35) < 0.11) { setL(3.35); keep({ c: true }); }
  };
  return (
    <>
      <p class="lead-in">{!d ? <>D lãi 37%, gần gấp đôi B. Vậy D có giỏi hơn B không? Bạn thử cho B dùng <Term k="donbay">leverage</Term>, tức là vay thêm tiền để vào lệnh lớn hơn. <b>Kéo leverage tới khi vòng tròn chạm vào chấm D.</b></>
        : !c ? <><b>Vòng tròn nằm đúng vào D: hồ sơ D chính là B chạy với leverage 2 lần.</b> D không giỏi hơn B, nó chỉ vay thêm một đồng cho mỗi đồng vốn. Giờ <b>bạn kéo tiếp tới khi B lãi 60% như hồ sơ C.</b></>
          : <><b>Với leverage 3,35 lần, B cũng lãi 60% như C, nhưng độ dao động chỉ 27%, còn của C là 55%.</b> Muốn lãi 60% thì đi theo B chỉ phải chịu một nửa rủi ro so với C. Bạn cũng thấy là trong suốt lúc kéo, Sharpe của B không đổi.</>}</p>
      <div class="controls"><Slider label="Leverage của B" min={1} max={3.5} step={0.05} value={L} onInput={setL} onChange={tha} fmt={(v) => `${num(v, 2)} lần`} /></div>
      <div class="stats b43-ba">
        <Stat label="B lãi" value={pct(b.lai, 0)} />
        <Stat label={<Term k="dolechchuan">Độ dao động</Term>} value={pct(b.sd, 0)} />
        <Stat label={<Term k="sharpe">Sharpe</Term>} value={num(s, 2)} note={`(${num(b.lai * 100)} − 3) ÷ ${num(b.sd * 100)}`} />
      </div>
      <figure class="solo">
        <figcaption>Trục đứng là return mỗi năm, trục ngang là độ dao động. Các điểm nằm trên cùng một tia chấm có cùng Sharpe, và tia càng dốc thì Sharpe càng cao.</figcaption>
        <BanDo L={L} />
      </figure>
      <p class="hint">Phép tính này giả định bạn vay được ở đúng mức 3%. Lãi vay ngoài đời cao hơn, nên vay càng nhiều thì Sharpe càng giảm.</p>
      {c && <div class="verdict">
        <p>Sách xếp Sharpe dưới 1 là không tốt, từ 1 tới 1,99 là khá tốt, từ 2 tới 2,99 là tốt, còn từ 3 trở lên là rất tốt (<Page n="167" />). A đạt {num(sharpeCua('A'), 2)} nên bị xếp là {xep(sharpeCua('A'))}, còn C đạt {num(sharpeCua('C'), 2)}, thuộc nhóm {xep(sharpeCua('C'))}. Như vậy C đã qua được cả hai câu hỏi đầu.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 3 })}>Sang câu 3 về số lệnh</button></div>
      </div>}
    </>
  );
}

const CHOT = {
  A: 'A thua VN-Index 14 điểm và Sharpe chưa tới 1. Nếu muốn hưởng mức tăng của thị trường thì cứ mua thẳng rổ VN-Index: năm đó 1 tỷ lãi 340 triệu chứ không phải 200 triệu.',
  B: 'B hơn benchmark 17 điểm, độ dao động thấp, và trong 1.000 người tung đồng xu chỉ có 9 người làm được như vậy. Mức lãi 20% trông khiêm tốn, nhưng nếu muốn lãi nhiều hơn thì bạn có thể tăng leverage mà không cần đổi hồ sơ.',
  C: 'C có thể giỏi thật, nhưng chỉ với 6 lệnh thì chưa chứng minh được điều đó. Bạn nên xin xem thêm lịch sử giao dịch, hoặc chỉ giao một khoản nhỏ mà bạn chấp nhận mất.',
  D: 'D giỏi đúng bằng B, chỉ khác là dùng leverage gấp đôi. Nếu giao vốn cho B rồi tự đặt leverage 2 lần, bạn cũng có kết quả y như D mà vẫn giữ quyền quyết định. Còn leverage mấy lần là vừa thì bài 45 sẽ nói.',
};
function Buoc3({ guess, xu, chot, keep, unlock, read }) {
  const [doan, setDoan] = useState(xu), ket = useRef(null), pXu = useTien(xu, 900);
  return (
    <>
      <p class="lead-in">Hồ sơ C chỉ có 6 lệnh và thắng 4. Giả sử có 1.000 người chẳng biết gì về thị trường cũng vào 6 lệnh, lệnh nào cũng tung đồng xu để quyết định. <b>Bao nhiêu người sẽ thắng từ 4 lệnh trở lên?</b></p>
      <Segments label="Bạn đoán" value={xu ?? doan} disabled={xu !== undefined} onChange={setDoan} options={[{ v: 10, ten: 'Khoảng 10' }, { v: 100, ten: 'Khoảng 100' }, { v: 340, ten: 'Khoảng 340' }]} />
      {xu === undefined ? <div class="actions"><button type="button" class="btn led solid" disabled={doan === undefined} onClick={() => keep({ xu: doan })}>Cho 1.000 người tung xu</button></div> : (
        <>
          <p><b>{num(tungXu('C'))} người.</b> {xu === 340 ? 'Bạn đoán đúng.' : `Bạn đoán khoảng ${num(xu)}.`} Thắng 4 trên 6 lệnh tức là win rate 67%, nghe rất giỏi, nhưng cứ ba người tung xu thì có một người làm được như vậy.</p>
          <figure class="solo">
            <figcaption>Trong 1.000 người tung xu, số người thắng được bằng hoặc hơn từng hồ sơ</figcaption>
            <Bars label="Số người tung xu thắng bằng hoặc hơn từng hồ sơ" max={350} tien={pXu} fmt={(v) => num(v)} rows={TEN.map((k) => ({ id: k, ten: `Hồ sơ ${k}`, note: `${HO_SO[k].thang}/${HO_SO[k].lenh} lệnh`, v: tungXu(k) }))} />
          </figure>
          <div class="verdict">
            <p>Bạn đã xem xong cả ba câu hỏi. <b>Vậy bạn giao 1 tỷ đồng cho hồ sơ nào?</b></p>
            <Segments label="Hồ sơ nhận vốn" value={chot} options={TEN} onChange={(k) => { keep({ chot: k }); unlock(); setTimeout(() => ket.current?.focus({ preventScroll: true }), 0); }} />
            {chot && <div class="b43-ket" ref={ket} tabIndex={-1}>
              <p><b>{chot === guess ? `Bạn vẫn chọn hồ sơ ${chot}.` : `Lúc chỉ thấy mức lãi bạn chọn ${guess}, giờ bạn chuyển sang ${chot}.`}</b> {CHOT[chot]}</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
            </div>}
          </div>
        </>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo);
  const dau = useRef(null);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <>
      <BangDuyet guess={guess} cham={!!play.cham} sd={!!play.c} xu={play.xu !== undefined} />
      <section class="board b43-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>Câu hỏi {o}: {['so với cái gì?', 'chịu bao nhiêu rủi ro?', 'may hay giỏi?'][o - 1]}</h3><span>{3 - mo > 0 ? `Còn ${3 - mo} câu nữa` : 'Câu cuối'}</span></div>
        {mo > 1 && <Segments label="Xem lại" value={o} options={BUOC.slice(0, mo)} onChange={setXem} />}
        {o === 1 && <Buoc1 thuoc={play.thuoc ?? {}} cham={!!play.cham} keep={ghi} />}
        {o === 2 && <Buoc2 d={!!play.d} c={!!play.c} keep={ghi} />}
        {o === 3 && <Buoc3 guess={guess} xu={play.xu} chot={play.chot} keep={ghi} unlock={unlock} read={read} />}
      </section>
    </>
  );
}

const MO_DAU = {
  A: 'Bạn chọn A, hồ sơ còn thua cả việc mua VN-Index rồi để yên.',
  B: 'Bạn chọn B. B lãi ít nhưng qua được cả ba câu hỏi. D cũng vậy, vì D chính là B với leverage gấp đôi.',
  C: 'Bạn chọn C, hồ sơ lãi cao nhất nhưng cũng là hồ sơ dễ nhờ may nhất.',
  D: 'Bạn chọn D, mà D thật ra chính là B chạy với leverage gấp đôi.',
};
export default function Bai43() {
  return (
    <LessonShell id={43}
      intro={
        <div class="prose">
          <p>Bạn là người duyệt vốn của một quỹ. Quỹ còn 1 tỷ đồng để giao cho một thuật toán chạy trong năm tới. Có bốn hồ sơ xin vốn, và bìa mỗi hồ sơ chỉ ghi một con số: <Term k="tysuat">return</Term> của năm 2021.</p>
          <p>Mọi thứ khác nằm bên trong, và bạn chưa mở hồ sơ nào ra xem.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Mới nhìn bìa, bạn nghiêng về hồ sơ nào?',
        options: TEN.map((k) => ({ id: k, text: `Hồ sơ ${k}, lãi ${p(HO_SO[k].lai)}` })),
        say: (g) => `hồ sơ ${g}, lãi ${p(HO_SO[g].lai)}`,
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Chỉ nhìn return thì chưa đủ, phải hỏi thêm ba câu (<Page n="166" />).</p>
          <p><b>So với cái gì?</b> Thuật toán giao dịch cổ phiếu thì so với VN-Index, còn loại <Term k="trunglap">market-neutral</Term> không ăn theo thị trường nên so với risk-free rate. Cùng lãi 20% năm 2021, một bên thua benchmark 14 điểm, một bên hơn 17 điểm (<Page n="166–167" />).</p>
          <p><b>Chịu bao nhiêu rủi ro?</b> Sharpe = (return − risk-free rate) ÷ độ lệch chuẩn (<Page n="167" />). Dùng leverage thì cả tử số lẫn mẫu số cùng tăng nên Sharpe không đổi. Vì vậy khi tối ưu, hãy nhắm tới Sharpe cao hơn, đừng chỉ nhắm tới lãi (<Page n="168" />). Các ngưỡng 1, 2, 3 dùng cho Sharpe theo năm.</p>
          <p><b>May hay giỏi?</b> Lãi lớn từ vài lệnh có thể chỉ là nhờ may (<Page n="168" />). Sharpe không báo được điều này, vì C vẫn trên 1. Bạn phải xem cả số lệnh.</p>
          <p>Còn hai câu nữa dành cho hai bài sau: lúc tệ nhất mất bao nhiêu, và leverage mấy lần là vừa (<Page n="168–169" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="doiChuan" />
          <p>Mức risk-free rate 3% trong sách nay đã cũ. Vẫn là hồ sơ B, nếu lấy 4,33% thì Sharpe giảm từ {num(sharpeCua('B'), 2)} xuống {num(sharpeCua('B', 0.0433), 2)}, còn lấy 6,8% thì chỉ còn {num(sharpeCua('B', 0.068), 2)}. Tức là B rơi từ nhóm tốt xuống nhóm khá tốt mà không có lệnh nào thay đổi.</p>
          <HienNay k="lai-suat-phi-rui-ro" />
          <HienNay k="lai-suat-tien-gui-12-thang" />
        </>
      }
    />
  );
}
