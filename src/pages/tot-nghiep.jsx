import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { EN } from '../core/lang.js';
import { STEPS } from '../data/steps.js';
import { conLai } from '../core/con-lai.js';
import { CACH, CAN_DE, diemThi, loiPhe, tenCach, TOI_THIEU, VIET } from '../data/tot-nghiep.js';
import { chamDe, chayThi, DE, deCua, duGiaThuyet, quaNgoai, SO_LAI, tachCach } from '../sim/thi.js';
import { GIA_THUYET } from '../sim/ban.js';
import { TRUONG } from '../ban/truong.js';
import { Segments } from '../ui/dieu-khien.jsx';
import { LineChart } from '../ui/chart.jsx';
import { Page, Stat, TableView, Term } from '../ui/bits.jsx';
import { num, pct, signedPct } from '../core/format.js';

// Một đề coi là làm đúng khi quyết định cuối khớp với tiêu chí đã đặt trước, bất kể năm sau lãi hay lỗ.
// Chấm một lần lúc quyết rồi lưu lại, để mở trang không phải chạy lại cả bốn thị trường.
const ketQua = (d) => (d?.quyet ? d.dung : null);

const GACH = { listStyle: 'disc', padding: '8px 0 8px 1.2em', maxWidth: '72ch' };

export default function TotNghiep() {
  const { state, setState } = useApp();
  const thi = state.thi, diem = diemThi(thi), con = conLai(state);
  const datViet = (n, v) => setState((s) => ({ ...s, thi: { ...s.thi, viet: { ...s.thi.viet, [n]: { ...s.thi.viet[n], ...v } } } }));
  const [mo, setMo] = useState(() => STEPS.find((s) => (thi.viet[s.n]?.y ?? []).filter(Boolean).length < 2)?.n ?? 0);
  const [de, setDe] = useState(() => Math.max(0, DE.findIndex((_, k) => !thi.de[k]?.quyet)));
  const datDe = (k, v) => setState((s) => ({ ...s, thi: { ...s.thi, de: { ...s.thi.de, [k]: v } } }));
  return (
    <div class="page rong thi">
      <h1>{EN ? 'Final project: explain it, then run it' : 'Cuối khóa: tự giải thích, tự chạy'}</h1>
      <p>{EN ? 'There are two parts. First you explain the nine steps in your own words. Then you run them on four unknown markets, and nobody tells you what is in there.'
        : 'Bài này có hai phần. Đầu tiên bạn kể lại chín bước bằng lời của mình, sau đó chạy cả quy trình trên bốn thị trường lạ mà không ai nói trước ở đó có gì.'}</p>
      <p>{EN ? 'You finish when each of the nine steps covers at least two of its three main points, and at least three of the four markets are decided by the criteria, including one that you chose to run.'
        : 'Bạn hoàn thành khi cả chín bước đều nói tới ít nhất hai trong ba ý chính, và có ít nhất ba trong bốn thị trường được quyết định đúng tiêu chí, trong đó có một nơi bạn cho chạy.'}</p>
      <p role="status"><b>{diem.xong ? (EN ? `You have finished the ${con.het ? 'course' : 'final project'}.` : `Bạn đã hoàn thành ${con.het ? 'khóa học' : 'bài cuối khóa'}.`) : EN ? `Done so far: ${diem.viet} of 9 steps and ${diem.de} of 4 markets.` : `Đã đạt ${diem.viet}/9 bước và ${diem.de}/4 thị trường.`}</b>{diem.xong && con.het && (EN ? ' From here you can take an idea of your own through all nine steps.' : ' Từ đây bạn có thể tự đưa một ý tưởng của mình đi hết chín bước.')}{diem.xong && !con.het && <ConLai con={con} />}{diem.de >= CAN_DE && !diem.chay && (EN ? ' You still need one market that you chose to run and that met the criteria.' : ' Bạn còn thiếu một thị trường mà bạn cho chạy và quyết định đó đúng tiêu chí.')}</p>
      <section>
        <h2>{EN ? 'Part one: explain the nine steps' : 'Phần một: kể lại chín bước'}</h2>
        <p>{EN ? 'Write as if you were explaining it to a friend. Once you have written something, you can see the main points and check your answer against them. Nobody grades this part for you. Tick a point only if you can show which of your sentences says it: different words are fine, a different meaning is not.'
          : 'Bạn cứ viết như đang giải thích cho một người bạn. Viết xong mới xem được các ý chính để tự đối chiếu. Phần này không ai chấm hộ bạn. Chỉ đánh dấu một ý khi bạn chỉ ra được câu nào của mình nói điều đó: khác chữ thì được, khác nghĩa thì không.'}</p>
        <ol class="ke-buoc">
          {STEPS.map((s) => <MotBuoc key={s.n} s={s} v={thi.viet[s.n]} dat={(v) => datViet(s.n, v)} mo={mo === s.n} bam={() => setMo(mo === s.n ? 0 : s.n)} tiep={s.n < 9 ? () => { setMo(s.n + 1); requestAnimationFrame(() => document.getElementById(`viet-${s.n + 1}`)?.focus()); } : null} />)}
        </ol>
      </section>
      <section>
        <h2>{EN ? 'Part two: four unknown markets' : 'Phần hai: bốn thị trường lạ'}</h2>
        <p>{EN ? 'Prices here are simulated, and this site picked the four markets. Some suit one or two of the three hypotheses, and in some of them no hypothesis has an edge. The criteria are set in advance and are the same for all four:'
          : 'Giá ở đây là mô phỏng, và web đã chọn sẵn bốn thị trường. Có nơi hợp với một hay hai trong ba giả thuyết, có nơi không giả thuyết nào có lợi thế. Tiêu chí được đặt trước và giống nhau cho cả bốn:'}</p>
        {EN ? (
          <ul style={GACH}>
            <li><Term k="trongmau">In-sample</Term>, the algorithm must be profitable after a cost of 0.95 <Term k="diem">points</Term> per <Term k="vonggiaodich">round trip</Term>, with at least 300 trades.</li>
            <li>Open the out-of-sample data only for an approach that has passed in-sample. Once it is open, you can’t switch to another approach.</li>
            <li>Run it if the yearly out-of-sample return is at least half of the in-sample one. If it is less, drop it.</li>
            <li>You may drop a market without opening the data only after trying all three hypotheses, with none of them passing in-sample.</li>
          </ul>
        ) : (
          <ul style={GACH}>
            <li>Khi chạy <Term k="trongmau">in-sample</Term>, thuật toán phải có lãi sau khi trừ 0,95 <Term k="diem">điểm</Term> cho mỗi <Term k="vonggiaodich">round trip</Term>, và có ít nhất 300 lệnh.</li>
            <li>Chỉ mở phần out-of-sample cho một cách đã đạt in-sample. Mở rồi thì không đổi sang cách khác được.</li>
            <li>Cho chạy khi return mỗi năm out-of-sample còn ít nhất một nửa mức in-sample. Thấp hơn thì bỏ.</li>
            <li>Muốn bỏ mà không mở thì bạn phải thử đủ ba giả thuyết, và không cách nào đạt in-sample.</li>
          </ul>
        )}
        {EN ? <p>Your decision is graded on these four rules, not on what happens the following year. The 300-trade minimum comes from the book (<Page n="17" />), and the one-half rule is this site’s. To keep it short, the exercise jumps from step 6 straight to a year of real trading. In real life, steps 7 and 8 come in between. If you get a market wrong, you can try again on a new one.</p>
          : <p>Quyết định của bạn được chấm theo bốn điều này, không theo lãi lỗ của năm sau. Mốc 300 lệnh lấy từ sách (<Page n="19" />), còn mốc một nửa do web đặt ra. Để cho ngắn, bài này nhảy thẳng từ bước 6 sang một năm giao dịch thật. Ngoài đời còn bước 7 và bước 8 ở giữa. Nơi nào quyết định sai thì bạn được làm lại trên một thị trường mới.</p>}
        <Segments label={EN ? 'Choose a market' : 'Chọn thị trường'} value={de} onChange={setDe} options={DE.map((d, k) => { const c = ketQua(thi.de[k]); return { v: k, ten: `${d.ten.slice(-1)}${c === null ? '' : c ? ' ✓' : ' ✕'}` }; })} />
        <MotDe key={de} k={de} v={thi.de[de]} dat={(v) => datDe(de, v)} canChay={diem.de >= CAN_DE && !diem.chay} />
      </section>
    </div>
  );
}

