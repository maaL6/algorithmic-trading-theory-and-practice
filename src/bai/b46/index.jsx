import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chay, DAI_DOAN, rong, SACH, TACH, taiMuc } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b46.css';

const chieu = (x) => (x > 0 ? `long ${x}` : x < 0 ? `short ${-x}` : 'đứng ngoài');
const p1 = (x) => pct(x, 1);
const TAB = [{ v: 1, ten: 'Một ngày' }, { v: 2, ten: 'Một năm' }, { v: 3, ten: 'Gần giống nhau' }];

function MotNgay({ guess, vt0, ket, keep }) {
  const [vt, setVt] = useState(vt0 ?? SACH), r = rong(vt), can = Math.abs(r);
  const tha = (k, v) => { const m = { ...vt, [k]: v }; setVt(m); keep({ vt: m, ...(Math.abs(rong(m)) > 80 ? { ket: true } : {}) }); };
  return (
    <>
      <p class="lead-in">Hôm nay A đang long 20 hợp đồng, B đang short 30, còn C chưa có vị thế nào. Sách tính vốn cho tài khoản chung là 10 + (20 + 10 + 40) = 80 hợp đồng (<Page n="181" />), tức là <Term k="vitherong">net position</Term> đang giữ cộng với phần mỗi thuật toán còn được mở thêm. <b>Bạn thử kéo ba thuật toán tới chỗ nào đó khiến vốn 80 không đủ.</b></p>
      <div class="controls b46-ba-thanh">
        {['A', 'B', 'C'].map((k) => <Slider key={k} label={`Thuật toán ${k}`} min={-40} max={40} step={10} value={vt[k]} onInput={(v) => setVt({ ...vt, [k]: v })} onChange={(v) => tha(k, v)} fmt={chieu} />)}
      </div>
      <p class="b46-rong" aria-live="polite">Net position của cả tài khoản: <b>{r ? chieu(r) : '0'}</b></p>
      <div class="stats b46-bon">
        {[120, 80, 60, 40].map((K) => <Stat key={K} label={`Vốn ${K}`} value={can <= K ? 'đủ' : `thiếu ${can - K}`} tone={can <= K ? 'b46-du' : ''} note={guess === String(K) ? 'bạn đã chọn' : ''} />)}
      </div>
      {!ket ? <p class="hint">Long và short bù cho nhau thì net position nhỏ. Vậy muốn net position thật lớn thì ba thuật toán phải đứng thế nào?</p> : (
        <div class="verdict">
          <p><b>Có lúc vốn cho 80 hợp đồng không đủ.</b> Chỉ cần ba thuật toán cùng giữ nhiều hợp đồng về một phía là chuyện này xảy ra. Nếu cả ba cùng giữ tối đa thì net position lên tới 120, bằng đúng vốn của ba tài khoản riêng. Con số 80 được tính từ vị thế của một ngày, nên không có gì bảo đảm nó đủ cho những ngày khác.</p>
          <p>Vậy chuyện này hiếm hay xảy ra thường xuyên? Nếu hiếm thì bạn có thể chấp nhận lâu lâu bỏ lỡ vài tín hiệu.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 2 })}>Chạy thử cả năm</button></div>
        </div>
      )}
    </>
  );
}

// p: năm mô phỏng đã vẽ được bao nhiêu phần, 1 là vẽ xong.
function HinhRong({ kieu, K, p }) {
  const x = chay(kieu), o = taiMuc(kieu, K), den = p === 1 ? undefined : p * DAI_DOAN;
  const series = useMemo(() => [
    { id: 'giu', name: 'đang giữ', tone: 'white', end: false, points: o.giu.map((v, i) => [i, v]) },
    { id: 'muon', name: 'muốn giữ', tone: 'dash', end: false, points: x.muon.map((v, i) => [i, v]) },
  ], [kieu, K]);
  return (
    <figure class="solo">
      <figcaption>Net position trong 20 phiên của năm mô phỏng. Hai vạch vàng là giới hạn vốn ±{K}. Đường liền là vị thế đang giữ, nét đứt là vị thế mà ba thuật toán muốn giữ, còn chấm tròn là lúc có tín hiệu bị bỏ.</figcaption>
      <LineChart height={250} series={series} den={den} refs={[-K, K]} dots={o.cam.filter((t) => t <= (den ?? DAI_DOAN)).map((t) => ({ x: t, y: x.muon[t] }))} label={`Net position qua 20 phiên với vốn cho ${K} hợp đồng. Có ${o.cam.length} lúc phải bỏ tín hiệu.`}
        x={{ min: 0, max: DAI_DOAN, ticks: [0, 20, 40, 60, 80], fmt: (v) => String(v / 4), label: 'Phiên' }}
        y={{ min: -130, max: 130, ticks: [-120, -80, -40, 0, 40, 80, 120], fmt: (v) => num(Math.abs(v)), tip: chieu }} tipX={(v) => `Phiên ${Math.floor(v / 4) + 1}`} />
      <p class="hint">Trên mốc 0 là long, dưới mốc 0 là short.</p>
    </figure>
  );
}

