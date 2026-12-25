import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc } from '../../ban/ban.jsx';
import { TY_LE } from '../../sim/ban.js';
import { num, pct, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { BAN_SACH, choDu, deNghi, dinh, dung, GIEO, seedCua, sinh, TEN, TOI_DA, trieu } from './mo-phong.js';
import Canh from './canh.jsx';
import ND, { VAN_TOI_DA } from './noi-dung.js';
import './b35.css';

const s2 = (x) => num(x, 2);
const p2 = (x) => `${num(x, 2)}%`;
const chieu = (g) => (g > 0 ? 'Đúng thì mua, sai thì bán.' : 'Đúng thì bán, sai thì mua.');
const tien = (sh) => `${signed(trieu(sh), 1)} triệu`;
const diem = (b, k) => b.map((x, i) => [i + 1, x[k]]);
const X = { min: 0.6, max: TOI_DA + 0.2, ticks: [1, 2, 3, 4, 5, 6, 7, 8], fmt: (v) => num(v), label: 'Số luật' };
const THE_VAN = { chon: [], bo: [], xong: false };

function MayThemLuat({ guess, play, keep, unlock, unlocked, read }) {
  const p = { v: [THE_VAN], mo: false, xem: 'luat', ...play };
  const n = p.v.length - 1, van = p.v[n], mu = n === 0;
  const d = useMemo(() => sinh(seedCua(n)), [n]);
  const { buoc } = useMemo(() => dung(d, van.chon), [d, van.chon]);
  const de = useMemo(() => (van.xong || van.chon.length >= TOI_DA ? null : deNghi(d, van.chon, van.bo)), [d, van]);
  const ca = useMemo(() => (van.xong ? dung(d, choDu(d, van.chon, van.bo)).buoc : buoc), [d, van, buoc]);
  const xongRef = useRef(null), moRef = useRef(null), tienVe = useTien(`${n}${van.xong}`, 900); // vừa bấm dừng thì hai đường chạy dần tới đủ số luật
  const sua = (x) => keep({ ...p, v: [...p.v.slice(0, n), { ...van, ...x }] });
  const toi = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);
  const k = van.chon.length, cuoi = buoc[k - 1];
  const vanMoi = () => keep({ ...p, v: [...p.v, THE_VAN] });
  const hien = !mu || van.xong;
  const moCot = () => { keep({ ...p, mo: true }); unlock(); toi(moRef); };

  return (
    <>
      <div class="lead">
        <h2>Để máy gợi ý thêm luật</h2>
        <p>Máy có sẵn 16 luật, mỗi luật là một câu hỏi đúng hoặc sai. Mỗi ngày, từng luật bỏ phiếu mua hoặc bán, thuật toán đi theo bên đông hơn và đứng ngoài nếu hai bên bằng nhau. Mỗi lần, máy sẽ gợi ý luật làm Sharpe trên <Term k="taphuanluyen">training set</Term> tăng cao nhất. Bạn có thể nhận hoặc bỏ qua, và dừng lúc nào cũng được. Khi bạn dừng, phiên bản đang có sẽ được chạy một năm với 100 triệu đồng.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Lượt {n + 1}{mu ? ', chỉ xem được training set' : ', xem được cả validation set'}</h3><span>Giá mô phỏng</span></div>
        <div class="b35-san">
          <figure>
            <figcaption><Term k="sharpe">Sharpe</Term> theo số luật đã thêm. {hien ? 'Đường liền là training set, đường đứt là validation set.' : ''}</figcaption>
            <LineChart height={250} den={van.xong && tienVe < 1 ? giua(1, ca.length, tienVe) : undefined} label={k ? `Sharpe trên training set sau ${k} luật: ${s2(cuoi.hl)}${hien ? `, trên validation set: ${s2(cuoi.hc)}` : ''}` : 'Chưa thêm luật nào'}
              series={[{ id: 'hl', name: 'training', tone: 'white', points: diem(ca, 'hl') }, ...(hien ? [{ id: 'hc', name: 'validation', tone: 'dash', points: diem(ca, 'hc') }] : [])]}
              marks={van.xong ? [{ x: k, label: 'Bạn dừng' }] : []} refs={[0]} tipX={(v) => <em>{num(v)} luật</em>}
              x={X} y={{ min: -1.5, max: 5.5, ticks: [-1, 0, 1, 2, 3, 4, 5], fmt: (v) => num(v), tip: s2 }} />
          </figure>
          <div class="b35-may">
            {!van.xong && <>
              <div class="b35-the" aria-live="polite">
                {de ? <><small>Máy gợi ý luật thứ {k + 1}</small><b>{TEN[d.ten[de.j]]}</b><span>{chieu(de.g)}</span><span>Sharpe trên training set {k ? `sẽ từ ${s2(cuoi.hl)} thành` : 'sẽ là'} <b style={{ display: 'inline' }}>{s2(de.hl)}</b></span></>
                  : <span>{k >= TOI_DA ? `Đã đủ ${TOI_DA} luật, không thêm được nữa.` : 'Bạn đã bỏ qua hết các luật còn lại.'}</span>}
              </div>
              <div class="b35-nut">
                <button type="button" class="btn led" disabled={!de} onClick={() => sua({ chon: [...van.chon, de.j] })}>Thêm luật này</button>
                <button type="button" class="btn led" disabled={!de} onClick={() => sua({ bo: [...van.bo, de.j] })}>Bỏ qua, xem luật khác</button>
                {k > 0 && <button type="button" class="btn led b35-dai" onClick={() => sua({ chon: van.chon.slice(0, -1) })}>Gỡ luật vừa thêm</button>}
                <button type="button" class="btn led solid b35-dai" disabled={!k} onClick={() => { sua({ xong: true }); toi(xongRef); }}>{k ? `Dừng, chạy bản ${k} luật trong một năm` : 'Dừng (cần ít nhất 1 luật)'}</button>
              </div>
            </>}
            {k > 0 && !van.xong && <ul class="b35-luat" aria-label="Các luật đang dùng">{buoc.map((b) => <li key={b.j}>{TEN[d.ten[b.j]]}</li>)}</ul>}
            {van.xong && <SoVan d={d} van={van} buoc={buoc} ca={ca} xongRef={xongRef}>
              {n === 0 && <button type="button" class="btn led solid" onClick={vanMoi}>Chơi lượt 2, có thêm validation set</button>}
              {n === 1 && !p.mo && <button type="button" class="btn led solid" onClick={moCot}>Xem kết quả out-of-sample của ba phiên bản</button>}
              {p.mo && n + 1 < VAN_TOI_DA && <button type="button" class="btn led" onClick={vanMoi}>Chơi lượt {n + 2} với dữ liệu khác</button>}
            </SoVan>}
          </div>
        </div>
        {van.xong && <BangLuat d={d} ca={ca} k={k} />}
        {p.mo && <CotChe guess={guess} moRef={moRef} />}
        {p.mo && <NhieuVan xem={p.xem} doi={(xem) => keep({ ...p, xem })} />}
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
      </div>
      <p class="fine">{n === 0 && !van.xong ? 'Giá ở đây do máy sinh ra, còn tên luật chỉ để bạn dễ nhớ. Chơi xong lượt này bạn sẽ biết luật nào có tác dụng thật.'
        : <>Trong 16 luật chỉ có hai luật thật sự liên quan tới giá, mười bốn luật còn lại chẳng khác gì tung đồng xu. Tên nào gắn với luật thật là do máy bốc thăm, nên kết quả ở đây không nói lên điều gì về vàng, về mưa hay về <Term k="khoingoai">khối ngoại</Term> ngoài đời.</>}</p>
      {!unlocked && <p class="fine">Chơi xong hai lượt, bạn sẽ xem được kết quả out-of-sample và phần giải thích.</p>}
    </>
  );
}

