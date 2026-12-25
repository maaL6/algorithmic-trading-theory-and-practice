import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { giua, useTien, useTron } from '../../core/nhip.js';
import { FPT, NGAY, NGAY_HIEN } from '../b14/gia-fpt.js';
import { BieuDoNen } from '../b14/nen.jsx';
import { BUOC, CA, CAO_NHAT, CUOI, DEN_DINH, DINH_GIA, laiCa, LUAT, luatHoiQuy, MUA, MUC, MUC_MUA, muaGiu, namTram, PHI, SAU, SO_LAN, THAP_LAI, THAT, trungBinhCa, VON_CA, XEM } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b15.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const mauT = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const tr = (x) => `${signed(x, 1)} triệu`;
const TRUC = { y: { min: 72000, max: 102000, ticks: [75000, 80000, 85000, 90000, 95000, 100000] }, vach: [{ t: 3, ten: '1/3' }, { t: 26, ten: '1/4' }, { t: 46, ten: '4/5' }] };
const mucHien = (ban) => [{ ten: 'mua', v: MUC_MUA, kieu: 'cham' }, { ten: 'gia', v: DINH_GIA, kieu: 'tc' }, ...(ban <= 102000 && ban !== DINH_GIA ? [{ ten: 'ban', v: ban, kieu: 'trang' }] : [])];
const chuMuc = (ban) => `Vạch chấm là mức mua 75.000. ${ban === DINH_GIA ? 'Vạch vàng là 85.000, vừa là giá trị bạn ước vừa là mức bạn đặt bán.' : 'Vạch vàng là giá trị bạn ước, 85.000. Vạch trắng là mức bạn đặt bán.'}`;

// Cuộn về đầu bảng khi kết quả hiện phía trên nút vừa bấm.
const veDau = (ref) => setTimeout(() => { const y = ref.current?.getBoundingClientRect().top; if (y < 0) ref.current.scrollIntoView({ block: 'start' }); }, 0);

function Ca1({ guess, play, keep }) {
  const goc = useRef(null), dat = Number(guess) * 1000, buoc = play.buoc ?? 0, den = [0, DEN_DINH, CUOI][buoc];
  const k = luatHoiQuy(dat), l = k.lenh[0], daBan = !l.treo && l.t1 <= den;
  const somRet = (FPT[DEN_DINH + 1][0] / MUC_MUA) * (1 - PHI) - 1, ket = play.som ? somRet : k.ret;
  const dau = [{ t: 0, v: MUC_MUA, mua: true }, ...(daBan ? [{ t: l.t1, v: l.ban, mua: false }] : play.som ? [{ t: DEN_DINH + 1, v: FPT[DEN_DINH + 1][0], mua: false }] : [])];
  const treo = FPT[den][3] / MUC_MUA - 1;
  const denVe = Math.round(useTron(den, buoc, 900)); // nến hiện dần, còn chữ đổi ngay
  const di = (patch) => { keep(patch); veDau(goc); };
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Phần 1: lệnh bán của bạn</h3><span>FPT, mở tới {NGAY_HIEN[den]}/2022</span></div>
      <p class="lead-in">
        {buoc === 0 && <>Ngay trong phiên 24/2, giá chạm 75.000 và bạn đã mua được. Lệnh bán của bạn là một <Term k="lenhlo">lệnh LO</Term> chờ sẵn ở <b>{num(dat)} đồng</b>, đúng như bạn đã chọn.</>}
        {buoc === 1 && (daBan
          ? <><b>Lệnh bán {num(dat)} đã khớp ngày {NGAY_HIEN[l.t1]}</b>{l.ban > dat ? `, ở giá mở cửa ${num(l.ban)}` : ''}. Hôm nay là 14/4, giá vừa lên tới {num(CAO_NHAT)}, còn bạn thì đang giữ tiền mặt.</>
          : <><b>Lệnh bán {num(dat)} chưa khớp.</b> Hôm nay là 14/4, giá vừa lên tới {num(CAO_NHAT)} rồi đóng cửa ở {num(FPT[den][3])}. Bạn đang lãi {pct(treo, 1)} trên giấy.</>)}
        {buoc === 2 && <><b>{daBan || play.som ? `Bạn lãi ${pct(ket, 1)} sau phí.` : `Lệnh bán ${num(dat)} không khớp lần nào. Bạn vẫn còn giữ cổ phiếu, tính theo giá cuối cùng thì được ${signedPct(ket, 1)}.`}</b> {daBan || play.som ? `Sau đó giá xuống thấp nhất là ${num(THAP_LAI)} vào ngày 10/5, vẫn cao hơn mức mua ${num(MUC_MUA)} của bạn ${num(THAP_LAI - MUC_MUA)} đồng, nên bạn không có dịp mua lại. Giá đọc từ hình có thể lệch tới 100 đồng, nên ngoài đời lệnh mua đó có thể đã khớp.` : `Khoản lãi ${pct(FPT[DEN_DINH][3] / MUC_MUA - 1, 1)} hôm 14/4 đã mất gần một nửa.`}</>}
      </p>
      <BieuDoNen nen={FPT} ngay={NGAY} den={denVe} {...TRUC} muc={mucHien(dat)} dau={dau.filter((d) => d.t <= denVe)} che="chưa mở" label={`Biểu đồ nến FPT tới ${NGAY_HIEN[den]}, mức mua 75.000, mức bán ${num(dat)}`} />
      <p class="fine">{chuMuc(dat)}</p>
      <div class="actions">
        {buoc === 0 && <button type="button" class="btn led solid" onClick={() => di({ buoc: 1 })}>Mở tiếp tới 14/4</button>}
        {buoc === 1 && (daBan
          ? <button type="button" class="btn led solid" onClick={() => di({ buoc: 2 })}>Mở nốt tới 25/5</button>
          : <><button type="button" class="btn led solid" onClick={() => di({ buoc: 2, som: false })}>Giữ lệnh {num(dat)}</button><button type="button" class="btn led" onClick={() => di({ buoc: 2, som: true })}>Không chờ nữa, bán đầu phiên sau</button></>)}
      </div>
      {buoc === 2 && <ThuMucBan dat={dat} play={play} keep={keep} />}
    </section>
  );
}

