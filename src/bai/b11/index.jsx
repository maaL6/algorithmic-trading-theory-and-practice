import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chayHieu, coHoi, hangThat, HIEU, motNam, MUC, O_PHIEU, soi, timHieu, trung } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b11.css';

const SAY = { 24: 'thử hết 24 ý tưởng', 16: 'tìm hiểu mỗi ý tưởng 1 tuần, thử 16 cái', 8: 'tìm hiểu mỗi ý tưởng 4 tuần, thử 8 cái', 1: 'dồn cả năm vào một ý tưởng' };
const yt = (n) => `${num(n)} ý tưởng`;
const p100 = (x) => pct(x, Number.isInteger(Math.round(x * 1e4) / 100) ? 0 : 1);

function MotNam({ guess, play, keep }) {
  const nam = play?.nam ?? [], mo = play?.mo ?? false, [n, setN] = useState(play?.n ?? guess);
  const nay = nam.at(-1), kq = useMemo(() => nay && motNam(nay.n, nay.s), [nay]);
  const da = [...new Set(nam.map((x) => x.n))];
  const ref = useRef(null);
  const nhin = () => setTimeout(() => ref.current?.focus({ preventScroll: true }), 0);
  const dem = (k) => kq.filter((x) => x === k).length;
  const dau = kq ? dem('that') + dem('may') : 0;
  const song = () => { keep({ n, nam: [...nam, { n, s: nam.length + 1 }].slice(-60), mo: false }); nhin(); };
  const cho = nay && !mo && dau > 0, duBa = da.length >= 3 && (mo || dau === 0);
  const daCham = useTien(nam.length, 900), daVe = useTien(duBa, 900); // các ô được chấm lần lượt, rồi tới các thanh
  return (
    <div class="board">
      <div class="board-head"><h3>48 tuần thì nên thử mấy ý tưởng?</h3><span>Mô phỏng</span></div>
      <div class="controls"><Slider label="Số ý tưởng đem thử" value={MUC.indexOf(n)} min={0} max={MUC.length - 1} fmt={(i) => yt(MUC[i])} onInput={(i) => setN(MUC[i])} disabled={cho} /></div>
      <p class="hint">Mỗi lần backtest hết 2 tuần, nên {timHieu(n) ? `mỗi ý tưởng còn ${num(timHieu(n))} tuần để tìm hiểu trước` : 'không còn tuần nào để tìm hiểu trước'}. Khi đó {p100(trung(n))} số ý tưởng là tốt thật.{cho && ' Bạn đem các ý tưởng đạt backtest ra chạy tiền thật đã, rồi mới thử năm khác.'}</p>
      <div class="controls">
        <button type="button" class={`btn led ${cho ? '' : 'solid'}`} disabled={cho} onClick={song}>Chạy một năm với {yt(n)}</button>
        {cho && <button type="button" class="btn led solid" onClick={() => { keep({ mo: true }); nhin(); }}>Đem {dau} ý tưởng đạt ra chạy tiền thật</button>}
      </div>
      {kq && (
        <div class="verdict" tabIndex={-1} ref={ref}>
          <ul class="b11-cham" aria-label={`${nay.n} ý tưởng của năm thứ ${nay.s}`}>
            {kq.map((x, i) => { const k = x === 'truot' ? 'truot' : !mo ? 'dau' : x; return <li key={i} class={i < daCham * nay.n ? k : 'truot'} aria-label={{ truot: 'không đạt', dau: 'đạt backtest', that: 'tốt thật', may: 'đạt nhờ may' }[k]}>{i < daCham * nay.n && { truot: '', dau: 'đạt', that: 'tốt', may: 'may' }[k]}</li>; })}
          </ul>
          <p>
            {dau === 0 ? <><b>Năm thứ {nay.s}: không ý tưởng nào đạt backtest.</b> Hết 48 tuần mà bạn chưa có gì để chạy.</>
              : !mo ? <><b>Năm thứ {nay.s}: {dau} trong {nay.n} ý tưởng đạt backtest.</b> Nhìn <Term k="duongvon">equity curve</Term> trên giá cũ thì ý tưởng nào cũng đẹp. Muốn biết cái nào tốt thật thì phải chạy bằng tiền thật.</>
                : dem('that') === 0 ? <><b>{dau === 1 ? 'Ý tưởng duy nhất đạt backtest chỉ là nhờ may' : `Cả ${dau} ý tưởng đều đạt nhờ may`}, nên chạy tiền thật thì lỗ.</b> Bạn mất một năm, cộng với số tiền đã lỗ.</>
                  : <><b>Có {dem('that')} ý tưởng tốt thật{dem('may') ? `, lẫn với ${dem('may')} cái đạt nhờ may` : ''}.</b> Năm nay bạn đã có thuật toán để dùng.</>}
          </p>
          {(mo || dau === 0) && (
            <div class="stats b11-ba">
              <Stat label={`Cứ 100 năm, mỗi năm thử ${yt(nay.n)}`} value={`${num(coHoi(nay.n) * 100)} năm`} note="có ít nhất một ý tưởng tốt" />
              <Stat label="Trong số ý tưởng đạt" value={pct(hangThat(nay.n))} note="là tốt thật, còn lại nhờ may" />
            </div>
          )}
          {da.length < 3 && (mo || dau === 0) && <p class="hint">{nay.n === guess ? 'Đây là một năm theo đúng cách bạn đã chọn.' : !da.includes(guess) ? 'Mức này khác với mức bạn đã chọn ở đầu bài.' : ''} Một năm có thể hên hoặc xui, nên bạn nhìn cả con số tính trên 100 năm. Bạn cần thử thêm {3 - da.length} mức khác nữa.</p>}
        </div>
      )}
      {duBa && (
        <figure class="solo">
          <figcaption>Cơ hội tìm được ít nhất một ý tưởng tốt trong một năm, theo số ý tưởng đem thử. Dòng nhỏ là số tuần tìm hiểu mỗi ý tưởng. Thanh vàng là mức bạn đã chọn ở đầu bài.</figcaption>
          <Bars label="Cơ hội có ít nhất một ý tưởng tốt" tien={daVe} max={0.6} fmt={(v) => pct(v)} rows={MUC.map((m) => ({ id: m, ten: yt(m), note: `${num(timHieu(m))} tuần`, v: coHoi(m), tone: m === guess ? 'tc' : 'white' }))} />
        </figure>
      )}
    </div>
  );
}