function SoVan({ d, van, buoc, ca, xongRef, children }) {
  const k = buoc.length, b = buoc[k - 1], that = buoc.filter((x) => x.that).length, het = ca[ca.length - 1];
  return (
    <div tabIndex={-1} ref={xongRef} style={{ outline: 'none', display: 'grid', gap: '12px' }}>
      <p><b>Bạn dừng ở {k} luật.</b> {that === 0 ? 'Không có luật nào trong đó là luật thật.' : that === k ? `${k === 1 ? 'Đó đúng là một luật thật.' : 'Cả hai đều là luật thật.'}` : `Trong đó có ${that} luật thật, còn ${k - that} luật chỉ như tung đồng xu.`} Sau một năm, 100 triệu của bạn <b class={b.ns >= 0 ? 'up' : 'down'}>{b.ns >= 0 ? 'lãi' : 'lỗ'} {num(Math.abs(trieu(b.ns)), 1)} triệu</b>.</p>
      <div class="stats">
        <Stat label="Sharpe training" value={s2(b.hl)} />
        <Stat label="Sharpe validation" value={s2(b.hc)} />
        <Stat label="Sharpe năm sau" value={s2(b.ns)} tone={b.ns >= 0 ? 'up' : 'down'} />
      </div>
      {k < TOI_DA && ca.length > k && <p class="hint">Nếu cứ để máy thêm tới {ca.length} luật, Sharpe trên training set là {s2(het.hl)}, còn kết quả năm sau là {tien(het.ns)}.</p>}
      <div class="actions">{children}</div>
    </div>
  );
}