function ConLai({ con: { bai, boss, desk } }) {
  const ds = (EN ? [bai && `${bai} ${bai === 1 ? 'lesson' : 'lessons'}`, boss && `${boss} boss ${boss === 1 ? 'fight' : 'fights'}`] : [bai && `${bai} bài học`, boss && `${boss} trận boss`]).filter(Boolean);
  return EN ? <>{ds.length > 0 && <> You still have <a href="#/">{ds.join(' and ')}</a> to go.</>}{desk && <> Your own algorithm hasn’t been through all nine steps on the <a href="#/ban">Desk page</a> yet.</>}</>
    : <>{ds.length > 0 && <> Bạn còn <a href="#/">{ds.join(' và ')}</a>.</>}{desk && <> Thuật toán của riêng bạn ở <a href="#/ban">trang Desk</a> {ds.length > 0 && 'cũng '}chưa đi hết chín bước.</>}</>;
}

function MotBuoc({ s, v, dat, mo, bam, tiep }) {
  const { hoi, y, tu } = VIET[s.n], chu = v?.chu ?? '', cham = !!v?.y, thieuChu = TOI_THIEU - chu.trim().length;
  const co = (v?.y ?? []).filter(Boolean).length;
  return (
    <li class={co >= 2 ? 'dat' : undefined}>
      <h3><button type="button" aria-expanded={mo} onClick={bam}><span>{s.n}. {s.name}</span><span>{cham ? EN ? `${co} of 3 points` : `${co}/3 ý` : chu.trim() ? (EN ? 'in progress' : 'đang viết') : EN ? 'not started' : 'chưa viết'}</span></button></h3>
      {mo && (
        <div class="mot-buoc">
          <label for={`viet-${s.n}`}>{hoi}</label>
          <textarea id={`viet-${s.n}`} class="o-chu" rows={5} maxLength={2000} value={chu} onInput={(e) => dat({ chu: e.currentTarget.value })} />
          {!cham && <div class="actions"><button type="button" class="btn" disabled={thieuChu > 0} onClick={() => dat({ y: [false, false, false] })}>{EN ? 'Compare with the three main points' : 'So với ba ý chính'}</button>{thieuChu > 0 && <span class="fine">{EN ? `Write at least ${thieuChu} more ${thieuChu === 1 ? 'character' : 'characters'}.` : `Viết thêm ít nhất ${thieuChu} ký tự.`}</span>}</div>}
          {cham && (
            <>
              <fieldset class="y-chinh">
                <legend>{EN ? 'Which points did you cover?' : 'Bạn đã nói tới ý nào?'}</legend>
                {y.map(([t, trang, them], i) => <label key={t} class="choice"><input type="checkbox" checked={v.y[i]} onChange={() => dat({ y: v.y.map((x, j) => (j === i ? !x : x)) })} /><span>{t}. <span class="fine">{trang ? <>{EN ? 'Book' : 'Sách'}{'\u00a0'}<Page n={trang} /></> : ''}{them && `${trang ? ', ' : ''}${them}`}</span></span></label>)}
              </fieldset>
              <div class="actions fine"><span>{EN ? 'Forgot a term? Click it:' : 'Quên thuật ngữ nào thì bấm vào đó:'}</span>{tu.map((k) => <Term key={k} k={k} />)}</div>
              {co < 2 ? <p class="fine">{EN ? 'If a point is missing, add it above in your own words before you tick it.' : 'Nếu thiếu ý nào, bạn hãy viết thêm vào đoạn trên bằng lời của mình rồi mới đánh dấu.'}</p> : tiep && <div class="actions"><button type="button" class="btn" onClick={tiep}>{EN ? `Go to step ${s.n + 1}` : `Sang bước ${s.n + 1}`}</button></div>}
            </>
          )}
        </div>
      )}
    </li>
  );
}