const BaSo = ({ o }) => (
  <div class="stats b46-ba">
    <Stat label="Bỏ lỡ" value={p1(o.lo)} note="số tín hiệu" />
    <Stat label={<Term k="tysuat">Return</Term>} value={p1(o.lai)} note="mỗi năm" />
    <Stat label={<Term k="mdd">Max drawdown</Term>} value={`−${p1(o.sut)}`} tone="down" note="trong năm" />
  </div>
);

function MotNam({ dau, tim, keep, p }) {
  const [K, setK] = useState(tim ? 70 : dau), o = taiMuc('khac', K);
  const s = taiMuc('khac', 60);
  return (
    <>
      <p class="lead-in">Lần này ba thuật toán dựa vào ba loại tín hiệu khác nhau và chạy trong một năm mô phỏng. Với đủ vốn cho 120 hợp đồng, chúng có return 20% và max drawdown 12%. <b>Bạn hãy tìm mức vốn nhỏ nhất mà vẫn không bỏ lỡ quá 5% số tín hiệu.</b></p>
      <div class="controls"><Slider label="Vốn chung" min={40} max={120} step={10} value={K} onInput={setK} onChange={(v) => keep({ khac: v, ...(v === 70 ? { tim1: true } : {}) })} fmt={(v) => `${v} hợp đồng`} /></div>
      <BaSo o={o} />
      <HinhRong kieu="khac" K={K} p={p} />
      {!tim ? <p class="hint" aria-live="polite">{o.lo > 0.05 ? `Vốn ${K} bỏ lỡ ${p1(o.lo)} số tín hiệu, quá mức cho phép.` : `Vốn ${K} mới bỏ lỡ ${p1(o.lo)}, nên bạn còn giảm được nữa.`}</p> : (
        <div class="verdict">
          <p><b>Vốn cho 70 hợp đồng là đủ, bớt được 50 so với ba tài khoản riêng.</b> Return tăng từ 20% lên {p1(taiMuc('khac', 70).lai)}. Nhưng max drawdown cũng tăng từ 12% lên {p1(taiMuc('khac', 70).sut)}, vì bạn vẫn giữ gần chừng ấy vị thế mà vốn thì ít hơn. Như vậy cũng là một kiểu dùng <Term k="donbay">leverage</Term>.</p>
          <p>Những tín hiệu bị bỏ lại thường đáng tiền hơn mức trung bình. Với vốn 60, bạn chỉ bỏ {p1(s.lo)} số tín hiệu mà tiền lãi hụt tới {p1(1 - s.goc / 0.2)}, vì vốn thường hết đúng vào lúc nhiều thuật toán cùng muốn vào mạnh về một phía.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ mo: 3 })}>Thay bằng ba thuật toán gần giống nhau</button></div>
        </div>
      )}
    </>
  );
}