function BangLuat({ d, ca, k }) {
  return (
    <div class="verdict b35-doan">
      <h3>Nếu bạn dừng sớm hơn hoặc muộn hơn</h3>
      <NhatKy label="Kết quả theo số luật" picked={[k]} cot={['Số luật', 'Luật thêm vào', 'Training', 'Validation', 'Năm sau (triệu)']} dong={ca.map((b, i) => ({
        id: i + 1, tone: i + 1 === k ? 'b35-chon' : '',
        o: [i + 1, <>{TEN[d.ten[b.j]]}{b.that && <b>, luật thật</b>}</>, s2(b.hl), s2(b.hc), <span class={b.ns >= 0 ? 'up' : 'down'}>{signed(trieu(b.ns), 1)}</span>],
      }))} />
      <p class="hint">Dòng sáng là chỗ bạn dừng. Ở đây khối lượng lệnh được chọn sao cho Sharpe bằng 1 tương ứng với lãi 15 triệu một năm trên 100 triệu vốn.</p>
    </div>
  );
}

const CHON = { ba: 2, hai: 1, mot: 0 };
function CotChe({ guess, moRef }) {
  const b = BAN_SACH[CHON[guess]], tot = BAN_SACH[1];
  return (
    <div class="verdict b35-doan" tabIndex={-1} ref={moRef}>
      <h3>Kết quả out-of-sample của ba phiên bản</h3>
      <NhatKy label="Bảng 03 của sách, đủ hai cột" picked={[CHON[guess]]} cot={['Phiên bản', 'Lãi mỗi tháng in-sample', 'Lãi mỗi tháng out-of-sample', 'Sharpe in-sample', 'Sharpe out-of-sample']}
        dong={BAN_SACH.map((x, i) => ({ id: i, tone: b === x ? 'b35-chon' : '', o: [`Bản ${i + 1}`, p2(x.lai[0]), p2(x.lai[1]), s2(x.sharpe[0]), s2(x.sharpe[1])] }))} />
      <p>Bạn đã chọn bản {CHON[guess] + 1}. Với 100 triệu, bản này lãi {num(b.lai[0], 2)} triệu mỗi tháng khi chạy in-sample, nhưng sang out-of-sample chỉ còn <b>{num(b.lai[1], 2)} triệu</b>.{b !== tot && ` Cùng lúc đó bản 2 vẫn giữ được ${num(tot.lai[1], 2)} triệu.`}</p>
      <p class="hint">Số liệu lấy từ Bảng 03, tr. 129. Dòng sáng là phiên bản bạn chọn.</p>
    </div>
  );
}

