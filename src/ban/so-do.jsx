import { useMemo, useState } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { STEPS } from '../data/steps.js';
import { chuongCua, lessonById, trang } from '../data/lessons.js';
import { BAI } from '../data/bai.js';
import { useBan } from './ban.jsx';
import { CHUA_RO } from './chu.js';
import { buocCho, TEN_BUOC, TRUONG } from './truong.js';
import { GIA_THUYET } from '../sim/ban.js';
import { bothDesks, GATES, RATES } from '../sim/sample-desks.js';
import { Spark } from '../ui/chart.jsx';
import { Rich, Term, plain } from '../ui/bits.jsx';
import { trangThaiTran } from '../core/tran.js';
import { num, pct, signedPct } from '../core/format.js';
import { EN } from '../core/lang.js';

// Sơ đồ chín bước ở trang Desk: thuật toán của người học đang ở đâu, và hai desk mẫu để so.
const CHU_TRAN = EN ? { thang: 'won', thua: 'lost', dang: 'in progress' } : { thang: 'đã thắng', thua: 'đã thua', dang: 'đang đánh' };
function LessonList({ ids, chuong }) {
  const { state } = useApp();
  const tran = chuong?.coBoss ? trangThaiTran(state.lessons[chuong.boss]) : '';
  return (
    <ul class="lesson-list">
      {ids.map((id) => {
        const l = lessonById[id], s = state.lessons[id];
        return (
          <li key={id}>
            <span class="n">{id}</span>
            {l.ready ? <a href={`#/bai/${id}`}>{l.name}</a> : <span>{l.name}</span>}
            <span class="st">{EN ? (s?.done ? 'done' : (s?.stage ?? 0) > 0 ? 'in progress' : '') : s?.done ? 'đã xong' : (s?.stage ?? 0) > 0 ? 'đang học' : ''}</span>
          </li>
        );
      })}
      {chuong?.coBoss && (
        <li>
          <span class="n">★</span>
          <a href={`#/boss/${chuong.boss.slice(5)}`}>{EN ? (tran === 'thua' ? 'Fight the boss again' : 'Boss fight') : tran === 'thua' ? 'Đánh lại trận boss' : 'Trận boss'}: {BAI[chuong.boss].ten}</a>
          <span class="st">{CHU_TRAN[tran]}</span>
        </li>
      )}
    </ul>
  );
}

const VIEWS = [
  { id: 'mine', name: EN ? 'Your desk' : 'Desk của bạn' },
  { id: 'stable', name: EN ? 'Sample: all nine steps' : 'Mẫu: đi hết 9 bước' },
  { id: 'over', name: EN ? 'Sample: fails at step 6' : 'Mẫu: hỏng ở bước 6' },
];