function DoiBan({ guess, doan, tim, dang, keep, unlock, read }) {
  const [g, setG] = useState(doan), [K, setK] = useState(tim ? 100 : dang ?? 70), o = taiMuc('giong', K), K0 = Number(guess), p = useTien(doan, 900);
  const moi = taiMuc('giong', 70);
  return (
    <>
      <p class="lead-in">Bây giờ B và C chỉ là hai phiên bản của A, khác nhau ở vài tham số. Với đủ vốn cho 120 hợp đồng, chúng cũng có return 20% và max drawdown 12%. <b>Nếu vẫn để vốn 70 thì bạn bỏ lỡ bao nhiêu tín hiệu?</b></p>
      <Segments label="Bạn đoán" value={doan ?? g} disabled={doan !== undefined} onChange={setG} options={[{ v: 3, ten: 'Vẫn khoảng 3%' }, { v: 8, ten: 'Khoảng 8%' }, { v: 16, ten: 'Khoảng 16%' }]} />
      {doan === undefined ? <div class="actions"><button type="button" class="btn led solid" disabled={g === undefined} onClick={() => keep({ doan: g })}>Chạy với vốn 70</button></div> : (
        <>
          <p><b>{p1(moi.lo)}.</b> {doan === 16 ? 'Bạn đoán đúng.' : `Bạn đoán khoảng ${doan}%.`} {!tim && <b>Giờ bạn kéo vốn tới mức nhỏ nhất mà vẫn không bỏ lỡ quá 5%.</b>}</p>
          <div class="controls"><Slider label="Vốn chung" min={40} max={120} step={10} value={K} onInput={setK} onChange={(v) => { keep({ giong: v, ...(v === 100 ? { tim2: true } : {}) }); if (v === 100) unlock(); }} fmt={(v) => `${v} hợp đồng`} /></div>
          <BaSo o={o} />
          <HinhRong kieu="giong" K={K} p={p} />
          {!tim ? <p class="hint" aria-live="polite">{o.lo > 0.05 ? `Vốn ${K} bỏ lỡ ${p1(o.lo)} số tín hiệu, vẫn quá mức cho phép.` : `Vốn ${K} bỏ lỡ ${p1(o.lo)}, bạn thử giảm xuống xem.`}</p> : (
            <div class="verdict">
              <p><b>Bạn phải có vốn cho 100 hợp đồng.</b> Với ba thuật toán khác nhau thì bớt được 50 hợp đồng, còn với ba thuật toán gần giống nhau thì chỉ bớt được 20. Bạn tiết kiệm được vốn là nhờ các thuật toán khác nhau, nên có lúc bên này long thì bên kia lại short.</p>
              <p>{K0 === 120 ? 'Bạn đã xin vốn cho 120 hợp đồng. Mức này không bỏ lỡ tín hiệu nào ở cả hai lần chạy, đổi lại rất nhiều vốn thường xuyên nằm không.' : `Bạn đã xin vốn cho ${K0} hợp đồng. Mức này bỏ lỡ ${p1(taiMuc('khac', K0).lo)} số tín hiệu khi ba thuật toán khác nhau, và ${p1(taiMuc('giong', K0).lo)} khi chúng gần giống nhau.`}</p>
              <TableView title="Xem cả hai lần chạy ở mọi mức vốn" head={['Vốn', 'Khác nhau: bỏ lỡ', 'Return / MDD', 'Gần giống: bỏ lỡ', 'Return / MDD ']}
                rows={chay('khac').theo.map((a, i) => { const b = chay('giong').theo[i]; return [String(a.K), p1(a.lo), `${pct(a.lai)}\u00a0/\u00a0${pct(a.sut)}`, p1(b.lo), `${pct(b.lai)}\u00a0/\u00a0${pct(b.sut)}`]; })} />
              <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
            </div>
          )}
        </>
      )}
    </>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const mo = play.mo ?? 1, [xem, setXem] = useState(null), o = Math.min(xem ?? mo, mo), dau = useRef(null), p = useTien(mo, 900);
  const ghi = (x) => { keep(x); if (x.mo) { setXem(null); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 0); } };
  return (
    <>
      <section class="board b46-hoi" ref={dau} tabIndex={-1}>
        <div class="board-head"><h3>{['Khi nào thì vốn 80 không đủ?', 'Bỏ lỡ bao nhiêu tín hiệu là vừa?', 'Ba thuật toán gần giống nhau'][o - 1]}</h3><span>Phần {o} trong 3</span></div>
        {mo > 1 && <Segments label="Xem lại" value={o} options={TAB.slice(0, mo)} onChange={setXem} />}
        {o === 1 && <MotNgay guess={guess} vt0={play.vt} ket={play.ket} keep={ghi} />}
        {o === 2 && <MotNam dau={play.khac ?? Number(guess)} tim={play.tim1} keep={ghi} p={p} />}
        {o === 3 && <DoiBan guess={guess} doan={play.doan} tim={play.tim2} dang={play.giong} keep={ghi} unlock={unlock} read={read} />}
      </section>
      {o > 1 && <p class="fine">Mô phỏng chạy qua 100 năm giả định, mỗi năm các thuật toán xem lại vị thế 1.000 lần. Return và max drawdown là trung bình của một năm, với giả định tín hiệu càng mạnh thì lãi kỳ vọng càng cao.</p>}
    </>
  );
}