function MoHo({ keep, play }) {
  const kq = useMemo(() => chayHieu(), []);
  return (
    <div class="board">
      <div class="board-head"><h3>“Thị trường tăng mạnh thì mua, giữ 5 phiên”</h3><span>Giá mô phỏng, 1.000 phiên</span></div>
      <p class="lead-in">Đây là một ý tưởng trong sổ của bạn. Nghe thì rõ, nhưng bạn thử đưa cho bốn người lập trình xem họ hiểu thế nào.</p>
      {!play?.hieu ? <button type="button" class="btn led solid" onClick={() => keep({ hieu: true })}>Đưa cho bốn người lập trình</button> : (
        <>
          <NhatKy label="Bốn cách hiểu cùng một câu" cot={['Họ hiểu “tăng mạnh” là', 'Số lệnh', 'Kết quả']} dong={HIEU.map((h) => { const k = kq.find((x) => x.id === h.id); return { id: h.id, tone: k.diem > 0 ? 'up' : 'down', o: [h.ten, num(k.lenh), `${signed(k.diem)} điểm`] }; })} />
          <p class="lead-in"><b>Cùng một câu mà ra bốn thuật toán, kết quả từ {signed(Math.min(...kq.map((x) => x.diem)))} tới {signed(Math.max(...kq.map((x) => x.diem)))} điểm.</b> Nếu đợi thấy kết quả rồi mới chọn cách hiểu, lúc nào bạn cũng có một con số đẹp để khoe. Giá ở đây đi ngẫu nhiên, nên cách nào có lãi thì cũng chỉ là may.</p>
          <p class="hint">Đường giá này được chọn sẵn cho dễ thấy. Khi thử trên 1.000 đường giá khác, có 578 lần bốn cách hiểu cũng cho kết quả trái ngược, cách thì lãi, cách thì lỗ.</p>
        </>
      )}
    </div>
  );
}

