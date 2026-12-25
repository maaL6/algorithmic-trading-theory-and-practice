import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Term, Page, TableView } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { FAIR, LOADED, rollSeries, errorRate } from '../../sim/dice.js';
import { rng } from '../../core/rng.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import { num, signed, pct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';

const MAX = 10_000;
const STEPS = [1, 10, 100, 1000];
const LADDER = [3, 10, 30, 100, 300, 1000, 3000];

const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
function Die({ face }) {
  return (
    <svg class="die" viewBox="0 0 30 30" aria-hidden="true">
      <rect x="1" y="1" width="28" height="28" rx="5" />
      {PIPS[face].map((i) => <circle key={i} cx={7.5 + (i % 3) * 7.5} cy={7.5 + Math.floor(i / 3) * 7.5} r="2.6" />)}
    </svg>
  );
}

function waitText(n) {
  if (n < 21) return `${n} phiên`;
  if (n < 250) return `khoảng ${num(n / 21)} tháng`;
  return `khoảng ${num(n / 250, n < 2500 ? 1 : 0)} năm`;
}

const FRESH = { round: 1, n: 0, call: null, log: [] };
function DiceGame({ play, keep, unlock, unlocked, read }) {
  const { round, n, call, log } = { ...FRESH, ...play };
  const verdict = useRef(null);

  // Mỗi lượt một seed cố định: lượt 1 của bạn hôm nay giống hệt lượt 1 ngày mai.
  const game = useMemo(() => {
    const loaded = rng(round * 977)() < 0.5 ? 1 : 2;
    const roll = (k) => rollSeries(loaded === k ? LOADED : FAIR, MAX, round * 100 + k);
    const make = (rolls) => {
      const means = new Float64Array(MAX);
      let s = 0;
      rolls.forEach((x, i) => { s += x; means[i] = s / (i + 1); });
      return { rolls, means };
    };
    return { loaded, 1: make(roll(1)), 2: make(roll(2)) };
  }, [round]);

  const line = (k) => {
    if (!n) return [];
    const out = [];
    let i = 1;
    while (i < n) { out.push([i, game[k].means[i - 1]]); i = Math.max(i + 1, Math.round(i * 1.018)); }
    out.push([n, game[k].means[n - 1]]);
    return out;
  };
  const series = [
    { id: 1, name: 'Con 1', tone: 'white', points: line(1) },
    { id: 2, name: 'Con 2', tone: 'dash', points: line(2) },
  ];
  // Vừa bấm tung thì hai đường chạy tiếp từ chỗ cũ tới số lần mới, đi đều trên trục log.
  const denN = Math.exp(useTron(Math.log(Math.max(1, n)), `${round}/${n}`, 900));
  const right = call === game.loaded;
  const wrongPer1000 = n ? Math.round(errorRate(n) * 1000) : 0;

  const accuse = (k) => {
    keep({ ...FRESH, ...play, call: k, log: [...log, { n, right: k === game.loaded }] });
    unlock();
    setTimeout(() => verdict.current?.focus(), 0);
  };
  const again = () => keep({ round: round + 1, n: 0, call: null });

  const row = (k, name) => {
    const m = n ? game[k].means[n - 1] : null;
    const d = m === null ? 0 : m - 3.5;
    const tone = Math.abs(d) < 0.005 ? 'tc' : d > 0 ? 'up' : 'down';
    return (
      <tr>
        <th scope="row"><i class={`key ${k === 1 ? 'white' : 'dash'}`} />{name}</th>
        <td class="tc">{num(3.5, 2)}</td>
        <td class={m === null ? '' : tone}>{m === null ? 'chưa có' : num(m, 2)}</td>
        <td class={m === null ? '' : tone}>{m === null ? '' : signed(d, 2)}</td>
        <td class="last">{n > 0 && <span class="dice">{game[k].rolls.slice(Math.max(0, n - 5), n).map((f, i) => <Die key={`${n}-${i}`} face={f} />)}</span>}</td>
      </tr>
    );
  };

  return (
    <>
      <div class="lead">
        <h2>Con nào bị đổ chì?</h2>
        <p>Một trong hai con xúc xắc bị đổ chì, nên về lâu dài trung bình của nó là 3,7 thay vì 3,5. Bạn tung cả hai con bao nhiêu lần tùy ý, rồi chỉ ra con bị đổ chì. Hãy coi mỗi lần tung là một lệnh và mỗi <Term k="phien">phiên</Term> chỉ có một lệnh, nên muốn tung thêm thì phải chờ thêm.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Lượt {round}</h3><span>Đã tung {num(n)} lần{n > 0 && `, tương đương ${waitText(n)} giao dịch`}</span></div>
        <div class="table-scroll">
          <table class="quote">
            <caption class="sr">Trung bình của hai con xúc xắc so với mốc tham chiếu 3,5</caption>
            <thead><tr><th scope="col">Xúc xắc</th><th scope="col"><abbr title="Tham chiếu">TC</abbr></th><th scope="col">Trung bình</th><th scope="col">+/−</th><th scope="col">Mới ra</th></tr></thead>
            <tbody>{row(1, 'Con 1')}{row(2, 'Con 2')}</tbody>
          </table>
        </div>
        <figure class="solo">
        <figcaption>Trung bình của tất cả các lần tung tính tới lúc đó. Vạch vàng là <Term k="thamchieu">tham chiếu (TC)</Term>, ở đây là 3,5 của xúc xắc bình thường.</figcaption>
        <LineChart height={250} label={n ? `Trung bình sau ${num(n)} lần tung. Con 1: ${num(game[1].means[n - 1], 2)}, con 2: ${num(game[2].means[n - 1], 2)}.` : 'Biểu đồ trống vì chưa tung lần nào.'}
          series={series} den={denN < n - 0.5 ? denN : undefined} tipX={(v) => <em>Sau {num(v)} lần tung</em>}
          x={{ min: 1, max: MAX, log: true, ticks: [1, 10, 100, 1000, 10000], fmt: (v) => num(v), label: 'Số lần tung (mỗi vạch gấp 10)' }}
          y={{ min: 2, max: 5, ticks: [2, 3, 4, 5], fmt: (v) => num(v), tip: (v) => num(v, 2) }}
          refs={[3.5]} />
        </figure>
        <div class="controls">
          <div class="btn-row" role="group" aria-label="Tung thêm">
            {STEPS.map((k) => <button key={k} type="button" class="btn led" disabled={call !== null || n + k > MAX} onClick={() => keep({ ...FRESH, ...play, n: n + k })}>Tung {num(k)}</button>)}
          </div>
          <div class="btn-row" role="group" aria-label="Chỉ ra con bị đổ chì">
            <button type="button" class="btn led solid" disabled={!n || call !== null} onClick={() => accuse(1)}>Con 1 bị đổ chì</button>
            <button type="button" class="btn led solid" disabled={!n || call !== null} onClick={() => accuse(2)}>Con 2 bị đổ chì</button>
          </div>
        </div>
        {call !== null && (
          <div class="verdict" tabIndex={-1} ref={verdict}>
            <p><b>{right ? `Đúng rồi, con ${game.loaded} bị đổ chì.` : `Chưa đúng, con ${game.loaded} mới bị đổ chì.`}</b> Nếu 1.000 người cùng dừng ở {num(n)} lần tung và ai cũng chọn con có trung bình cao hơn, thì <b>{wrongPer1000 < 1 ? 'chưa tới 1' : `khoảng ${num(wrongPer1000)}`} người chọn nhầm</b>{right && wrongPer1000 >= 200 ? ', nên lần này bạn đúng cũng có phần nhờ may.' : '.'}</p>
            <ErrorLadder n={n} />
            <div class="actions">
              <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
              <button type="button" class="btn led" onClick={again}>Chơi lượt {round + 1}</button>
            </div>
            {log.length < 2 && <p class="hint">Hãy thử một lượt dừng thật sớm và một lượt tung tới hàng nghìn lần để so sánh.</p>}
          </div>
        )}
      </div>
      <p class="fine">Xúc xắc ở đây là mô phỏng, mỗi lượt có seed cố định nên chơi lại sẽ ra y hệt.{log.length > 0 && ` Bạn đã chơi ${log.length} lượt, trong đó ${log.filter((l) => l.right).length} lượt tìm đúng con bị đổ chì.`}</p>
      {!unlocked && <p class="fine">Khi bạn chỉ ra một con, phần giải thích sẽ mở.</p>}
    </>
  );
}