function ThuMucBan({ dat, play, keep }) {
  const [v, setV] = useState(play.ban ?? dat), r = luatHoiQuy(v), l = r.lenh[r.lenh.length - 1], daKeo = play.ban !== undefined;
  const sach = luatHoiQuy(100000).ret;
  return (
    <div class="verdict b14-loi">
      <p><b>Bây giờ bạn đã biết hết giá. Hãy kéo để tìm mức bán cho lãi cao nhất.</b></p>
      <div class="controls"><Slider label="Đặt bán ở" min={MUC[0]} max={MUC[MUC.length - 1]} step={BUOC} value={v} onInput={setV} onChange={(x) => keep({ ban: x })} fmt={(x) => `${num(x)} đồng`} /></div>
      <p>Bán ở {num(v)}: <b class={mau(r.ret)}>{signedPct(r.ret, 1)}</b> sau phí. {l.treo ? 'Lệnh không khớp lần nào nên phải giữ tới cuối.' : `${r.lenh.length === 1 ? 'Khớp' : `${r.lenh.length} round trip, lần cuối khớp`} ngày ${NGAY_HIEN[l.t1]} ở ${num(l.ban)}.`}</p>
      {daKeo && (
        <>
          <figure class="solo">
            <figcaption>Lãi sau phí theo mức đặt bán. Chấm tròn là mức bạn đang chọn.</figcaption>
            <LineChart height={210} label="Lãi tăng dần theo mức bán tới 95.500 rồi rơi thẳng xuống" series={[{ id: 'r', name: 'lãi', tone: 'white', end: false, points: MUC.map((m) => [m / 1000, luatHoiQuy(m).ret * 100]) }]}
              dots={[{ x: v / 1000, y: r.ret * 100, tone: mau(r.ret), big: true }]} tipX={(x) => <em>Bán ở {num(x * 1000)}</em>}
              x={{ min: 77, max: 105, ticks: [80, 85, 90, 95, 100, 105], fmt: num, label: 'Nghìn đồng' }} y={{ min: 0, max: 30, ticks: [0, 10, 20, 30], fmt: (x) => `${num(x)}%`, tip: (x) => `${signed(x, 1)}%` }} />
          </figure>
          <p>Mức tốt nhất là 95.500, được {signedPct(luatHoiQuy(95500).ret, 1)}. Nhưng chỉ cần đặt cao hơn 500 đồng là lệnh không bao giờ khớp, và bạn chỉ còn {signedPct(luatHoiQuy(96000).ret, 1)}. Mức cho lãi cao nhất nằm ngay sát chỗ kết quả tụt hẳn, mà phải đợi mọi chuyện xong rồi bạn mới biết chỗ đó ở đâu.</p>
          <TableView title="Xem bảng của sách: ba mức ước, ba cách làm" head={['Ước FPT đáng', 'Sách gợi ý', 'Kết quả sau 62 phiên']}
            rows={[['65.000', 'Không làm gì', '0%'], ['85.000', 'Mua ở 75.000, bán ở 100.000', signedPct(sach, 1)], ['115.000', 'Mua và giữ', signedPct(muaGiu, 1)]]} />
        </>
      )}
    </div>
  );
}

