import { useEffect, useState } from 'preact/hooks';
import { useApp } from '../core/app.jsx';
import { ChayBuoc, chuCap, GhiBan, keQD, ketLan, LechAi, useBan, veThiTruong } from '../ban/ban.jsx';
import { SoDo } from '../ban/so-do.jsx';
import { GHI_LAN, lechAi, TRUONG } from '../ban/truong.js';
import { GIA_THUYET, thaNgauNhien, TY_LE } from '../sim/ban.js';
import { lessonById } from '../data/lessons.js';
import { STEPS } from '../data/steps.js';
import { Stat } from '../ui/bits.jsx';
import { num, pct, signedPct } from '../core/format.js';
import { EN } from '../core/lang.js';

const lan = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
// Lần thử này khác lần ngay trước ở những quyết định nào. Lần đầu thì kể hết.
const khacLan = (x, truoc) => {
  const k = GHI_LAN.filter((a) => a !== 'giaThuyet' && x[a] !== undefined && x[a] !== null && x[a] !== truoc?.[a]);
  return k.length ? k.map((a) => keQD(a, x[a])).join(EN ? '; ' : ', ') : null;
};
export default function Ban() {
  const { state, setDesk } = useApp();
  const { desk, kq } = useBan();
  const [mo, setMo] = useState(null);
  const gt = GIA_THUYET[desk.giaThuyet];
  const daHoc = (f) => state.lessons[f.bai]?.done || (state.lessons[f.bai]?.stage ?? 0) >= 4;
  const nhom = STEPS.map((s) => ({ s, f: Object.values(TRUONG).filter((f) => f.buoc === s.n) })).filter((x) => x.f.length);
  const o = desk.toi >= 5 && kq.buoc[5]?.o;
  const denDau = desk.oDau ? (EN ? 'Back at step 1.' : 'Đang ở bước 1, xem lại các quyết định.') : EN ? (kq.hong ? `Stopped at step ${kq.hong}, waiting for you to take it back to step 1.` : desk.toi ? `Passed step ${desk.toi}.` : 'No step has been run yet.')
    : kq.hong ? `Đang dừng ở bước ${kq.hong}, chờ bạn đưa về bước 1.` : desk.toi ? `Đã qua bước ${desk.toi}.` : 'Chưa chạy bước nào.';
  // Chưa chọn gì thì gấp danh sách lại: người mới chưa học các từ trong đó.
  const tongQD = Object.keys(TRUONG).length, trong = Object.keys(TRUONG).every((k) => desk[k] === undefined || desk[k] === null);
  const ds = nhom.map(({ s, f }) => (
      <div key={s.n} class="ho-so">
        <h3>{EN ? 'Step' : 'Bước'} {s.n}: {s.name}</h3>
        <ul>
          {f.map((x) => {
            const v = desk[x.k], co = v !== undefined && v !== null;
            return (
              <li key={x.k}>
                <span>{x.ten}</span>
                <b class={co ? '' : 'trong'}>{co ? x.hien(v) : EN ? 'not set' : 'chưa chọn'}</b>
                {x.options ? <button type="button" class="btn quiet nho" aria-expanded={mo === x.k} onClick={() => setMo(mo === x.k ? null : x.k)}>{EN ? (mo === x.k ? 'Close' : co ? 'Change' : 'Set') : mo === x.k ? 'Đóng' : co ? 'Đổi' : 'Chọn'}</button>
                  : <a href={`#/bai/${x.bai}`}>{EN ? (co ? 'Change in lesson' : 'Set in lesson') : co ? 'Đổi ở bài' : 'Chọn ở bài'} {x.bai}</a>}
                {x.k === 'aiTra' && lechAi(desk) && <p class="ho-so-doi fine"><LechAi desk={desk} /></p>}
                {mo === x.k && <div class="ho-so-doi"><GhiBan k={x.k}>{!daHoc(x) && <p class="fine">{EN ? 'You haven’t taken ' : 'Bạn chưa học '}<a href={`#/bai/${x.bai}`}>{EN ? 'lesson' : 'bài'} {x.bai}: {lessonById[x.bai].name}</a>{EN ? ' yet. You can choose now and change it after the lesson.' : '. Bạn có thể chọn trước, học xong rồi đổi cũng được.'}</p>}</GhiBan></div>}
              </li>
            );
          })}
        </ul>
      </div>
    ));
  return (
    <div class="page rong">
      <h1>{desk.name.trim() || (EN ? 'Your desk' : 'Desk của bạn')}</h1>
      <p>{EN ? 'Your desk is a simulated trading desk. It runs an algorithm built from your own choices, so you can see what a decision made in one lesson does to the results later on. No real money is involved.'
        : 'Desk là nơi bạn chạy thử một thuật toán trên thị trường mô phỏng. Thuật toán đó do chính bạn chọn, nên bạn sẽ thấy một quyết định ở bài này ảnh hưởng thế nào tới kết quả về sau. Ở đây không có tiền thật.'}</p>
      <ol class="cach-dung">
        <li><b>{EN ? 'You decide.' : 'Bạn quyết định.'}</b> {EN ? <>Some lessons end with a choice for your desk, such as the hypothesis in <a href="#/bai/12">lesson 12</a> or the trading cost in <a href="#/bai/32">lesson 32</a>.</> : <>Một số bài học sẽ hỏi bạn chọn gì cho desk, chẳng hạn giả thuyết ở <a href="#/bai/12">bài 12</a> hay mức chi phí ở <a href="#/bai/32">bài 32</a>.</>}</li>
        <li><b>{EN ? 'The desk runs it.' : 'Desk chạy thử.'}</b> {EN ? 'Your algorithm trades on simulated prices, one step at a time, from step 4 to step 9.' : 'Thuật toán của bạn giao dịch trên giá mô phỏng, lần lượt từ bước 4 tới bước 9.'}</li>
        <li><b>{EN ? 'You live with the result.' : 'Bạn nhận kết quả.'}</b> {EN ? 'Pass, and you move on to the next step. Fail, and you go back to step 1, review your choices and try again.' : 'Đạt thì đi tiếp. Không đạt thì quay về bước 1, xem lại các lựa chọn rồi thử lại.'}</li>
      </ol>
      <label class="ten-ban"><span>{EN ? 'Desk name' : 'Tên desk'}</span><input type="text" maxLength={40} value={desk.name} placeholder={EN ? 'Something easy to remember' : 'Đặt tên cho dễ nhớ'} onInput={(e) => setDesk({ name: e.currentTarget.value })} /></label>
      <p><b>{gt ? gt.ten : EN ? 'No hypothesis yet' : 'Chưa chọn giả thuyết'}.</b> {gt ? `${gt.luat} ` : EN ? <>Take <a href="#/bai/12">lesson 12</a> to choose one, or pick one right away under “Run steps 4 to 9” below. </> : <>Bạn học <a href="#/bai/12">bài 12</a> để chọn, hoặc chọn luôn ở phần “Chạy từ bước 4 tới bước 9” bên dưới. </>}{o && <>{EN ? 'It runs with' : 'Đang chạy với'} <b>{chuCap(desk.giaThuyet, o)}</b>. </>}{denDau}</p>
      {gt && <p class="fine">{veThiTruong(desk.giaThuyet)}</p>}

      <SoDo />

      <section class="ban-chay-het">
        <h2>{EN ? 'Run steps 4 to 9' : 'Chạy từ bước 4 tới bước 9'}</h2>
        {[4, 5, 6, 7, 8, 9].filter((n) => n <= Math.max(4, desk.toi + 1) && (!kq.hong || n <= kq.hong)).map((n) => <ChayBuoc key={n} n={n} />)}
        {desk.moKet[desk.giaThuyet] > 0 && <p class="fine">{EN ? `You have opened the out-of-sample data for ${gt.ten.toLowerCase()} ${lan(desk.moKet[desk.giaThuyet])} (in step 6). The desk counts each hypothesis separately, because each has its own simulated market.${desk.moKet[desk.giaThuyet] > 1 ? ' After the first time it is no longer unseen, so passing doesn’t say much.' : ''}`
          : `Bạn đã mở phần out-of-sample của ${gt.ten.toLowerCase()} ${desk.moKet[desk.giaThuyet]} lần (ở bước 6). Desk đếm riêng cho từng giả thuyết, vì mỗi giả thuyết có một thị trường mô phỏng riêng.${desk.moKet[desk.giaThuyet] > 1 ? ' Từ lần thứ hai trở đi, dữ liệu này không còn mới nữa nên có đạt cũng chưa nói lên được nhiều.' : ''}`}</p>}
      </section>

      {desk.toi >= 5 && gt && <NgauNhien />}

      <section>
        <h2>{EN ? 'Your decisions' : 'Các quyết định'}</h2>
        <p class="qd-loi">{EN ? 'If you change the hypothesis, the data, the cost, the tuning method, the stop threshold, the order placement or the leverage, the steps after it have to be run again, just as they would in real work. The other entries are rules you keep for yourself. The simulation doesn’t use them.'
          : 'Nếu bạn đổi giả thuyết, dữ liệu, chi phí, cách tối ưu, ngưỡng dừng, cách đặt lệnh hay leverage thì các bước phía sau phải chạy lại, giống như khi làm thật. Các mục còn lại là những nguyên tắc bạn tự giữ, mô phỏng không dùng tới.'}</p>
        {trong ? <details class="xem-truoc"><summary>{EN ? `Preview the ${tongQD} decisions you will meet` : `Xem trước ${tongQD} quyết định bạn sẽ gặp`}</summary>{ds}</details> : ds}
      </section>

      {desk.lanTruoc.length > 0 && (
        <section>
          <h2>{EN ? 'Earlier attempts' : 'Các lần thử trước'}</h2>
          <ol class="lich-su">{desk.lanTruoc.map((x, i) => {
            const truoc = desk.lanTruoc[i - 1], khac = khacLan(x, truoc), cung = truoc && truoc.giaThuyet === x.giaThuyet;
            return <li key={i}><b>{EN ? 'Attempt' : 'Lần'} {i + 1}: {GIA_THUYET[x.giaThuyet].ten}.</b> {khac ? `${!truoc ? (EN ? 'Decisions' : 'Đã chọn') : EN ? 'Different from last time' : 'Khác lần trước'}: ${khac}. ` : cung ? (EN ? 'Same decisions as last time. ' : 'Giữ nguyên mọi quyết định. ') : ''}{ketLan(x)}</li>;
          })}</ol>
        </section>
      )}
    </div>
  );
}