export function SoDo() {
  const { state } = useApp();
  const [view, setView] = useState('mine');
  const [open, setOpen] = useState(null);
  const both = useMemo(() => bothDesks(), []);
  const cua = useBan();
  // Bàn của người học, đổi về cùng dạng với hai bàn mẫu để dùng chung sơ đồ. Có quyết định ở bước 1–3 là đã có gì để hiện,
  // kể cả khi chưa chạy bước nào hoặc vừa quay về bước 1. cho: bước desk đang chờ người học.
  const mine = useMemo(() => (Object.values(CUA_BAN).some((k) => cua.desk[k] != null)
    ? { mine: true, failedAt: cua.kq.hong, cho: cua.kq.hong || cua.desk.toi >= 9 ? null : buocCho(cua.desk),
      stages: Object.fromEntries(Object.entries(cua.kq.buoc).map(([n, m]) => [n, { ...m, trades: m.lenh, perYear: m.nam, days: m.equity.length - 1 }])) } : null), [cua.kq, cua.desk]);
  const desk = view === 'mine' ? mine : both[view];
  const coSo = !!desk && Object.keys(desk.stages).length > 0; // đã có kết quả của ít nhất một bước
  const gt = GIA_THUYET[cua.desk.giaThuyet], lan = cua.desk.lanTruoc.length + 1;
  const range = useMemo(() => {
    let lo = Infinity, hi = -Infinity;
    if (!coSo) return [0, 1];
    for (const m of Object.values(desk.stages)) for (const v of m.equity) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    return [Math.log(lo), Math.log(hi)];
  }, [desk]);

  return (
    <section class="board map" aria-label={EN ? 'Map of the nine steps' : 'Sơ đồ 9 bước'}>
      <div class="map-head">
        <h2>{EN ? 'The nine steps of your algorithm' : 'Chín bước của thuật toán'}</h2>
        <div class="tabs" role="radiogroup" aria-label={EN ? 'Choose a desk to look at' : 'Chọn desk để xem'}>
          {VIEWS.map((v) => <label key={v.id} class={v.id === view ? 'on' : ''}><input type="radio" name="ban" checked={v.id === view} onChange={() => setView(v.id)} />{v.name}</label>)}
        </div>
        <p>
          {view === 'mine' && !gt && (EN ? <>Your desk has no algorithm yet. Each row below tells you which lesson asks you to decide. To see what a finished map looks like, open one of the samples.</>
            : <>Desk của bạn chưa có thuật toán. Mỗi dòng dưới đây ghi sẵn bạn sẽ quyết định ở bài nào. Muốn biết khi chạy xong trông ra sao, bạn mở thử một desk mẫu.</>)}
          {view === 'mine' && gt && <><b>{gt.ten}.</b> {lan > 1 && (EN ? `This is attempt ${lan}. ` : `Đây là lần thử thứ ${lan}. `)}{EN ? (cua.kq.hong ? `The algorithm failed at step ${cua.kq.hong}.` : mine.cho ? `Your desk is waiting for you at step ${mine.cho}${TEN_BUOC[mine.cho] ? `, ${TEN_BUOC[mine.cho]}` : ''}.` : `It has reached step ${cua.desk.toi}, ${TEN_BUOC[cua.desk.toi]}.`)
            : cua.kq.hong ? `Thuật toán không đạt ở bước ${cua.kq.hong}.` : mine.cho ? `Desk đang chờ bạn ở bước ${mine.cho}${TEN_BUOC[mine.cho] ? `, ${TEN_BUOC[mine.cho]}` : ''}.` : `Đã chạy tới bước ${cua.desk.toi}, ${TEN_BUOC[cua.desk.toi]}.`}</>}
          {view === 'stable' && (EN ? <>This sample desk trades price momentum. In step 5 it tuned a single pair of parameters, a {both.stable.tuned.N}-day average and a {pct(both.stable.tuned.alpha, 2)} threshold, and picked it because the pairs around it do well too. It makes it through all nine steps.</>
            : <>Desk mẫu này chạy một thuật toán price momentum. Ở bước 5 nó chỉ tối ưu một cặp tham số (trung bình {both.stable.tuned.N} phiên, ngưỡng {pct(both.stable.tuned.alpha, 2)}), chọn vì các cặp xung quanh cũng tốt. Nó đi được hết chín bước.</>)}
          {view === 'over' && (EN ? <>Same market, same idea, but this desk went too far in step 5: every weekday and every market regime got its own pair of parameters, each taken from the highest peak. Step 5 looks superb, then step 6 fails on data the algorithm had never seen. That is <Term k="quakhop">overfitting</Term>.</>
            : <>Cùng thị trường và cùng ý tưởng, nhưng ở bước 5 desk này cho mỗi thứ trong tuần và mỗi market regime một cặp tham số riêng, cặp nào cũng lấy đỉnh cao nhất. Kết quả bước 5 rất đẹp, rồi hỏng ngay ở bước 6 khi gặp dữ liệu chưa từng thấy. Đó là <Term k="quakhop">overfitting</Term>.</>)}
        </p>
        <p class="chu-giai"><i class="node gate" aria-hidden="true" />{EN ? 'A diamond is a test. If the algorithm fails there, it goes back to step 1. Click any step for details.' : 'Hình thoi là bước kiểm tra, không đạt thì quay về bước 1. Bấm vào một bước để xem chi tiết.'}</p>
      </div>
      {coSo && (
        <div class="row cols" aria-hidden="true"><span /><span>{EN ? 'Step' : 'Bước'}</span><span>Equity curve</span><span>Return</span><span>Max drawdown</span><span>{EN ? 'Trades' : 'Số lệnh'}</span></div>
      )}
      <ol class={`steps ${coSo ? 'filled' : ''}`} key={view}>
        {STEPS.map((s) => <Step key={s.n} s={s} desk={desk} coSo={coSo} range={range} open={open === s.n} onToggle={() => setOpen(open === s.n ? null : s.n)} leverage={state.desk.leverage} banToi={cua.desk} cuaMinh={view === 'mine'} />)}
      </ol>
      {view === 'mine' && coSo && <p class="board-note">{GHI_RETURN} {EN ? 'Prices are simulated. Steps 4 to 7 deduct the costs you assumed, steps 8 and 9 the real ones. The market was picked so that your hypothesis has a small edge. All equity curves share one log scale.'
        : 'Giá là giá mô phỏng. Bước 4 tới bước 7 trừ chi phí theo mức bạn giả định, bước 8 và 9 trừ chi phí thật. Thị trường được chọn sẵn để giả thuyết của bạn có một lợi thế nhỏ. Các equity curve dùng chung một thang log.'}</p>}
      {desk && view !== 'mine' && (EN ? (
        <p class="board-note">
          {GHI_RETURN} Prices are simulated, with 0.06% cost deducted per trade and no leverage. The equity curves of one desk share a log scale, and the yellow line is the starting capital.
          This market was picked because it shows the difference clearly. Across {RATES.markets} simulated markets, the overfitted desk failed step 6 in {RATES.over} and the well-tuned one in {RATES.stable}. An overfitted algorithm promises more than it can keep.
          The gap in actual out-of-sample return is smaller, about {pct(RATES.overYear)} against {pct(RATES.stableYear)} a year on average.
        </p>
      ) : (
        <p class="board-note">
          {GHI_RETURN} Giá là giá mô phỏng, đã trừ phí 0,06% mỗi lệnh, không dùng leverage. Các equity curve của một desk dùng chung một thang log, vạch vàng là vốn ban đầu.
          Thị trường này được chọn sẵn cho dễ thấy khác biệt. Thử trên {RATES.markets} thị trường mô phỏng, desk bị overfit không đạt bước 6 ở {RATES.over} thị trường, còn desk tối ưu vừa phải là {RATES.stable}. Thuật toán overfit thường hứa hẹn nhiều hơn mức nó giữ được.
          Nếu chỉ tính lãi out-of-sample thì hai bên chênh nhau ít hơn, trung bình khoảng {pct(RATES.overYear)} và {pct(RATES.stableYear)} mỗi năm.
        </p>
      ))}
    </section>
  );
}