const TEN = { them: 'Mua thêm 50 triệu', giu: 'Giữ nguyên', cat: 'Cắt lỗ' };
function Ca2({ chon = [], keep }) {
  const goc = useRef(null), [xem, setXem] = useState(chon.length ? chon.length - 1 : 0), i = Math.min(xem, chon.length), c = CA[i], da = chon[i];
  const p = useTien(chon.length, 900);
  const nay = c.gia[XEM], sau = c.gia[XEM + SAU], lai = da && laiCa(c, da);
  const tong = (a, b, f) => CA.slice(a, b).reduce((s, x, j) => s + laiCa(x, f ? f(x) : chon[a + j]), 0);
  const het = chon.length === CA.length;
  const pts = (a, b) => c.gia.slice(a, b + 1).map((v, j) => [a + j - XEM, v / 1000]);
  const di = (j) => { setXem(j); veDau(goc); };
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Phần 2: giá rẻ, hay công ty đã yếu đi?</h3><span>Công ty {i + 1} trên {CA.length}, giá mô phỏng</span></div>
      <p class="lead-in">Bạn ước <Term k="giatrinoitai">intrinsic value</Term> của công ty này là 85.000 đồng (vạch vàng) và đã mua {VON_CA} triệu đồng cổ phiếu ở giá 76.500. Bây giờ giá vừa rơi xuống {num(nay)}. Có hai khả năng: giá chỉ lệch đi một thời gian rồi sẽ quay về, hoặc giá trị thật đã giảm 30% mà bạn chưa biết. {i === 0 && !da && 'Bạn sẽ gặp sáu công ty, lẫn cả hai loại.'}</p>
      <p class={`b15-tin ${c.tin ? '' : 'trong'}`}>{c.tin ? <><b>Bạn đọc thêm tin:</b> {c.tin}</> : 'Lần này bạn chỉ có biểu đồ giá.'}</p>
      <LineChart height={230} den={da && p < 1 ? giua(0, SAU, p) : undefined} label={da ? `Sau ${SAU} phiên, giá là ${num(sau)}` : `Giá hiện tại là ${num(nay)}`}
        series={[{ id: 'a', name: 'giá', tone: 'white', points: pts(0, XEM), end: !da }, ...(da ? [{ id: 'b', name: 'sau đó', tone: sau > nay ? 'up' : 'down', points: pts(XEM, XEM + SAU) }] : [])]}
        x={{ min: -XEM, max: SAU, ticks: [-60, -30, 0, 30, 60], fmt: (v) => (v === 0 ? 'hôm nay' : signed(v)), label: 'Phiên' }} y={{ min: 50, max: 102, ticks: [55, 70, 85, 100], fmt: num, tip: (v) => `${num(v, 1)} nghìn` }} refs={[THAT / 1000]} tipX={(v) => <em>Phiên {signed(v)}</em>} />
      {!da ? (
        <div class="btn-row">{Object.entries(TEN).map(([k, t]) => <button key={k} type="button" class="btn led" onClick={() => { keep({ chon: [...chon, k] }); setXem(i); }}>{t}</button>)}</div>
      ) : (
        <div class="verdict b14-loi">
          <p><b>{c.hong ? 'Công ty này đã yếu đi thật: giá trị chỉ còn 59.500.' : 'Công ty này vẫn ổn: giá trị vẫn là 85.000.'}</b> Bạn chọn {TEN[da].toLowerCase()}, kết quả là <b class={mauT(lai)}>{tr(lai)}</b>. {Object.keys(TEN).filter((k) => k !== da).map((k, j) => `${j ? 'còn' : 'Nếu'} ${TEN[k].toLowerCase()} thì ${tr(laiCa(c, k))}`).join(', ')}.</p>
          {!het && <div class="actions"><button type="button" class="btn led solid" onClick={() => di(chon.length)}>Công ty tiếp theo</button></div>}
        </div>
      )}
      {het && (
        <>
          <table class="quote b15-bang">
            <thead><tr><th scope="col" /><th scope="col">Bạn</th><th scope="col">Luôn mua thêm</th><th scope="col">Luôn cắt lỗ</th></tr></thead>
            <tbody>{[['Chỉ có biểu đồ', 0, 3], ['Có đọc tin', 3, 6]].map(([t, a, b]) => (
              <tr key={t}><th scope="row">{t}</th>{[tong(a, b), tong(a, b, () => 'them'), tong(a, b, () => 'cat')].map((v, j) => <td key={j} class={mauT(v)}>{signed(v, 1)}</td>)}</tr>
            ))}</tbody>
          </table>
          <p class="fine">Tổng lãi lỗ của ba công ty trong mỗi nhóm, tính bằng triệu đồng, chưa trừ phí.</p>
          <p>Biểu đồ cũng cho gợi ý, nhưng gợi ý đó yếu. Nếu chỉ nhìn xem giá đã rơi bao nhiêu trong 15 phiên gần nhất thì nhiều nhất cũng chỉ đoán đúng 69% trong 1.000 công ty mô phỏng, trong khi tung đồng xu đã đúng 50%. Muốn đoán tốt hơn thì phải tìm hiểu việc làm ăn của công ty. Còn ngoài đời, tin tức hiếm khi rõ ràng như ở đây.</p>
          <TableView title="Xem ba lựa chọn này trên 500 công ty mỗi loại" head={['Trung bình, triệu đồng', ...Object.values(TEN)]}
            rows={['Công ty vẫn ổn', 'Công ty đã yếu đi'].map((ten, k) => [ten, ...Object.keys(TEN).map((x) => signed(trungBinhCa()[k][x], 1))])} />
        </>
      )}
    </section>
  );
}