const CACH = [['vung', 'Một cặp, giữa vùng ổn định'], ['dinh', 'Một cặp, lấy đỉnh cao nhất'], ['thu', 'Năm cặp, mỗi thứ trong tuần một cặp'], ['muoi', 'Mười cặp, theo thứ và theo market regime']];
const tong = (k, c) => ['quan-tinh', 'hoi-quy', 'luoi'].reduce((s, g) => s + TY_LE[g][k][c], 0);
function NhieuVan({ xem, doi }) {
  return (
    <div class="verdict b35-doan">
      <h3>Một lượt chơi chưa nói lên điều gì, nên hãy xem nhiều lượt</h3>
      <div class="controls"><Segments label="Xem" value={xem} options={[{ v: 'luat', ten: 'Thêm luật' }, { v: 'cap', ten: 'Thêm tham số' }]} onChange={doi} /></div>
      {xem === 'luat' ? <div class="b35-doan">
        <p>Hai lượt đầu được chọn sẵn vì chúng cho thấy vấn đề rất rõ. Còn đây là trung bình của {num(GIEO.SO_VAN)} lượt với dữ liệu khác nhau, lượt nào cũng nhận hết gợi ý của máy.</p>
        <LineChart height={240} label="Trung bình 1.000 lượt: Sharpe trên training set tăng dần tới 7 luật, còn trên validation set và năm sau thì cao nhất ở 2 luật" refs={[0]} tipX={(v) => <em>{num(v)} luật</em>}
          series={[{ id: 'hl', name: 'training', tone: 'white', points: GIEO.hl.map((y, i) => [i + 1, y]) }, { id: 'hc', name: 'validation', tone: 'dash', points: GIEO.hc.map((y, i) => [i + 1, y]) }, { id: 'ns', name: 'năm sau', tone: 'tc', points: GIEO.ns.map((y, i) => [i + 1, y]) }]}
          x={X} y={{ min: 0, max: 3.5, ticks: [0, 1, 2, 3], fmt: (v) => num(v), tip: s2 }} />
        <p class="hint">Đường liền là training set, đường đứt là validation set, đường vàng là năm sau. Hai đường dưới gần như trùng nhau, tức là validation set dự báo năm sau sát hơn hẳn training set.</p>
        <p>Nếu dừng ở chỗ validation set cho điểm cao nhất, năm sau bạn được Sharpe {s2(GIEO.dungDinh)}, còn để máy thêm đủ 8 luật thì chỉ được {s2(GIEO.ns[7])}. Cách dừng này tốt hơn ở {GIEO.hon} lượt, kém hơn ở {GIEO.kem} lượt, các lượt còn lại bằng nhau. Số lượt bị lỗ cả năm giảm từ {GIEO.lo8} xuống {GIEO.loDung}, nghĩa là vẫn có lúc lỗ, chỉ là ít hơn.</p>
        <TableView title="Xem số trung bình" head={['Số luật', 'Training', 'Validation', 'Năm sau']} rows={GIEO.hl.map((_, i) => [i + 1, s2(GIEO.hl[i]), s2(GIEO.hc[i]), s2(GIEO.ns[i])])} />
      </div> : <div class="b35-doan">
        <p>Thêm một cặp tham số riêng cũng giống như thêm một luật. Ở đây web chạy {num(3 * TY_LE.thiTruong)} desk mô phỏng theo bốn cách tối ưu ở bài 34, rồi đếm xem bao nhiêu desk không qua được bước 6, tức là khi chạy out-of-sample thì lãi mỗi năm không giữ nổi một nửa. Chỉ tính những desk đã tới được bước đó.</p>
        <Bars label="Tỷ lệ không qua bước 6 theo từng cách tối ưu" max={1} fmt={(v) => pct(v)} rows={CACH.map(([id, ten]) => ({ id, ten, v: tong(id, 'hong6') / tong(id, 'toi6'), note: `${num(tong(id, 'hong6'))}/${num(tong(id, 'toi6'))} desk` }))} />
        <p class="hint">Chọn giữa vùng ổn định chỉ tốt hơn chọn đỉnh cao nhất một chút, và không phải lần nào cũng thắng. Thứ thật sự làm hỏng thuật toán là việc được tùy ý chọn tới năm hay mười cặp tham số.</p>
      </div>}
    </div>
  );
}