const MO = {
  120: 'Xin vốn cho 120 hợp đồng thì bạn không bao giờ bỏ lỡ tín hiệu, nhưng cũng không tiết kiệm được đồng nào.',
  80: 'Bạn xin vốn cho 80 hợp đồng, đúng bằng phép tính của sách: 10 + (20 + 10 + 40).',
  60: 'Bạn xin vốn cho 60 hợp đồng, mức mà bảng ví dụ của sách ghi return 38%.',
  40: 'Bạn xin vốn cho 40 hợp đồng. Long và short có bù cho nhau, nhưng không phải ngày nào cũng bù hết.',
};
export default function Bai46() {
  return (
    <LessonShell id={46}
      intro={
        <div class="prose">
          <p>Desk của bạn chạy ba thuật toán trên <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30. Mỗi thuật toán được giữ tối đa 40 hợp đồng, <Term k="vithemua">long</Term> hoặc <Term k="vitheban">short</Term>, và có tài khoản riêng đủ <Term k="kyquy">margin</Term> cho 40 hợp đồng. Tổng cộng bạn phải để sẵn vốn cho {TACH} hợp đồng.</p>
          <p>Có lúc thuật toán này long còn thuật toán kia lại short cùng một loại hợp đồng, nên sếp muốn gộp cả ba vào một tài khoản cho đỡ tốn vốn.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn xin vốn cho bao nhiêu hợp đồng?',
        options: [
          { id: '120', text: '120, giữ như cũ cho chắc' },
          { id: '80', text: '80, bớt một phần ba' },
          { id: '60', text: '60, chỉ còn một nửa' },
          { id: '40', text: '40, vì long và short bù cho nhau' },
        ],
        say: (g) => `vốn cho ${g} hợp đồng`,
      }}
      sim={(x) => <Choi {...x} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO[g]} Trong một tài khoản, long 20 và short 30 chỉ còn <Term k="vitherong">net position</Term> short 10, nên cần ít vốn hơn (<Page n="181" />).</p>
          <p>Sách viết rằng bớt 33,33% vốn mà hiệu suất vẫn giống hệt (<Page n="181" />). Nhưng theo bảng ở trang sau, vốn 80 chỉ đủ chạy ở 99% <Term k="congsuat">capacity</Term>, và tiền lãi giảm từ 20% xuống 19,8% số vốn ban đầu (<Page n="182" />, xem <a href="#/dinh-chinh">Đính chính</a>). Bạn mất vài lệnh, đổi lại return trên số vốn bỏ ra lên tới 29,7%.</p>
          <p>Nhóm tác giả chấp nhận bỏ lỡ 1% tới 5% số giao dịch, và đang chạy ở mức 99% (<Page n="183" />). Muốn tìm mức của mình, bạn hãy cộng lãi lỗ của những lệnh cũ sẽ bị bỏ.</p>
          <p>Nếu chỉ chạy một thuật toán thì cứ để tài khoản riêng (<Page n="180" />). Tài khoản chung cần thêm ba phần (<Page n="183" />): phần tính riêng lãi lỗ của từng thuật toán, phần quản lý rủi ro chung, và <Term k="hangdoi">priority queue</Term> bỏ tín hiệu trễ quá 100 mili giây.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Sau này, nếu ghép thêm một thuật toán vào cùng tài khoản, bạn hãy chọn loại dựa vào tín hiệu khác với thuật toán đang có. Và khi hết vốn thì hệ thống phải tự ngừng gửi lệnh: cứ gửi 50 request mỗi giây thì chưa đầy 17 phút là hết hạn mức 50.000 lượt một giờ của DNSE.</p>
          <HienNay k="dnse-api-han-muc" />
          <HienNay k="gioi-han-vi-the" />
        </>
      }
    />
  );
}