const CUA_BAN = { 1: 'giaThuyet', 2: 'doTre', 3: 'loi' };
// Hai bước quá ngắn để quy ra một năm: 63 và 42 phiên.
const NGAN = [7, 8];
const GHI_RETURN = EN ? 'Returns are per year, except in steps 7 and 8. Those are too short for that, so you see the total.' : 'Return tính theo năm. Riêng bước 7 và 8 chỉ có vài chục phiên, quá ngắn để quy ra một năm, nên ghi return của cả bước.';
function Step({ s, desk, coSo, range, open, onToggle, leverage, banToi, cuaMinh }) {
  const m = desk?.stages[s.n], k = CUA_BAN[s.n];
  const failed = desk?.failedAt === s.n;
  const beyond = desk?.failedAt && s.n > desk.failedAt;
  const chua = desk?.mine && !beyond && s.n > 3 && !m; // bước bàn mình chưa chạy tới
  const co = desk?.mine && k && banToi[k] != null;
  // Qua được mà chưa phải là đạt: paper trading lỗ, hoặc giao dịch thật bị dừng giữa chừng.
  const chuaChac = m && !failed && ((s.n === 7 && m.ret <= 0) || (s.n === 9 && m.dungTai != null));
  const status = !desk || chua || (desk.mine && k && !co) ? 'idle' : beyond ? 'off' : failed ? 'fail' : chuaChac ? 'ngo' : 'pass';
  const railHot = desk?.failedAt && s.n <= desk.failedAt;
  const here = desk ? desk.cho === s.n : cuaMinh && s.n === 1; // bước desk đang chờ người học
  const tone = m && (m.ret > 0 ? 'up' : 'down');
  const shape = s.n === 1 ? 'pill' : s.gate ? 'gate' : 'box';
  const dangCho = here && (EN ? ' Your desk is waiting here.' : ' Desk đang chờ bạn ở bước này.');
  return (
    <li class={`step ${status} ${railHot ? 'hot' : ''} ${here ? 'here' : ''}`}>
      <button type="button" class="row" aria-expanded={open} aria-current={here ? 'step' : undefined} onClick={onToggle}>
        <span class="flow" aria-hidden="true"><i class="spine" /><i class="rail" />{s.gate && <i class="link" />}{s.n === 1 && <i class="into" />}<span class={`node ${shape}`}><b>{s.n}</b></span></span>
        <span class={coSo && !m ? 'step-name full' : 'step-name'}><b>{s.name} <small>{EN ? 'Chapter' : 'Chương'} {s.chapter}</small></b>
          {(!desk || chua || (!coSo && !co)) && <span>{plain(s.decide)}{dangCho}</span>}
          {m && s.gate && <span class="word">{chuKetQua(m, failed, chuaChac)}</span>}
          {desk && !s.gate && !beyond && !chua && (coSo || co) && <span class="word">{!desk.mine ? SAMPLE[s.n] : m ? chuBuoc9(m, leverage) : co ? `${TRUONG[k].ten}: ${TRUONG[k].hien(banToi[k])}` : EN ? 'Nothing decided here yet' : 'Bạn chưa quyết định gì ở bước này'}{co && dangCho && <>.{dangCho}</>}</span>}
          {beyond && <span class="word">{EN ? 'Never got here' : 'Chưa chạy tới'}</span>}
        </span>
        {!coSo && <span class="count">{s.n === 9 && leverage ? <em>{EN ? `Planned leverage ${num(leverage, 2)}x` : `Leverage dự định ${num(leverage, 2)} lần`}</em> : null}{chonO(s.n)}</span>}
        {m && (
          <>
              <span class="cell sp"><Spark values={m.equity} lo={range[0]} hi={range[1]} tone={tone} order={s.n - 4} label={`${EN ? 'Equity curve, step' : 'Equity curve bước'} ${s.n}`} /></span>
              <span class={`cell v ${tone}`}><small>Return</small>{signedPct(NGAN.includes(s.n) || m.dungTai != null ? m.ret : m.perYear, 1)}<em>{EN ? (m.dungTai != null ? 'until stopped' : NGAN.includes(s.n) ? 'in total' : 'a year') : m.dungTai != null ? 'tới lúc dừng' : NGAN.includes(s.n) ? 'cả bước' : 'mỗi năm'}</em></span>
              <span class="cell v"><small>Max drawdown</small>−{pct(m.mdd, 1)}</span>
              <span class="cell v"><small>{EN ? 'Trades' : 'Số lệnh'}</small>{num(m.trades)}<em>{num(m.dungTai ?? m.days)} {EN ? 'sessions' : 'phiên'}</em></span>
          </>
        )}
      </button>
      {open && (
        <div class="step-more">
          <div>
            {desk && !desk.mine && s.gate && <p><b>{EN ? 'What the sample desk has to meet:' : 'Tiêu chí của desk mẫu:'}</b> <Rich text={GATES[s.n].text} />.</p>}
            {desk && <p><Rich text={s.decide} /></p>}
            <p><Rich text={s.later} /></p>
            <p class="fine">{EN ? `Book ${trang(s.pages)}, taught in chapter ${s.chapter}.` : `Sách ${trang(s.pages)}, học ở chương ${s.chapter}.`}</p>
          </div>
          <LessonList ids={s.lessons} chuong={STEPS.filter((x) => x.chapter === s.chapter).at(-1) === s ? chuongCua(s.chapter) : null} />
        </div>
      )}
    </li>
  );
}