const SAY = { ba: 'bản 3, vì lãi in-sample cao nhất', hai: 'bản 2, vì Sharpe in-sample cao nhất', mot: 'bản 1, vì ít luật nhất' };
const MO_DAU = {
  ba: () => <>Bản 3 bạn chọn lãi nhiều nhất khi chạy in-sample, 3,38% mỗi tháng, nhưng lại kém nhất khi sang out-of-sample, chỉ còn 0,69% (<Page n="129" />). Luật được thêm vào bản này chỉ học thuộc phần ngẫu nhiên.</>,
  hai: () => <>Bản 2 bạn chọn giữ được nhiều nhất khi sang out-of-sample: 1,67% mỗi tháng, so với 1,07% và 0,69% của hai bản kia (<Page n="129" />). Thật ra ngay trên in-sample, Sharpe của bản 3 đã giảm nhẹ, từ 1,11 xuống 1,09.</>,
  mot: () => <>Bản 1 bạn chọn còn 1,07% mỗi tháng khi sang out-of-sample, hơn bản 3 nhưng kém bản 2 (<Page n="129" />). Bản này đang bị <Term k="chuakhop">underfit</Term>: chỉ cần thêm một luật đúng là cả hai cột đều tốt lên.</>,
};

export default function Lesson35() {
  return (
    <LessonShell id={35}
      intro={
        <div class="prose">
          <p>Đội kỹ thuật đưa cho bạn ba phiên bản của cùng một thuật toán, bản sau là bản trước cộng thêm luật. Họ che lại cột kết quả <Term k="trongmau">out-of-sample</Term>, tức là kết quả trên phần giá chưa từng dùng để tối ưu.</p>
          <div class="board small"><table class="quote">
            <thead><tr><th scope="col">Phiên bản</th><th scope="col">Lãi mỗi tháng</th><th scope="col"><Term k="sharpe">Sharpe</Term></th><th scope="col">Out-of-sample</th></tr></thead>
            <tbody>{BAN_SACH.map((b, i) => <tr key={i}><th scope="row">Bản {i + 1}</th><td>{p2(b.lai[0])}</td><td>{s2(b.sharpe[0])}</td><td>bị che</td></tr>)}</tbody>
          </table></div>
          <p>Sáng nay bạn phải chọn một bản để giao 100 triệu đồng.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn giao tiền cho bản nào?',
        options: [
          { id: 'ba', text: 'Bản 3, lãi mỗi tháng cao nhất' },
          { id: 'hai', text: 'Bản 2, Sharpe cao nhất' },
          { id: 'mot', text: 'Bản 1, ít luật nhất' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <MayThemLuat {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]()}</p>
          <p>Trong giá quá khứ có cả quy luật lẫn <Term k="nhieu">noise</Term>. Học thuộc cả noise là <Term k="quakhop">overfitting</Term>, mà noise thì không lặp lại (<Page n="127" />). Ở Hình 11, đường cong bám sát bốn điểm cũ, nhưng tới điểm thứ năm nó đoán 4 trong khi thực tế khoảng 1,75. Một đường thẳng đơn giản đoán gần hơn nhiều (<Page n="128" />).</p>
          <p>Sách đưa ra năm cách để tránh (<Page n="130–132" />):</p>
          <ul class="b35-cach">
            <li>Giải thích được vì sao luật này kiếm ra tiền.</li>
            <li>Chia phần in-sample làm hai: training set để tối ưu, <Term k="taphieuchinh">validation set</Term> để biết lúc nào nên dừng.</li>
            <li>Bắt đầu từ một thuật toán đơn giản.</li>
            <li>Bỏ ý tưởng nếu chỉ lác đác vài bộ tham số có lãi.</li>
            <li>Chọn <Term k="toiuuondinh">vùng ổn định</Term> thay vì đỉnh nhọn.</li>
          </ul>
          <p>Cả năm cách chỉ loại được những trường hợp dễ thấy (<Page n="130" />). Validation set xem nhiều lần cũng mất tác dụng, nên phần out-of-sample vẫn để riêng tới bài 36.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Giờ quay lại thuật toán bạn đang mang theo trên desk. Bước 5 sẽ tối ưu tham số của nó trên dữ liệu in-sample, theo cách bạn đã chọn ở bài 34. Bước này được đánh giá bằng Sharpe ratio, nên có khi tổng lãi giảm mà vẫn đạt. Sharpe tăng lên ở đây là chuyện đương nhiên, bước 6 mới là bài kiểm tra thật sự.</p>
          <ChayBuoc n={5} />
        </>
      }
    />
  );
}