// So thuật toán của bàn với chính nó trên giá thuần ngẫu nhiên. Dùng lại trong bài 49.
export function NgauNhien() {
  const { desk, kq } = useBan();
  const [r, setR] = useState(null);
  const khoa = `${desk.giaThuyet}/${desk.chinh}/${desk.phi}/${desk.loi}`;
  const [dang, setDang] = useState(null); // đang tính: { ds }, mỗi đợt 10 bộ để màn hình không đứng
  useEffect(() => { setR(null); setDang(null); }, [khoa]);
  useEffect(() => {
    if (!dang) return;
    const h = setTimeout(() => {
      const ds = [...dang.ds, ...thaNgauNhien(desk, 10, 5000 + dang.ds.length)];
      if (ds.length >= 200) { setR(ds.sort((a, b) => a - b)); setDang(null); } else setDang({ ds });
    }, 0);
    return () => clearTimeout(h);
  }, [dang]);
  const that = kq.buoc[5]?.nam;
  if (that === undefined) return null;
  const vuot = r ? r.filter((x) => x < that).length : 0;
  return (
    <section class="board" aria-label={EN ? 'Compared with random prices' : 'So với giá ngẫu nhiên'}>
      <div class="board-head"><h3>{EN ? 'Is this algorithm better than luck?' : 'Thuật toán này có hơn may rủi không?'}</h3><span>{EN ? '200 markets with no edge at all' : '200 thị trường không có lợi thế nào'}</span></div>
      <p>{EN ? 'The same rules at the same cost, run on 200 sets of purely random prices as long as step 5. Each set is tuned on its own prices, the way your desk was tuned, so the comparison is fair.'
        : 'Ở đây web chạy đúng luật này với đúng mức phí này trên 200 bộ giá hoàn toàn ngẫu nhiên, dài bằng bước 5. Bộ nào cũng được tối ưu trên chính giá của nó, theo cách desk của bạn đã dùng, để so sánh cho công bằng.'}</p>
      {!r && <button type="button" class="btn led solid" disabled={!!dang} onClick={() => setDang({ ds: [] })}>{EN ? (dang ? `Running set ${dang.ds.length + 1} of 200` : 'Run it on 200 random price sets') : dang ? `Đang chạy bộ ${dang.ds.length + 1} trên 200` : 'Chạy trên 200 bộ giá ngẫu nhiên'}</button>}
      {r && <div class="stats">
        <Stat label={EN ? 'Your desk, step 5' : 'Desk của bạn, bước 5'} value={signedPct(that, 1)} note={EN ? 'a year' : 'mỗi năm'} />
        <Stat label={EN ? 'Random prices, the middle one' : 'Giá ngẫu nhiên, mức ở giữa'} value={signedPct(r[100], 1)} note={EN ? 'a year' : 'mỗi năm'} />
        <Stat label={EN ? 'Random prices, luckiest 5%' : 'Giá ngẫu nhiên, 5% may nhất'} value={signedPct(r[190], 1)} note={EN ? 'or better' : 'từ mức này trở lên'} />
        <Stat label={EN ? 'Your desk beats' : 'Desk của bạn vượt'} value={`${num(vuot)}/200`} note={EN ? (vuot >= 190 ? 'in the top 5%' : 'can’t be told apart from luck') : vuot >= 190 ? 'nằm trong 5% cao nhất' : 'chưa thể phân biệt với may rủi'} />
      </div>}
      {r && desk.chinh?.startsWith('o-') && <p class="hint">{EN ? 'You picked your own cell on the heatmap, so each random set gets its best cell.' : 'Bạn đã tự chọn ô trên heatmap, nên mỗi bộ giá ngẫu nhiên cũng được lấy ô đẹp nhất của nó.'}</p>}
    </section>
  );
}
export { TY_LE, pct };
