import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { baiCua, chuongCua, CHUONG, DUONG, lessonById } from '../data/lessons.js';
import { canOn, cayCua, keTiep, laNhanh, NHANH, tienDoChung, tienDoChuong, trangThaiBai } from '../data/lo-trinh.js';
import { BAI } from '../data/bai.js';
import { useBan } from '../ban/ban.jsx';
import { buocCho } from '../ban/truong.js';
import { GIA_THUYET } from '../sim/ban.js';
import { dueCards } from '../core/srs.js';
import { planFor } from '../core/plan.js';
import { conLai } from '../core/con-lai.js';
import { trangThaiTran } from '../core/tran.js';
import { diemThi } from '../data/tot-nghiep.js';
import { MINUTES } from '../core/state.js';
import { num } from '../core/format.js';
import { EN } from '../core/lang.js';

// Bài và trận boss theo thứ tự học, kèm đường dẫn và tên hiện ra. so: số chương của trận boss.
const MUC = DUONG.map((id) => (id.startsWith('boss-')
  ? { id, ready: true, minutes: BAI[id].phut, href: `#/boss/${id.slice(5)}`, so: CHUONG[+id.slice(5) - 1].so, ten: BAI[id].ten }
  : { id, ready: true, minutes: lessonById[id].minutes, href: `#/bai/${id}`, ten: lessonById[id].name }));
const mucCua = Object.fromEntries(MUC.map((m) => [m.id, m]));

function Today() {
  const { state, setDesk, today } = useApp();
  const minutes = state.desk.minutes ?? 10;
  const due = dueCards(state.cards, today).length;
  const done = Object.fromEntries(Object.entries(state.lessons).map(([k, v]) => [k, v.done]));
  const lost = Object.fromEntries(Object.entries(state.lessons).map(([k, v]) => [k, k.startsWith('boss-') && trangThaiTran(v) === 'thua']));
  const started = Object.fromEntries(Object.entries(state.lessons).map(([k, v]) => [k, (v.stage ?? 0) > 0 && !lost[k]]));
  const plan = planFor(minutes, { due, lessons: MUC, done, started, lost });
  const het = MUC.every((m) => done[m.id]), con = conLai(state), daThi = diemThi(state.thi).xong, xong = con.het && daThi;
  return (
    <section class="today" aria-label={EN ? 'What to do now' : 'Học gì bây giờ'}>
      <fieldset>
        <legend>{EN ? 'How many minutes do you have?' : 'Hôm nay bạn rảnh mấy phút?'}</legend>
        <div class="segments">
          {MINUTES.map((m) => (
            <label key={m} class={m === minutes ? 'on' : ''}><input type="radio" name="phut" checked={m === minutes} onChange={() => setDesk({ minutes: m })} />{m}</label>
          ))}
        </div>
      </fieldset>
      {plan.length === 0 && xong && <p>{EN ? 'You have finished the whole course. Questions due for review will show up here.' : 'Bạn đã học xong cả khóa. Khi có câu tới hạn ôn, câu đó sẽ hiện ở đây.'}</p>}
      {(plan.length > 0 || !xong) && (
          <ul class="plan">
            {plan.map((p) => (
              <li key={p.kind + (p.id ?? '')}>
                {p.kind === 'review' && <a href="#/on-tap">{EN ? (p.count < due ? `Review ${p.count} of the ${due} questions due` : `Review ${p.count} due ${p.count === 1 ? 'question' : 'questions'}`) : p.count < due ? `Ôn ${p.count} trong ${due} câu đến hạn` : `Ôn ${p.count} câu đến hạn`}</a>}
                {p.id && <a href={mucCua[p.id].href}>{viecGi(p, started[p.id], lost[p.id])}</a>}
                <span>{p.kind === 'partial' ? (EN ? 'you can stop halfway, your place is saved' : 'dừng giữa chừng cũng được, web sẽ nhớ chỗ') : EN ? `${p.minutes} min` : `${p.minutes} phút`}</span>
              </li>
            ))}
            {het && daThi && con.desk && <li><a href="#/ban">{EN ? 'Take your own algorithm through step 9' : 'Đưa thuật toán của bạn đi hết bước 9'}</a><span>{EN ? 'the last thing left in the course' : 'việc cuối cùng còn lại của khóa học'}</span></li>}
            {het && !daThi && <li><a href="#/cuoi-khoa">{EN ? 'Do the final project' : 'Làm bài cuối khóa'}</a><span>{EN ? 'explain the nine steps, then work through four unknown markets' : 'tự giải thích chín bước, rồi chạy trên bốn thị trường lạ'}</span></li>}
          </ul>
        )}
    </section>
  );
}