function PhieuGiaThuyet({ play, keep, unlock, unlocked, read }) {
  const luu = play?.phieu ?? {}, doc = play?.doc ?? false;
  const [chu, setChu] = useState(() => Object.fromEntries(O_PHIEU.map((o) => [o.id, luu[o.id] ?? o.goc])));
  const ref = useRef(null);
  const loi = Object.fromEntries(O_PHIEU.map((o) => [o.id, soi(o.id, chu[o.id])]));
  const xong = O_PHIEU.filter((o) => !loi[o.id].length).length;
  const docPhieu = () => { keep({ phieu: chu, doc: true }); if (xong === O_PHIEU.length) unlock(); setTimeout(() => ref.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="b11-phieu">
      <h3>Viết lại một giả thuyết cho rõ</h3>
      <p>Đây là một ý tưởng khác trong sổ, cũng viết vội. Bạn sửa từng ô cho tới khi ai đọc cũng viết ra cùng một thuật toán. Máy chỉ kiểm tra xem câu có đo được không, chứ không chấm ý tưởng hay dở.</p>
      {O_PHIEU.map((o, i) => (
        <div key={o.id} class="b11-o">
          <label for={`b11-${o.id}`}><b>{i + 1}. {o.ten}</b></label>
          <textarea id={`b11-${o.id}`} class="o-chu" rows={2} maxLength={240} value={chu[o.id]} aria-describedby={`b11-loi-${o.id}`}
            onInput={(e) => setChu({ ...chu, [o.id]: e.currentTarget.value })} onChange={(e) => keep({ phieu: { ...chu, [o.id]: e.currentTarget.value } })} />
          <div id={`b11-loi-${o.id}`}>{doc && (loi[o.id].length ? <ul class="b11-loi">{loi[o.id].map((l) => <li key={l}>{l}</li>)}</ul> : <p class="fine">✓ Đo được.</p>)}</div>
          <details class="b11-mau"><summary>Xem câu mẫu của một ý tưởng khác</summary><p>{o.mau}</p></details>
        </div>
      ))}
      <div class="b11-doc" tabIndex={-1} ref={ref}>
        <button type="button" class="btn" onClick={docPhieu}>Kiểm tra cả năm ô</button>
        {doc && <p role="status">{xong === O_PHIEU.length ? (unlocked ? 'Máy không thấy chỗ mơ hồ nào nữa. Nhưng nó chỉ dò chữ và số, nên bạn đọc lại một lượt xem người lạ cầm bản này còn phải hỏi gì không.' : 'Cả năm ô đã đo được. Bạn bấm nút thêm lần nữa để hoàn tất.') : `${xong} trong 5 ô đã đo được.`}</p>}
        {unlocked && <button type="button" class="btn quiet" onClick={read}>Xem giải thích</button>}
      </div>
    </div>
  );
}

function TimYTuong(p) {
  const nam = p.play?.nam ?? [], da = new Set(nam.map((x) => x.n)).size >= 3;
  return (
    <>
      <div class="lead"><h2>Thử vài năm xem sao</h2><p>Bạn bắt đầu bằng mức đã chọn ở đầu bài. Mỗi ô là một ý tưởng đem đi backtest, ô trống là không đạt.</p></div>
      <MotNam {...p} />
      {da && <><div class="lead b11-tiep"><h2>Tìm hiểu trước là làm gì?</h2><p>Là biến một câu trong sổ thành thứ máy làm theo được, trước khi bỏ ra hai tuần để backtest.</p></div><MoHo {...p} /></>}
      {da && p.play?.hieu && <PhieuGiaThuyet {...p} />}
      <p class="fine">{!da ? 'Kết quả ở đây là mô phỏng. Sang phần sau, bạn sẽ thấy web đã giả định những gì.' : <>Sách chỉ cho hai mốc: người mới thành công 0,5% số lần thử, còn lên được 10% là tiến bộ vượt bậc (<Page n="34" />). Các số còn lại là giả định của bài này: tìm hiểu 4 tuần thì lên được 10%, tìm hiểu lâu mấy cũng không quá 15%, ý tưởng tốt thì chắc chắn đạt backtest, và 5% ý tưởng dở vẫn đạt nhờ may. Nếu phải mất hơn 4 tuần mới lên được 10% thì mức tốt nhất lùi về 6 hay 3 ý tưởng, còn thử hết 24 cái vẫn chỉ được 11%. Kết quả từng năm là số ngẫu nhiên, được chọn sẵn sao cho vài năm đầu không lệch xa tỷ lệ chung.</>}</p>
      {!p.unlocked && <p class="fine">{!da ? 'Bạn thử đủ ba mức số ý tưởng khác nhau thì sẽ sang phần sau.' : !p.play?.hieu ? 'Bạn đưa câu ấy cho bốn người lập trình để sang phần sau.' : 'Khi cả năm ô đều đo được, phần giải thích sẽ mở.'}</p>}
    </>
  );
}

const ANH = 'Khi thử hết 24, chỉ khoảng 9% số ý tưởng đạt backtest là tốt thật.';
export default function Bai11() {
  return (
    <LessonShell id={11}
      intro={
        <div class="prose">
          <p>Bạn nghỉ việc và có đủ tiền sống 48 tuần để tìm một <Term k="thuattoan">thuật toán</Term> dùng được. Mỗi lần <Term k="kiemthu">backtest</Term> tử tế mất 2 tuần.</p>
          <p>Trong sổ của bạn có 24 ý tưởng viết vội, kiểu như “thị trường tốt thì mua”. Nếu bỏ một tuần ra tìm hiểu kỹ một ý tưởng thì bạn mất một tuần để thử ý tưởng khác.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn chia 48 tuần thế nào?',
        options: [
          { id: 24, text: 'Thử hết 24 ý tưởng, thử nhiều thì kiểu gì cũng trúng' },
          { id: 16, text: 'Tìm hiểu mỗi ý tưởng 1 tuần rồi mới thử, được 16 cái' },
          { id: 8, text: 'Tìm hiểu mỗi ý tưởng 4 tuần, chỉ thử 8 cái' },
          { id: 1, text: 'Dồn cả năm vào ý tưởng mình tin nhất' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <TimYTuong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 24 && `Trong mô phỏng, thử hết 24 ý tưởng chỉ cho 11% cơ hội có một ý tưởng tốt, còn thử 8 thì được 57%. ${ANH} `}
            {g === 16 && `Trong mô phỏng, một tuần tìm hiểu đã đưa cơ hội từ 11% lên 28%, còn thử 8 ý tưởng thì được 57%. ${ANH} `}
            {g === 8 && `Trong mô phỏng, cách bạn chọn cho 57% cơ hội, gấp năm lần cách thử hết 24 ý tưởng. ${ANH} `}
            {g === 1 && 'Tìm hiểu kỹ tới đâu thì một ý tưởng vẫn có thể hỏng, nên trong mô phỏng bạn chỉ có 15% cơ hội. Nếu thử 8 ý tưởng thì được 57%. '}
            Con số là của mô phỏng, còn lời khuyên là của sách: xem kỹ ý tưởng rồi mới thử thì đỡ tốn công hơn (<Page n="36" />).
          </p>
          <p>Nghĩ ra một ý tưởng mất vài phút, nhưng tìm được ý tưởng tốt có khi mất nhiều năm. Người mới thất bại 99,5% số lần thử (<Page n="34" />).</p>
          <p>Ý tưởng phải viết được thành quy tắc: mã nào, lúc nào, loại lệnh, giá, khối lượng. Nếu chỉ có giá và khối lượng thì bạn chỉ làm được phân tích kỹ thuật (<Page n="34" />).</p>
          <p>Đừng chỉ làm <Term k="quantinh">price momentum</Term> vì nó dễ lập trình. Bạn nên chọn chiến lược hợp tính mình, vì người ngại rủi ro dễ mất bình tĩnh lúc lỗ rồi can thiệp vô ích (<Page n="35" />).</p>
          <p>Hai nguồn ý tưởng tốt là kinh nghiệm tự giao dịch, thứ mà theo sách rất khó thay thế, và những chiến lược công khai đã được chứng minh (<Page n="36" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Nếu chưa từng giao dịch thì bạn chưa có nguồn thứ nhất. Vì vậy desk này bắt đầu từ ba chiến lược công khai, còn paper trading và tài khoản nhỏ là nơi bạn tích lũy kinh nghiệm.</p>
          <GhiBan k="boNeu"><p>Ở bài sau bạn sẽ chọn giả thuyết cho desk của mình. Bạn nên ghi điều kiện bỏ cuộc ngay bây giờ, vì khi đã có lãi lỗ rồi thì rất khó quyết định cho khách quan.</p></GhiBan>
          <HienNay k="ban-khong" />
        </>
      }
    />
  );
}
