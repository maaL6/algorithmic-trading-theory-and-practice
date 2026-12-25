import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { ChayBuoc, GhiBan } from '../../ban/ban.jsx';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { num, pct, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CHUONG, DOI, DONG_TAY, HO_SO, NGUONG_KHOP, PHUT, SEED, SO_BAN, TUAN, chayMay, daChay, deLai, doXau, keu, lanDau, loiGuiDoi, rutLai, suCo, sutTuDinh, thongKe, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b40.css';

const le = (x) => (Math.abs(x) < 0.05 ? 0 : 1);
const trieu = (x) => `${num(x, le(x))} triệu`;
const doi = (x) => `${signed(x, le(x))} triệu`;
const tone = (x) => (x > 0.049 ? 'up' : x < -0.049 ? 'down' : 'tc');
const TEN = { tuan: 'Có một tuần lỗ', dung: `Drawdown tới ${HO_SO.dung} triệu`, khop: `Fill rate hai tuần dưới ${pct(NGUONG_KHOP)}`, quy: 'Hết 12 tuần mà lỗ' };
const MOI = { t: 0, nghi: [], qua: [], soi: 0, tat: null, xem: [] };
const MAY = chayMay(SEED, 'khop');
const LUOT = Object.fromEntries(CHUONG.map((c) => [c, lanDau(c, MAY)]));

const SU_CO = {
  dong: 'Gọi công ty chứng khoán để đóng vị thế ngay',
  khoi: `Khởi động lại hệ thống, mất ${PHUT.khoi} phút, rồi đóng`,
  cho: `Chờ dữ liệu có lại, mất ${PHUT.cho} phút`,
};
function KetSuCo({ chon }) {
  const x = suCo(chon);
  return (
    <p class="hint b40-ghi"><b class={tone(x)}>Tuần 1, dữ liệu ngừng cập nhật: {doi(x)}.</b> {chon === 'dong'
      ? `Bạn trả ${trieu(DONG_TAY)} để khỏi phải đoán. Nếu chờ ${PHUT.cho} phút thì tính trung bình là hòa, nhưng cứ 10 lần lại có 1 lần mất hơn ${trieu(doXau(PHUT.cho))}.`
      : <>Trong lúc đó bạn giữ vị thế mà không thấy giá, và lần này giá giảm. Tính trung bình thì {chon === 'cho' ? 'chờ là hòa' : `chỉ mất ${trieu(DONG_TAY)}`}, nhưng cứ 10 lần lại có 1 lần mất hơn {trieu(doXau(PHUT[chon]) + (chon === 'khoi' ? DONG_TAY : 0))}. Còn đóng ngay thì lần nào cũng chỉ mất {trieu(DONG_TAY)}.</>}</p>
  );
}
function KetLoi({ chon, tuan, l }) {
  const x = loiGuiDoi(chon, l);
  return (
    <p class="hint b40-ghi"><b class={tone(x)}>Tuần {tuan}, lệnh bị gửi hai lần: {doi(x)}.</b> {chon === 'sua'
      ? `Bạn dừng hai trong năm ngày để sửa, nên chỉ nhận được ba phần năm kết quả của tuần.${l > 0 ? ' Tuần này lãi nên trông như bạn mất oan.' : ''}`
      : `Thuật toán giao dịch gấp đôi khối lượng mà không ai quyết định như vậy.${l > 0 ? ' Tuần này bạn gặp may.' : ''}`} Bình thường cứ 10 tuần lại có 1 tuần lỗ quá khoảng 1,5 triệu, còn khi lệnh bị gửi đôi thì mức đó thành khoảng 3 triệu.</p>
  );
}

function VanHanh({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play }, { t, nghi, tat } = p;
  const ket = useRef(null), bang = useRef(null);
  const so = daChay(MAY, t, nghi);
  const xong = tat !== null || t >= TUAN, chayDan = useTien(xong, 900);
  // Tuần dính lỗi gửi đôi là tuần đầu tiên thuật toán chạy kể từ tuần 3.
  const tuanLoi = p.loi ? MAY.find((x) => x.t >= 3 && !nghi.includes(x.t)).t : null;
  const loiTien = p.loi && t >= tuanLoi ? loiGuiDoi(p.loi, MAY[tuanLoi - 1].l) : 0;
  const cong = tong(so) + (p.suCo ? suCo(p.suCo) : 0) + loiTien;
  const cuoi = so[so.length - 1];
  const dangKeu = !xong && cuoi?.t === t && keu(guess, so) && !p.qua.includes(t);
  const den = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'nearest' }); }, 0);

  const chay = () => { keep({ ...p, t: t + 1 }); if (t + 1 === TUAN && guess !== 'quy') den(ket); };
  const tatMay = () => {
    if (t >= DOI) { keep({ ...p, tat: t }); den(ket); } else keep({ ...p, soi: t, nghi: [...nghi, t + 1], t: t + 1, qua: [...p.qua, t] });
  };
  const nap = (kieu) => {
    const xem = [...new Set([...p.xem, kieu])];
    keep({ ...p, kieu, xem });
    if (xem.includes('khop') && xem.includes('thang')) unlock();
  };

  const dong = [];
  for (let i = t; i >= 1; i--) {
    const x = MAY[i - 1];
    dong.push(nghi.includes(i) ? { id: i, tone: 'mo', o: [i, 'tạm dừng', '', '', ''] }
      : { id: i, o: [i, num(x.s), `${num(x.k)} (${pct(x.k / x.s)})`, <span class={tone(x.l)}>{signed(x.l, 2)}</span>, signed(tong(so.filter((y) => y.t <= i)), 2)] });
  }

  return (
    <>
      <div class="lead">
        <h2>Mười hai tuần giao dịch thật</h2>
        <p>Bạn cho thuật toán chạy từng tuần, xem kết quả và xử lý những chuyện xảy ra. Khi nào nghi nó hỏng, bạn có thể dừng lại để tìm nguyên nhân. Nếu hóa ra không có lỗi gì thì bạn mất một tuần không giao dịch.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Tài khoản giao dịch thật</h3><span>Mô phỏng, đã qua {t}/{TUAN} tuần</span></div>
        <div class="stats">
          <Stat label="Lãi lỗ của tài khoản" value={doi(cong)} tone={tone(cong)} note="tính cả sự cố" />
          <Stat label="Drawdown hiện tại" value={trieu(sutTuDinh(so))} note={`ngưỡng dừng ${HO_SO.dung} triệu`} />
          <Stat label="Khớp trong tuần vừa rồi" value={cuoi ? `${cuoi.k}/${cuoi.s}` : 'chưa có'} note={`backtest khớp ${pct(HO_SO.khop)}`} />
          <Stat label="Cảnh báo bạn đặt" value={guess === 'quy' ? 'Không đặt' : dangKeu ? 'Đang báo' : 'Không báo'} note={guess === 'quy' ? 'hết 12 tuần xem lãi lỗ' : TEN[guess].toLowerCase()} />
        </div>
        {!xong && (
          <div class="chon-nhanh b40-viec" ref={bang} aria-live="polite">
            {p.soi > 0 && p.soi === t - 1 && <p>Bạn dừng thuật toán suốt tuần {t} để kiểm tra. Dữ liệu, lệnh và kết nối đều ổn, tức là lần này bạn dừng nhầm.</p>}
            {!p.suCo ? <>
              <p><b>Thứ Ba tuần 1, 10 giờ 12.</b> Giá trên màn hình không nhảy nữa. Thuật toán đang long 10 hợp đồng, loại vị thế thường đóng trong chưa tới một phút, mà bây giờ nó không gửi được lệnh đóng.</p>
              <div class="actions">{Object.entries(SU_CO).map(([k, chu]) => <button key={k} type="button" class="btn led" onClick={() => keep({ ...p, suCo: k })}>{chu}</button>)}</div>
            </> : dangKeu ? <>
              <p><b>Bạn nhận được cảnh báo sau tuần {t}.</b> {{ tuan: `Tuần này lỗ ${trieu(-cuoi.l)}.`, khop: 'Hai tuần vừa rồi, fill rate thấp hơn hẳn so với backtest.', dung: 'Drawdown đã chạm ngưỡng.', quy: '' }[guess]} Tài khoản đang {cong >= 0 ? 'lãi' : 'lỗ'} {trieu(Math.abs(cong))}.</p>
              <div class="actions"><button type="button" class="btn led solid" onClick={tatMay}>Dừng thuật toán để tìm nguyên nhân</button><button type="button" class="btn led" onClick={() => keep({ ...p, qua: [...p.qua, t] })}>Bỏ qua cảnh báo, chạy tiếp</button></div>
            </> : t >= 2 && !p.loi ? <>
              <p>{nghi.includes(t) ? <><b>Đầu tuần {t + 1}.</b> Thuật toán vừa chạy lại thì log cho thấy</> : <><b>Trước tuần {t + 1}.</b> Theo log thì từ hôm qua,</>} mỗi lệnh bị gửi hai lần: mua 20 hợp đồng thay vì 10. Số hợp đồng thừa đó đang lãi.</p>
              <div class="actions"><button type="button" class="btn led" onClick={() => keep({ ...p, loi: 'sua' })}>Dừng hai ngày để sửa</button><button type="button" class="btn led" onClick={() => keep({ ...p, loi: 'ke' })}>Để nguyên tới hết tuần, vì đang lãi</button></div>
            </> : <>
              <div class="actions"><button type="button" class="btn led solid" onClick={chay}>Chạy tuần {t + 1}</button>{t > 0 && <button type="button" class="btn led" onClick={tatMay}>Dừng thuật toán để tìm nguyên nhân</button>}</div>
            </>}
          </div>
        )}
        {xong && <Ket {...{ p, cong, guess, so }} r={ket} />}
        {t > 0 && <NhatKy label="Kết quả từng tuần, tuần mới nhất ở trên" cot={['Tuần', 'Tín hiệu', 'Khớp', 'Lãi lỗ', 'Cộng dồn']} dong={dong} />}
        {t > 0 && <p class="hint">Hai cột cuối tính bằng triệu đồng, chỉ gồm lệnh của thuật toán và chưa tính sự cố.</p>}
        {p.loi && t >= tuanLoi && <KetLoi chon={p.loi} tuan={tuanLoi} l={MAY[tuanLoi - 1].l} />}
        {p.suCo && <KetSuCo chon={p.suCo} />}
      </div>
      {xong && (
        <>
          <BonChuong guess={guess} den={chayDan === 1 ? undefined : chayDan * TUAN} />
          <div class="board b40-ke">
            <div class="board-head"><h3>Vẫn bốn cách đó, trên {num(SO_BAN)} desk khác</h3><span>Mô phỏng, quy về 1.000 desk</span></div>
            {!p.kieu ? <><p class="lead-in">Chuỗi 12 tuần bạn vừa chạy được chọn sẵn để thấy rõ từng cảnh báo. Một chuỗi thì chưa nói lên được gì nhiều, nên bạn hãy xem kết quả trên nhiều desk.</p><button type="button" class="btn led solid" onClick={() => nap('khop')}>Chạy {num(SO_BAN)} desk</button></>
              : <>
                <div class="controls"><Segments label="Từ tuần 5, thuật toán hỏng kiểu nào?" value={p.kieu} onChange={nap} options={[{ v: 'khop', ten: 'Khớp ít hơn' }, { v: 'thang', ten: 'Thắng ít hơn' }, { v: 'khong', ten: 'Không hỏng' }]} /></div>
                <BangChuong kieu={p.kieu} guess={guess} />
                {!unlocked && <p class="hint">Bạn chọn thêm kiểu “thắng ít hơn” để xem cảnh báo nào không phát hiện được.</p>}
                {unlocked && <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>}
              </>}
          </div>
        </>
      )}
      {!xong && <p class="fine">Lãi lỗ, tín hiệu và sự cố đều là mô phỏng. Hết 12 tuần, hoặc khi bạn tìm ra chỗ hỏng, bạn xem thêm kết quả của {num(SO_BAN)} desk rồi sang phần giải thích.</p>}
    </>
  );
}