const viecGi = (p, dang, thua) => {
  const { so, ten } = mucCua[p.id], phan = p.kind === 'partial';
  if (EN) return so ? `${thua ? 'Fight' : dang ? 'Continue' : phan ? 'Begin' : 'Take on'} the chapter ${so} boss${thua ? ' again' : ''}: ${ten}` : `${dang ? 'Continue' : phan ? 'Begin' : 'Take'} lesson ${p.id}: ${ten}`;
  return so ? `${thua ? 'Đánh lại' : dang ? 'Đánh tiếp' : phan ? 'Bắt đầu' : 'Đánh'} trận boss chương ${so}: ${ten}` : `${dang ? 'Học tiếp' : phan ? 'Bắt đầu' : 'Học'} bài ${p.id}: ${ten}`;
};

const CHINH = CHUONG.filter((c) => !laNhanh(c)), PHU = CHUONG.filter(laNhanh);
// Trên bản đồ thu nhỏ, chương nhánh nằm ngay trên chương mà nó rẽ ra, nên XII đứng trước XI như trong sách.
const PHU_VE = CHINH.flatMap((c) => PHU.filter((x) => NHANH[x.so] === c.so));
const laBoss = (id) => String(id).startsWith('boss-');
const chuongCo = (id) => CHUONG.find((c) => (laBoss(id) ? c.boss === id : +id >= c.tu && +id <= c.den));
const gio = (p) => (p < 60 ? (EN ? `${p} minutes` : `${p} phút`) : EN ? `${num(Math.round(p / 30) / 2)} hours` : `${num(Math.round(p / 30) / 2)} giờ`);

export default function Home() {
  const { state, today } = useApp();
  const tiep = keTiep(state.lessons), oDay = tiep ? chuongCo(tiep).so : null;
  const [mo, setMo] = useState(() => new Set([oDay ?? 'I']));
  const [toi, setToi] = useState(null); // chương vừa bấm trên bản đồ, chờ mở ra rồi mới cuộn tới
  const khoi = useRef({});
  const on = canOn(state.cards, today), chung = tienDoChung(state.lessons);
  const bat = (so, co) => setMo((s) => { if (s.has(so) === co) return s; const m = new Set(s); if (co) m.add(so); else m.delete(so); return m; });
  useEffect(() => {
    const o = toi && khoi.current[toi];
    if (!o) return;
    o.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    o.querySelector('summary').focus({ preventScroll: true });
    setToi(null);
  }, [toi]);
  const chuong = (c) => <Chuong key={c.so} c={c} mo={mo.has(c.so)} bat={bat} tiep={tiep} on={on} giu={(e) => { khoi.current[c.so] = e; }} />;
  const ga = (c) => <Ga key={c.so} c={c} oDay={c.so === oDay} bam={() => { bat(c.so, true); setToi(c.so); }} />;

  return (
    <>
      <header class="hero">
        <h1>{EN ? 'From lesson 1 to an algorithm of your own' : 'Từ bài 1 tới thuật toán của riêng bạn'}</h1>
        <p>{chuTienDo(chung)}</p>
      </header>
      <Today />
      <DeskNho />
      <section class="lo-trinh" aria-label={EN ? 'Roadmap' : 'Lộ trình'}>
        <nav class="tuyen" aria-label={EN ? 'Jump to a chapter' : 'Tới một chương'}>
          <ol class="tuyen-nhanh">{PHU_VE.map(ga)}</ol>
          <ol class="tuyen-chinh">{CHINH.map(ga)}</ol>
        </nav>
        <p class="fine">{EN ? 'This is the book’s reading diagram. A ring fills up as you finish the lessons of a chapter and beat its boss.' : 'Đây là “Sơ đồ bài đọc” của sách. Vòng tròn đầy dần khi bạn học xong các bài và thắng trận boss của chương đó.'}</p>

        <div class="cac-chuong">{CHINH.map(chuong)}</div>
        <h2>{EN ? 'Three side branches' : 'Ba chương nhánh'}</h2>
        <p class="nhanh-loi">{EN ? 'In the book these branch off chapters I, II and III. Here many of their lessons rely on what comes later, so they are easier after chapter IX.' : 'Trong sách, ba chương này rẽ ra từ chương I, II và III. Trên web, nhiều bài ở đây cần kiến thức của các chương sau, nên học sau chương IX sẽ dễ hơn.'}</p>
        <div class="cac-chuong roi">{PHU.map(chuong)}</div>
        <p class="cuoi-khoa"><a class="btn quiet" href="#/cuoi-khoa">{EN ? 'Open the final project' : 'Mở bài cuối khóa'}</a><span>{EN ? 'Explain the nine steps yourself, then run them on four unknown markets. Best left until you have finished the chapters.' : 'Bạn tự giải thích lại chín bước, rồi chạy quy trình trên bốn thị trường lạ. Nên làm sau khi học xong các chương.'}</span></p>
      </section>
    </>
  );
}