function ErrorLadder({ n }) {
  const list = LADDER.includes(n) ? LADDER : [...LADDER, n].sort((a, b) => a - b);
  return (
    <figure class="ladder">
      <figcaption>Trong 1.000 người, có bao nhiêu người chọn nhầm nếu dừng ở từng mốc</figcaption>
      {list.map((k) => {
        const e = errorRate(k), per = e * 1000;
        return (
          <div key={k} class={k === n ? 'you' : ''}>
            <span>{num(k)} lần{k === n && ' (bạn)'}</span>
            <i style={{ width: `${Math.max(0.4, e * 200)}%` }} />
            <b>{per < 0.5 ? 'dưới 1' : num(per)}</b>
          </div>
        );
      })}
      <TableView head={['Số lần tung', 'Tỷ lệ chọn nhầm']} rows={list.map((k) => [num(k), errorRate(k) < 0.0005 ? 'dưới 0,1%' : pct(errorRate(k), 1)])} />
    </figure>
  );
}

const SAY = { A: 'kết quả của A nhiều khả năng chỉ là ăn may', B: 'kết quả của B nhiều khả năng chỉ là ăn may', nhau: 'hai bên như nhau' };

export default function Lesson02() {
  return (
    <LessonShell id={2}
      intro={
        <div class="prose">
          <p>Bạn điều hành một desk giao dịch nhỏ, có một khoản vốn và để máy đặt lệnh thay người. Hôm nay có hai <Term k="thuattoan">thuật toán</Term> xin vốn, và dưới đây là kết quả giao dịch của chúng. Ở cả hai, một <Term k="lenh">lệnh</Term> thắng lãi bao nhiêu thì một lệnh thua cũng lỗ bấy nhiêu.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Thuật toán</th><th scope="col">Số lệnh</th><th scope="col">Thắng</th><th scope="col"><Term k="tylethang">Win rate</Term></th></tr></thead>
              <tbody>
                <tr><th scope="row">A</th><td>10</td><td>8</td><td class="up">80%</td></tr>
                <tr><th scope="row">B</th><td>1.000</td><td>540</td><td class="up">54%</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      slip={{
        title: 'Kết quả nào nhiều khả năng chỉ là ăn may?',
        options: [
          { id: 'A', text: 'Thuật toán A, thắng 8 trong 10 lệnh' },
          { id: 'B', text: 'Thuật toán B, thắng 540 trong 1.000 lệnh' },
          { id: 'nhau', text: 'Hai bên như nhau, vì đều thắng trên một nửa số lệnh' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DiceGame {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'A' && 'Bạn đoán đúng. '}
            {g === 'B' && 'Win rate 54% trông không ấn tượng, nhưng B mới đáng tin hơn. '}
            {g === 'nhau' && 'Thật ra hai bên khác nhau rất xa. '}
            Nếu để 1.000 đồng xu quyết định thay thuật toán, khoảng 55 đồng sẽ thắng từ 8/10 lệnh trở lên, nhưng chỉ khoảng 6 đồng thắng từ 540/1.000 lệnh trở lên.
          </p>
          <p>Đó là <Term k="luatsolon">luật số lớn</Term>: lặp lại đủ nhiều lần độc lập thì trung bình tiến dần về <Term k="kyvong">kỳ vọng</Term>, như con số 3,5 của xúc xắc (<Page n="5" />). Còn tung ba lần ra 6, 4, 5, trung bình là 5, thì chưa nói lên điều gì.</p>
          <p>Luật này chỉ dùng được khi mọi lệnh đều theo đúng một chiến lược. Bỏ một lệnh vì sợ hay gõ nhầm một giá là bạn không còn biết lỗi do chiến lược hay do mình (<Page n="6" />). Sách yêu cầu ít nhất 300 giao dịch mới tin kết quả <Term k="kiemthu">backtest</Term> (<Page n="19" />). Lợi thế càng mỏng thì càng cần nhiều hơn thế.</p>
          <p>Một lợi thế nữa là kỷ luật. Nhiều người biết quy tắc cắt lỗ 7% nhưng ít ai làm theo, còn máy thì luôn theo (<Page n="7" />). Máy cũng chia nhỏ lệnh lớn (<Page n="8" />) và canh <Term k="bangdien">bảng điện</Term> thay bạn (<Page n="9" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<p>Mức 300 lệnh cũng áp dụng cho chính thuật toán của bạn. Tới bước 4, nếu backtest có dưới 300 lệnh thì không đạt, dù <Term k="duongvon">equity curve</Term> đẹp tới đâu.</p>}
    />
  );
}