function Ket({ p, cong, guess, so, r }) {
  const het = tong(MAY), con = tong(so), lan = LUOT[guess];
  return (
    <div class="verdict b40-ket" tabIndex={-1} ref={r}>
      <p><b>{p.tat ? `Bạn dừng thuật toán sau tuần ${p.tat} và tìm ra nguyên nhân: thị trường đã thay đổi từ tuần ${DOI}.` : `Hết 12 tuần. Thị trường đã thay đổi từ tuần ${DOI} mà thuật toán vẫn chạy.`}</b> Có desk khác nhanh hơn chen vào trước, nên lệnh của bạn chỉ còn khớp khoảng 4 trên 10, và phần lớn khớp đúng lúc giá sắp đi ngược.</p>
      <p>{p.tat ? 'Lúc dừng' : 'Tới lúc này'}, riêng thuật toán {con >= 0 ? 'lãi' : 'lỗ'} {trieu(Math.abs(con))}, tính cả hai sự cố là {doi(cong)}. {p.tat && p.tat < TUAN ? `Nếu để chạy hết 12 tuần thì ${p.tat === TUAN - 1 ? 'riêng tuần 12' : `từ tuần ${p.tat + 1} tới tuần 12`} lỗ thêm ${trieu(tong(MAY.slice(0, p.tat)) - het)}.` : 'Lãi cộng dồn đạt đỉnh đúng vào khoảng thị trường thay đổi, nên lúc đó nhìn lãi lỗ bạn không thấy gì bất thường.'}</p>
      <p>{guess === 'quy' ? `${p.tat && p.tat < TUAN ? 'Bạn không đặt cảnh báo nào. Nếu chờ hết 12 tuần mới xem lãi lỗ' : 'Bạn không đặt cảnh báo mà chờ hết 12 tuần để xem lãi lỗ. Tới lúc đó'} thì thuật toán đã hỏng được ${lan - DOI} tuần.`
        : <>Bạn đã chọn cảnh báo “{TEN[guess].toLowerCase()}”. Nó {lan === null ? 'không báo lần nào trong 12 tuần này.' : lan < DOI ? `báo lần đầu ở tuần ${lan}, khi chưa có gì hỏng.` : `báo lần đầu ở tuần ${lan}, ${lan - DOI === 1 ? 'một tuần' : `${lan - DOI} tuần`} sau khi thuật toán bắt đầu hỏng.`}</>}</p>
    </div>
  );
}