// Bước này cần quyết định nào, và bài nào sẽ hỏi. Chỉ kể những quyết định làm đổi kết quả chạy.
const chonO = (n) => {
  const ds = [...new Set(Object.values(TRUONG).filter((f) => f.tac && f.buoc === n).map((f) => f.bai))].sort((a, b) => a - b);
  if (!ds.length) return EN ? 'Nothing to decide' : 'Không phải chọn gì';
  return EN ? `Decide in ${ds.length > 1 ? 'lessons' : 'lesson'} ${ds.join(' and ')}` : `Chọn ở bài ${ds.join(' và ')}`;
};
const chuKetQua = (m, failed, chuaChac) => {
  if (failed) return EN ? '✕ Failed, back to step 1' : '✕ Không đạt, quay về bước 1';
  if (chuaChac) return EN ? `? ${CHUA_RO}. It lost money, though not enough to be stopped` : `? ${CHUA_RO}: bước này lỗ, dù chưa tới mức phải dừng`;
  if (m.ret < 0) return EN ? '✓ A loss within limits, carry on' : '✓ Lỗ trong mức cho phép, đi tiếp';
  return EN ? '✓ Passed, carry on' : '✓ Đạt, đi tiếp';
};
const chuBuoc9 = (m, vay) => {
  if (m.dungTai != null) return EN ? `Stopped on day ${m.dungTai}` : `Dừng ở phiên ${m.dungTai}`;
  const lan = vay && vay !== 1 ? num(vay, 2) : null;
  return EN ? `Ran the full year, 250 days${lan ? `, at ${lan}x leverage` : ''}` : `Chạy đủ một năm, 250 phiên${lan ? `, leverage ${lan} lần` : ''}`;
};
const SAMPLE = EN ? {
  1: 'Once price has clearly moved to one side, it tends to keep going',
  2: '1,885 simulated days, the first 1,530 of them in the past',
  3: 'Simulated data is clean to begin with, so there is nothing to fix',
  9: 'One year, 250 days',
} : {
  1: 'Giá đã lệch hẳn về một phía thì thường đi tiếp về phía đó',
  2: '1.885 phiên mô phỏng, trong đó 1.530 phiên đầu là quá khứ',
  3: 'Dữ liệu mô phỏng vốn đã sạch nên không phải sửa gì',
  9: 'Một năm, 250 phiên',
};