const chuTienDo = ({ bai, tran, conPhut }) => {
  if (!conPhut) return EN ? 'You have finished all 64 lessons and beaten all 12 bosses.' : 'Bạn đã học xong cả 64 bài và thắng đủ 12 trận boss.';
  if (!bai && !tran) return EN ? `64 lessons and 12 boss fights, about ${gio(conPhut)} in all. Everything you finish is marked on the roadmap below.` : `Cả khóa có 64 bài và 12 trận boss, khoảng ${gio(conPhut)}. Bạn học tới đâu, lộ trình bên dưới đánh dấu tới đó.`;
  return EN ? `You have finished ${bai} of 64 lessons and beaten ${tran} of 12 bosses. About ${gio(conPhut)} to go.` : `Bạn đã học xong ${bai}/64 bài và thắng ${tran}/12 trận boss. Còn khoảng ${gio(conPhut)} nữa.`;
};

// Desk chỉ được nhắc ở trang chính khi người học đã chọn giả thuyết, trước đó nó chưa có gì để xem.
function DeskNho() {
  const { desk, kq } = useBan(), gt = GIA_THUYET[desk.giaThuyet];
  if (!gt) return null;
  const cho = buocCho(desk, kq.hong), xong = !kq.hong && desk.toi >= 9 && !desk.oDau;
  return <p class="desk-nho">{EN ? <><a href="#/ban">Your desk</a> runs {gt.ten.toLowerCase()}. {kq.hong ? `It failed at step ${kq.hong} and is waiting to go back to step 1.` : xong ? 'It has run all nine steps.' : `It is waiting for you at step ${cho}.`}</>
    : <><a href="#/ban">Desk của bạn</a> đang chạy {gt.ten.toLowerCase()}. {kq.hong ? `Thuật toán không đạt ở bước ${kq.hong}, chờ bạn đưa về bước 1.` : xong ? 'Thuật toán đã chạy hết chín bước.' : `Desk đang chờ bạn ở bước ${cho}.`}</>}</p>;
}

// Một ga trên bản đồ thu nhỏ: số chương nằm trong vòng tiến độ.
const chuChuong = ({ xong, tong, tran, het }) => {
  if (het) return EN ? 'finished' : 'đã xong';
  const b = EN ? `${xong}/${tong} lessons` : `${xong}/${tong} bài`;
  if (tran === 'thang') return EN ? `${b}, boss beaten` : `${b}, đã thắng boss`;
  return xong < tong ? b : EN ? `${b}, boss still to beat` : `${b}, còn trận boss`;
};
function Ga({ c, oDay, bam }) {
  const { state } = useApp(), t = tienDoChuong(c, state.lessons);
  return (
    <li class={`${t.het ? 'het' : ''} ${oDay ? 'o-day' : ''}`}>
      <button type="button" onClick={bam} aria-label={`${EN ? 'Chapter' : 'Chương'} ${c.so}: ${c.ten}, ${chuChuong(t)}${oDay ? (EN ? ', you are here' : ', bạn đang ở đây') : ''}`}>
        <Vong so={c.so} phan={t.phan} het={t.het} /><span>{c.ten}</span>
      </button>
    </li>
  );
}
const Vong = ({ so, phan, het }) => <i class={`ga-vong ${het ? 'het' : ''}`} style={{ '--phan': `${Math.round(phan * 100)}%` }} aria-hidden="true"><b>{so}</b></i>;