function BonChuong({ guess, den }) {
  const cum = [[0, 0]], khop = MAY.map((x) => [x.t, (x.k / x.s) * 100]);
  let c = 0;
  for (const x of MAY) { c += x.l; cum.push([x.t, c]); }
  const xs = { min: 0, max: TUAN, ticks: [0, 4, 8, 12], fmt: (v) => num(v), label: 'Tuần' };
  return (
    <div class="board b40-ke">
      <div class="board-head"><h3>Nếu thuật toán chạy đủ 12 tuần không nghỉ</h3><span>Cùng chuỗi bạn vừa chạy</span></div>
      <div class="two">
        <figure>
          <figcaption>Lãi lỗ cộng dồn, triệu đồng. Vạch vàng là hòa vốn.</figcaption>
          <LineChart den={den} height={220} label={`Lãi lỗ cộng dồn lên đỉnh ${num(cum[DOI][1], 1)} triệu ở tuần ${DOI}, tới tuần 12 còn ${num(c, 1)} triệu.`} series={[{ id: 'l', name: 'triệu đồng', tone: 'white', points: cum }]}
            marks={[{ x: DOI - 1, label: 'bắt đầu hỏng' }]} tipX={(v) => <em>Hết tuần {v}</em>} x={xs} y={{ min: -3, max: 10, ticks: [0, 3, 6, 9], fmt: (v) => num(v), tip: (v) => signed(v, 1) }} refs={[0]} />
        </figure>
        <figure>
          <figcaption>Fill rate mỗi tuần. Vạch vàng là mức 60% của backtest.</figcaption>
          <LineChart den={den} height={220} label={`Fill rate mỗi tuần: ${khop.map(([a, b]) => `tuần ${a} ${num(b)}%`).join(', ')}.`} series={[{ id: 'k', name: 'fill rate', tone: 'white', points: khop }]}
            marks={[{ x: DOI - 0.5, label: 'bắt đầu hỏng' }]} tipX={(v) => <em>Tuần {v}</em>} x={xs} y={{ min: 0, max: 105, ticks: [0, 30, 60, 90], fmt: (v) => `${num(v)}%` }} refs={[60]} />
        </figure>
      </div>
      <NhatKy label="Mỗi cách báo lần đầu vào lúc nào" cot={['Cách báo', 'Lần đầu', 'Lãi lỗ lúc đó']} dong={CHUONG.map((k) => {
        const n = LUOT[k], x = n === null ? tong(MAY) : tong(MAY.slice(0, n));
        return { id: k, o: [`${TEN[k]}${k === guess ? ' (của bạn)' : ''}`, n === null ? 'không báo' : n < DOI ? `tuần ${n}, nhầm` : `tuần ${n}`, n === null ? '' : <span class={tone(x)}>{doi(x)}</span>] };
      })} />
    </div>
  );
}