const DOAN = [{ v: 'nhieu', ten: 'Nhẹ đi nhiều' }, { v: 'it', ten: 'Nhẹ đi chút ít' }, { v: 'khong', ten: 'Không nhẹ hơn' }];
function Ca3({ doan, keep, unlock, read }) {
  const [d, setD] = useState(doan), p = useTien(doan, 900);
  const hang = (hong) => LUAT.map((l) => { const x = namTram(l.id, hong); return { id: l.id, ten: l.ten, note: `${num(x.lenh, 1)} lệnh`, v: Math.abs(x.ret) * 100, tone: mau(x.ret) }; });
  const a = namTram('khong', true), b = namTram('lai', true), c = namTram('nghi', true), dau = (ds, s) => (v) => `${s}${num(v, 1)}%`;
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 3: thuật toán không đọc tin</h3><span>{SO_LAN} lần chạy, 250 phiên mỗi lần</span></div>
      <p class="lead-in">Thuật toán chỉ thấy giá. Luật của nó là mua khi giá xuống 76.500 và bán khi giá lên 85.000. Giữa chừng công ty yếu đi mà thuật toán không biết, nên trung bình nó lỗ {pct(-a.ret, 1)}. Bây giờ bạn thêm <Term k="catlo">stop-loss</Term> vào luật: <b>lỗ 10% thì cắt, sau đó thấy rẻ thì lại mua.</b></p>
      <Segments label="Khoản lỗ trung bình sẽ thế nào?" value={doan ?? d} options={DOAN} onChange={setD} disabled={!!doan} />
      {!doan ? <div class="actions"><button type="button" class="btn led solid" disabled={!d} onClick={() => { keep({ doan: d }); unlock(); }}>Chạy {SO_LAN} lần</button></div> : (
        <div class="verdict b14-loi">
          <p><b>Không nhẹ hơn: lỗ trung bình là {pct(-b.ret, 1)}, còn nặng hơn trước. {doan === 'khong' ? 'Bạn đoán trúng.' : `Bạn đoán là ${DOAN.find((x) => x.v === doan).ten.toLowerCase()}.`}</b> Sau khi cắt lỗ, thuật toán lại so giá với con số 85.000 cũ, thấy vẫn rẻ nên mua lại, rồi lại phải cắt lỗ. Một lần lỗ to biến thành trung bình {num(b.lo, 1)} lần lỗ nhỏ.</p>
          <div class="two">
            <figure><figcaption>Khi công ty yếu đi giữa chừng</figcaption><Bars label="Lỗ trung bình khi công ty yếu đi" tien={p} rows={hang(true)} fmt={dau(0, '−')} max={20} /></figure>
            <figure><figcaption>Khi công ty vẫn ổn</figcaption><Bars label="Lãi trung bình khi công ty vẫn ổn" tien={p} rows={hang(false)} fmt={dau(0, '+')} max={20} /></figure>
          </div>
          <p>Nếu chỉ cắt lỗ một lần rồi nghỉ hẳn thì mức lỗ còn {pct(-c.ret, 1)}, mà khi công ty vẫn ổn thì cũng chẳng thiệt bao nhiêu. Nghỉ ở đây nghĩa là thuật toán dừng lại và chờ bạn ước lại intrinsic value.</p>
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
        </div>
      )}
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  const chon = play.chon ?? [], xong1 = play.buoc === 2;
  return (
    <div class="b14-ca">
      <Ca1 guess={guess} play={play} keep={keep} />
      {xong1 ? <Ca2 chon={chon} keep={keep} /> : <p class="fine">Khi mở hết biểu đồ, bạn sẽ sang phần 2.</p>}
      {chon.length === CA.length && <Ca3 doan={play.doan} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">Giá FPT được đọc lại từ Hình 04 của sách (<Page n="47" />) nên có thể lệch chừng 100 đồng, và đây không phải lời khuyên mua bán FPT. Phần 2 và phần 3 đều là mô phỏng{play.doan !== undefined && ', được dựng sao cho giá luôn trôi dần về giá trị thật. Ngoài đời thì không có gì bảo đảm điều đó'}.{chon.length === CA.length && ' Sáu công ty ở phần 2 là ba lần chạy đầu tiên của mỗi loại, web không chọn lọc.'}</p>
    </div>
  );
}

export default function Bai15() {
  return (
    <LessonShell id={15}
      intro={
        <div class="prose">
          <p>Vẫn là cổ phiếu FPT năm 2022, nhưng lần này bạn không mua theo đà giá. Bạn đã tự tìm hiểu việc làm ăn của công ty và ước <Term k="giatrinoitai">intrinsic value</Term> của mỗi cổ phiếu là 85.000 đồng.</p>
          <p>Ngày 24/2, giá rơi xuống 75.000, rẻ hơn mức bạn ước nên bạn mua. Bây giờ bạn phải đặt sẵn một lệnh bán, vì bạn sẽ không ngồi canh giá.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn đặt lệnh bán ở giá nào?',
        options: [
          { id: '85', text: '85.000, đúng bằng mức mình ước' },
          { id: '95', text: '95.000, vì giá thường chạy quá đà' },
          { id: '100', text: '100.000, như bảng gợi ý trong sách' },
        ],
        say: (g) => `bán ở ${g}.000 đồng`,
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === '85' && 'Bạn bán được ở 85.670, sau đó giá còn lên tới 95.560. '}
            {g === '95' && 'Lệnh 95.000 đã khớp, và sau đó giá chỉ lên thêm 560 đồng. '}
            {g === '100' && <>Mức 100.000 trong bảng của sách (<Page n="48" />) không khớp lần nào ngay trên Hình 04. </>}
            Ba mức bán cho ba kết quả rất khác nhau, dù cùng một ý tưởng là giá đi quá xa rồi sẽ quay về.
          </p>
          <p>Đó là <Term k="hoiquy">mean reversion</Term>. Trong một tuần, việc làm ăn của công ty gần như không đổi còn giá thì lên xuống liên tục, nên người theo chiến lược này mua khi giá thấp hơn hẳn giá trị và bán khi giá quá cao (<Page n="47" />).</p>
          <p>Cái khó là ước cho đúng giá trị. Cùng một biểu đồ, ai ước 65.000 thì đứng ngoài, còn ai ước 115.000 thì mua và giữ (<Page n="48" />). Vì có thể ước sai, người ta chỉ mua khi giá rẻ hơn hẳn mức mình ước. Khoảng chừa ra đó gọi là <Term k="bienantoan">margin of safety</Term>, một khái niệm ngoài sách.</p>
          <p>Giá trị cũng thay đổi theo kinh tế, chính sách và đối thủ. Khi đó giá càng giảm thì luật càng thấy rẻ, nên phải có người ước lại. Theo sách, rủi ro lớn nhất là sau nhiều năm nghiên cứu vẫn không tìm ra cách định giá phù hợp (<Page n="49" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Nếu desk chọn mean reversion thì mức bình thường sẽ do thuật toán tính bằng trung bình của các phiên trước, thay cho con số 85.000. Bạn hãy nhớ thêm hai dòng luật: lỗ tới đâu thì cắt, và cắt lỗ rồi thì khi nào mới được mua lại.</p>
          <p>Ở bài 40, thuật toán đang chạy bằng tiền thật thì có desk khác nhanh hơn chen vào, và bạn phải tự nhận ra lúc nó mất lợi thế.</p>
        </>
      }
    />
  );
}