function Chuong({ c, mo, bat, tiep, on, giu }) {
  const { state } = useApp(), t = tienDoChuong(c, state.lessons), tu = NHANH[c.so];
  const can = [...baiCua(c), c.boss].reduce((n, id) => n + (on[id] ?? 0), 0);
  return (
    <details class="chuong" ref={giu} open={mo} onToggle={(e) => bat(c.so, e.currentTarget.open)}>
      <summary>
        <Vong so={c.so} phan={t.phan} het={t.het} />
        <span class="ten"><b>{EN ? 'Chapter' : 'Chương'} {c.so}: {c.ten}</b>{tu && <small>{EN ? `Branches off chapter ${tu}: ${chuongCua(tu).ten}` : `Rẽ từ chương ${tu}: ${chuongCua(tu).ten}`}</small>}</span>
        <span class="tt">{chuChuong(t)}{can > 0 && <em>{EN ? `${can} to review` : `${can} câu cần ôn`}</em>}</span>
      </summary>
      <Cay ds={cayCua(c)} tiep={tiep} on={on} />
      <ul class="cay cay-boss"><li><Hang id={c.boss} tiep={tiep} on={on} /></li></ul>
    </details>
  );
}

// Cây bài của chương. Bài có đúng một bài nối sau thì đi thẳng xuống, có nhiều bài nối sau thì các bài đó thụt vào.
function Cay({ ds, tiep, on, noi }) {
  return (
    <ul class={`cay ${noi === undefined ? '' : noi ? 'noi' : 're'}`}>
      {ds.map((x) => (
        <li key={x.id}>
          <Hang id={x.id} tiep={tiep} on={on} con={x.con.length > 0} />
          {x.con.length > 0 && <Cay ds={x.con} tiep={tiep} on={on} noi={x.con.length === 1} />}
        </li>
      ))}
    </ul>
  );
}

function Hang({ id, tiep, on, con }) {
  const { state } = useApp(), l = state.lessons[id], boss = laBoss(id), sap = String(id) === tiep;
  const t = boss ? { kieu: { thang: on[id] ? 'on' : 'xong', dang: 'dang', thua: 'thua' }[trangThaiTran(l)] ?? 'chua', on: on[id] } : trangThaiBai(id, l, on[id]);
  return (
    <a class={`hang ${t.kieu} ${sap ? 'sap' : ''} ${con ? 'co-con' : ''}`} href={boss ? `#/boss/${id.slice(5)}` : `#/bai/${id}`} aria-current={sap ? 'step' : undefined}>
      <i class={`nut ${boss ? 'boss' : ''}`} aria-hidden="true"><b>{boss ? '★' : id}</b></i>
      <span class="ten">{boss ? `${EN ? 'Boss fight' : 'Trận boss'}: ${BAI[id].ten}` : <><span class="sr">{EN ? 'Lesson' : 'Bài'} {id}: </span>{lessonById[id].name}</>}</span>
      <span class="tt">{sap && <strong>{EN ? 'Up next' : 'Học tiếp'}</strong>}{chuBai(t, id, boss, l)}</span>
    </a>
  );
}
const chuBai = (t, id, boss, l) => {
  if (t.kieu === 'chua') return EN ? `${BAI[id].phut} min` : `${BAI[id].phut} phút`;
  if (t.kieu === 'thua') return EN ? 'lost, worth another try' : 'đã thua, nên đánh lại';
  if (t.kieu === 'dang') return boss ? (EN ? `round ${(l.play?.mo ?? 0) + 1} of ${BAI[id].vong.length}` : `đang ở vòng ${(l.play?.mo ?? 0) + 1}/${BAI[id].vong.length}`) : EN ? `in progress, part ${t.phan} of 4` : `đang học, phần ${t.phan}/4`;
  const xong = boss ? (EN ? 'beaten' : 'đã thắng') : EN ? 'done' : 'đã xong';
  if (t.kieu === 'on') return EN ? `${xong}, ${t.on} to review` : `${xong}, ${t.on} câu cần ôn`;
  return t.tong ? `${xong}, ${EN ? `${t.dung} of ${t.tong} correct` : `đúng ${t.dung}/${t.tong} câu`}` : xong;
};