function BangChuong({ kieu, guess }) {
  const tk = useMemo(() => thongKe(kieu), [kieu]);
  const CHU = {
    khop: `Cảnh báo theo fill rate báo đúng ở ${num(tk.khop.dung)} trên 1.000 desk, thường vào tuần ${tk.khop.tuan}. Cảnh báo theo drawdown chỉ báo ở ${num(tk.dung.dung)} desk. Hết 12 tuần vẫn còn ${num(tk.quy.im)} desk có lãi dù thuật toán đã hỏng, nên ai chỉ nhìn lãi lỗ cuối quý sẽ để nó chạy tiếp.`,
    thang: `Lần này lệnh vẫn khớp đều, nên cảnh báo theo fill rate gần như không thấy gì: ở ${num(tk.khop.im)} trên 1.000 desk nó không báo lần nào. Cảnh báo theo drawdown báo ở ${num(tk.dung.dung)} desk. Nó báo muộn, nhưng không cần biết thuật toán hỏng vì lý do gì.`,
    khong: `Thuật toán vẫn tốt suốt 12 tuần mà cảnh báo “có một tuần lỗ” vẫn báo ở ${num(tk.tuan.nham)} trên 1.000 desk. Cứ báo nhầm như vậy thì chẳng mấy chốc bạn không để ý tới nó nữa.`,
  };
  return (
    <>
      <NhatKy label="Bốn cách báo trên 1.000 desk" cot={kieu === 'khong' ? ['Cách báo', 'Báo nhầm', 'Không báo'] : ['Cách báo', 'Báo nhầm', 'Báo đúng', 'Thường vào', 'Không báo']}
        dong={CHUONG.map((k) => ({ id: k, o: [`${TEN[k]}${k === guess ? ' (của bạn)' : ''}`, num(tk[k].nham), ...(kieu === 'khong' ? [] : [num(tk[k].dung), `tuần ${tk[k].tuan}`]), num(tk[k].im)] }))} />
      <p class="hint">{kieu === 'khong' ? 'Mỗi desk chỉ tính lần báo đầu tiên.' : `Mỗi desk chỉ tính lần báo đầu tiên. Báo trước tuần ${DOI} là báo nhầm, vì khi đó chưa có gì hỏng.`}</p>
      <p class="verdict" aria-live="polite">{CHU[kieu]}</p>
    </>
  );
}