const Y_CACH = Object.fromEntries(TRUONG.chinh.options.map((o) => [o.v, `${o.ten}. ${o.y}`]));
const RONG = { gt: 'quan-tinh', chinh: 'vung', do: [], mo: false };
function MotDe({ k, v, dat, canChay }) {
  const d = v ?? RONG, lan = d.lan ?? 0, de = deCua(k, lan), thu = (x) => chayThi(k, ...tachCach(x), de), khoa = `${d.gt}/${d.chinh}`, daDo = d.do.includes(khoa), chot = d.mo || !!d.quyet;
  const r = daDo ? thu(khoa) : null, dung = ketQua(d), du = duGiaThuyet(d.do);
  const doi = (p) => dat({ ...d, ...p });
  // Sang thị trường mới thì đưa người học lên đầu bảng, vì nút nằm ở cuối.
  const dau = useRef(null), lanCu = useRef(lan);
  useEffect(() => { if (lan !== lanCu.current) { lanCu.current = lan; dau.current?.focus(); } }, [lan]);
  const quyet = (q) => doi({ quyet: q, dung: chamDe(k, { ...d, quyet: q }) });
  return (
    <section class="board mot-de" aria-label={de.ten}>
      <div class="board-head"><h3 ref={dau} tabIndex={-1}>{de.ten}{lan > 0 && (EN ? `, attempt ${lan + 1}` : `, lần ${lan + 1}`)}</h3><span>{EN ? `Simulated prices, ${d.do.length} ${d.do.length === 1 ? 'approach' : 'approaches'} tried` : `Giá mô phỏng, đã thử ${d.do.length} cách`}</span></div>
      <Segments label={EN ? 'Hypothesis' : 'Giả thuyết'} value={d.gt} disabled={chot} onChange={(gt) => doi({ gt })} options={Object.entries(GIA_THUYET).map(([id, g]) => ({ v: id, ten: g.ten }))} />
      {!chot && <p class="hint">{GIA_THUYET[d.gt].y}</p>}
      <Segments label={EN ? 'How to pick the parameter pair' : 'Cách chọn cặp tham số'} value={d.chinh} disabled={chot} onChange={(chinh) => doi({ chinh })} options={Object.entries(CACH).map(([id, ten]) => ({ v: id, ten }))} />
      {!chot && <p class="hint">{Y_CACH[d.chinh]} {EN ? `Each pair consists of ${GIA_THUYET[d.gt].so[0]}, and ${GIA_THUYET[d.gt].so[1]}.` : `Mỗi cặp gồm ${GIA_THUYET[d.gt].so[0]}, và ${GIA_THUYET[d.gt].so[1]}.`}</p>}
      {!daDo && !d.quyet && <button type="button" class="btn led solid" onClick={() => doi({ do: [...d.do, khoa] })}>{EN ? 'Backtest this in-sample' : 'Chạy backtest in-sample'}</button>}
      {r && <>
        <div class="stats">
          <Stat label={EN ? 'In-sample, per year' : 'In-sample, mỗi năm'} value={signedPct(r.trong.nam, 1)} tone={r.trong.nam > 0 ? 'up' : 'down'} note={EN ? `${num(r.trong.lenh)} trades` : `${num(r.trong.lenh)} lệnh`} />
          <Stat label="Max drawdown" value={`−${pct(r.trong.mdd, 1)}`} tone="down" note="in-sample" />
          <Stat label={EN ? 'Out-of-sample, per year' : 'Out-of-sample, mỗi năm'} value={d.mo ? signedPct(r.ngoai.nam, 1) : EN ? 'not opened' : 'chưa mở'} tone={d.mo ? (r.ngoai.nam > 0 ? 'up' : 'down') : ''} note={!d.mo ? (EN ? 'can be opened once' : 'chỉ mở được một lần') : !d.quyet ? (EN ? 'just opened' : 'vừa mở') : quaNgoai(r) ? (EN ? 'at least half of in-sample' : 'còn ít nhất một nửa') : r.ngoai.nam <= 0 ? (EN ? 'a loss' : 'đang lỗ') : EN ? 'less than half of in-sample' : 'chưa bằng nửa mức in-sample'} />
          <Stat label={EN ? 'One year of real trading' : 'Một năm giao dịch thật'} value={d.quyet ? signedPct(r.that.nam, 1) : EN ? 'unknown' : 'chưa biết'} tone={d.quyet ? (r.that.nam > 0 ? 'up' : 'down') : ''} note={d.quyet === 'bo' ? (EN ? 'if you had run it' : 'nếu bạn đã cho chạy') : undefined} />
        </div>
        {!d.quyet && <div class="actions">
          {!d.mo && <button type="button" class="btn led" onClick={() => doi({ mo: true })}>{EN ? 'Open the out-of-sample data with this' : 'Mở phần out-of-sample với cách này'}</button>}
          {d.mo && <button type="button" class="btn led" onClick={() => quyet('chay')}>{EN ? 'Run it for real' : 'Đưa vào giao dịch thật'}</button>}
          <button type="button" class="btn led" disabled={!d.mo && !du} onClick={() => quyet('bo')}>{EN ? 'Drop it, don’t trade this market' : 'Bỏ, không chạy ở thị trường này'}</button>
        </div>}
        {!chot && !du && <p class="hint">{EN ? 'You can drop this market only after trying all three hypotheses in-sample.' : 'Bạn cần thử đủ ba giả thuyết in-sample rồi mới bỏ được.'}</p>}
      </>}
      {!d.quyet && d.do.length > 1 && <TableView title={EN ? `Show the ${d.do.length} approaches you tried in-sample` : `Xem lại ${d.do.length} cách đã thử in-sample`} head={EN ? ['Approach', 'Per year', 'Trades'] : ['Cách', 'Mỗi năm', 'Lệnh']} rows={d.do.map((x) => { const t = thu(x).trong; return [tenCach(x), signedPct(t.nam, 1), num(t.lenh)]; })} />}
      {d.quyet && r && <>
        <figure class="solo"><figcaption>{EN ? `Capital over one year ${d.quyet === 'bo' ? 'if you had run it' : 'of real trading'}, starting from 100. The yellow line is the starting capital.` : `Vốn trong một năm ${d.quyet === 'bo' ? 'nếu bạn đã cho chạy' : 'giao dịch thật'}, bắt đầu từ 100. Vạch vàng là vốn ban đầu.`}</figcaption>
          <LineChart height={190} label={`${EN ? 'Capital after one year' : 'Vốn sau một năm'}: ${num(100 * (1 + r.that.ret))}`} series={[{ id: 'v', name: EN ? 'capital' : 'vốn', tone: r.that.ret > 0 ? 'up' : 'down', points: r.that.equity.map((x, i) => [i, x * 100]) }]} tipX={(x) => <em>{EN ? 'Session' : 'Phiên'} {num(x)}</em>}
            x={{ min: 0, max: 250, ticks: [0, 50, 100, 150, 200, 250], fmt: (x) => num(x), label: EN ? 'Session' : 'Phiên' }} y={truc(r.that.equity)} refs={[100]} />
        </figure>
        <p class="verdict"><b>{dung ? (EN ? '✓ By the book.' : '✓ Đúng quy trình.') : EN ? '✕ Against the criteria.' : '✕ Trái với tiêu chí đã đặt.'}</b> {loiPhe(k, d, dung)}</p>
        {(!dung || canChay) && lan < SO_LAI && <>
          <p class="hint">{EN ? 'You now know how this market turned out, so it can’t test you again. The next one has new prices, and the answer may be different.' : 'Bạn đã biết kết quả của thị trường này nên không thể dùng nó để thử lại. Thị trường mới có giá khác, và đáp án cũng có thể khác.'}</p>
          <div class="actions"><button type="button" class="btn led" onClick={() => dat({ ...RONG, lan: lan + 1 })}>{EN ? 'Try a new market' : 'Thử thị trường mới'}</button></div>
        </>}
      </>}
    </section>
  );
}
function truc(eq) {
  const lo = Math.min(...eq) * 100, hi = Math.max(...eq) * 100, buoc = [5, 10, 20, 50].find((s) => (hi - lo) / s <= 5) ?? 100, ticks = [];
  for (let t = Math.floor(lo / buoc) * buoc; t <= hi + buoc * 0.6; t += buoc) ticks.push(t);
  return { min: Math.min(lo, ticks[0]), max: Math.max(hi, ticks[ticks.length - 1]), ticks, fmt: (x) => num(x), tip: (x) => num(x, 1) };
}