const LUAT = [['du-thao-api', 'Kết nối API'], ['luat-chung-khoan-2026', 'Luật Chứng khoán'], ['quy-dinh-thuat-toan', 'Giao dịch thuật toán']];
function LuatMoi() {
  const s = HIEN_NAY[LUAT[0][0]];
  return (
    <section class="b40-luat">
      <h3>Luật đang thay đổi ngay lúc này</h3>
      <dl class="age">
        <div><dt>Theo sách</dt><dd>{s.sach} (<Page n={s.trang} />).</dd></div>
        {LUAT.map(([k, ten]) => { const d = HIEN_NAY[k]; return <div key={k}><dt>{ten}</dt><dd>{d.nay} Nguồn: <a href={d.url} target="_blank" rel="noreferrer">{d.nguon}</a>, xem ngày {d.xem}.</dd></div>; })}
      </dl>
      <p class="fine">Trước khi giao dịch thật, bạn nên đọc cả điều khoản dùng API của công ty chứng khoán, vì giới hạn họ đặt ra có thể chặt hơn luật.</p>
    </section>
  );
}

const XEN = Array.from({ length: 12 }, (_, i) => (i % 2 ? -0.2 : 0.2)), DEU = Array(12).fill(0.03);

export default function Bai40() {
  return (
    <LessonShell id={40}
      intro={
        <div class="prose">
          <p>Sáng thứ Hai, <Term k="thuattoan">thuật toán</Term> trong bài này bắt đầu giao dịch bằng tiền thật. Nó dùng <Term k="lenhlo">limit order</Term>, mỗi lệnh 10 <Term k="hopdongtuonglai">hợp đồng</Term>, nên giá đi một <Term k="diem">điểm</Term> là bạn lãi hoặc lỗ 1 triệu đồng.</p>
          <p>Trong backtest, mỗi tuần thuật toán có 20 <Term k="tinhieu">tín hiệu</Term>, <Term k="tylekhop">fill rate</Term> 60%, lãi trung bình 1 triệu đồng, và có lúc <Term k="mdd">drawdown</Term> tới 6 triệu. Mười hai tuần tới, bạn chỉ xem kết quả vào cuối mỗi tuần. Ngoài ra bạn được đặt đúng một cảnh báo tự động.</p>
        </div>
      }
      slip={{
        title: 'Nếu thuật toán hỏng dần, cách nào báo cho bạn sớm nhất mà ít báo nhầm?',
        options: [
          { id: 'tuan', text: 'Báo khi có một tuần lỗ' },
          { id: 'dung', text: 'Báo khi drawdown tới 9 triệu, gấp rưỡi mức từng thấy trong backtest' },
          { id: 'khop', text: 'Báo khi fill rate của hai tuần gộp lại xuống dưới 42%' },
          { id: 'quy', text: 'Không cần cảnh báo, hết 12 tuần xem lãi lỗ là biết' },
        ],
        say: (g) => ({ tuan: 'báo khi có một tuần lỗ', dung: 'báo khi drawdown tới 9 triệu', khop: 'báo khi fill rate dưới 42%', quy: 'xem lãi lỗ cuối quý' })[g],
      }}
      sim={(p) => <VanHanh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            tuan: 'Cảnh báo của bạn báo ngay ở tuần 2, khi chưa có gì hỏng.',
            dung: `Cảnh báo của bạn không báo lần nào, vì drawdown mới ${trieu(sutTuDinh(MAY))}, chưa tới ${HO_SO.dung}.`,
            khop: `Cảnh báo của bạn báo ở tuần 6, lúc tài khoản còn lãi ${trieu(tong(MAY.slice(0, 6)))}.`,
            quy: `Chờ tới cuối quý thì khoản lãi ${trieu(tong(MAY.slice(0, DOI)))} đã thành lỗ ${trieu(-tong(MAY))}.`,
          }[g]} Lãi lỗ phụ thuộc nhiều vào may rủi: thuật toán tốt vẫn lỗ khoảng 3 trong 10 tuần. Fill rate ổn định hơn và thay đổi trước. Sách xếp nó cùng số tín hiệu mỗi tuần vào nhóm <Term k="chibaosom">leading indicator</Term> cho chiến lược dùng limit order (<Page n="153" />).</p>
          <p>Muốn biết thế nào là bất thường, bạn phải viết kỳ vọng ra trước: lợi nhuận mỗi năm, <Term k="mdd">MDD</Term>, <Term k="sharpe">Sharpe</Term> và <Term k="truotgia">slippage</Term> trung bình (<Page n="153" />). Leading indicator chỉ thấy được vài kiểu hỏng. <Term k="nguongdung">Ngưỡng dừng</Term>, thường bằng mấy lần MDD, báo muộn nhưng chặn được cả những kiểu bạn không nghĩ tới.</p>
          <p>Ba tháng đầu cần để ý kỹ nhất. Lúc mới chạy bạn cần <Term k="giamsat">online monitoring</Term>, vì có khi hệ thống không đóng được vị thế và bạn phải tự làm (<Page n="153" />). Theo tác giả, lỗi kỹ thuật dồn vào tháng đầu rồi giảm 90% (<Page n="154" />).</p>
          <p>Có ba lý do thường gặp để chỉnh lại thuật toán: thị trường hoặc luật thay đổi, giả thuyết ban đầu không còn đúng, và giao dịch thật cho biết điều mới (<Page n="154" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <LuatMoi />
          <GhiBan k="cachDungLai">
            <p>Lựa chọn này có thể ảnh hưởng rất lớn tới kết quả dài hạn (<Page n="155" />). Bạn thử tính với mười hai tháng xen kẽ lãi 20% rồi lỗ 20%. Nếu lãi thì rút, lỗ thì bù cho đủ vốn, cuối năm bạn hòa. Nếu để lại hết, cuối năm bạn mất {pct(-deLai(XEN), 1)}. Còn khi tháng nào cũng lãi 3% thì rút ra được {pct(rutLai(DEU))}, để lại được {pct(deLai(DEU), 1)}.</p>
          </GhiBan>
          <p>Giờ quay lại thuật toán bạn đang mang theo trên desk, ở bước cuối cùng. Equity curve dưới đây luôn tính theo cách để lãi lại, dù bạn vừa chọn cách nào.</p>
          <ChayBuoc n={9} />
        </>
      }
    />
  );
}
