import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { E_BOT, GIA, KHOE, LAP, PHI, PHIEN, PHUT, SAU_PHIEU, SEED, SO_MO, VON, chay, chamMuc, coIt, haiTheGioi, hoa, matKhi, thi } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b24.css';

const tr = (v) => `${signed(v, 1)} triệu`;
const TIN = [
  '',
  'Lúc 13:08 bot đã làm đúng như bạn chọn, ở giá −0,3%. Tới giờ vẫn chưa hãng nào khác đăng tin, còn lệnh bán thì cứ dồn dập.',
  'Vẫn chưa có ai xác nhận, cũng chưa có ai bác bỏ. Các bot khác tiếp tục bán.',
  'Một phóng viên của chính hãng tin đó viết: tài khoản đã bị kẻ khác chiếm, không có vụ nổ nào.',
  'Nhà Trắng xác nhận đó là tin giả. Giá đã về đúng chỗ cũ.',
];
const LAM = { ban: 'bán hết ngay', nua: 'bán một nửa', cho: 'chờ nguồn thứ hai', mua: 'mua thêm một nửa' };
const dien = (u) => (u === 0 ? 'toàn tiền mặt' : u < 1 ? `${num(u * VON)} triệu` : `${num(u, u % 1 ? 1 : 0)} tỷ đồng`);

function DongTin({ guess, play, keep }) {
  const hd = play.hd ?? '', m = hd.length, xong = m === 3, kq = useRef(null);
  const v = chay(guess, hd), buoc = m + 1;
  const diem = GIA.filter(([t]) => t <= [1, 2, 3, 5, 10][buoc]);
  const lam = (h) => { keep({ ...play, hd: hd + h }); if (m === 2) setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>{PHUT[buoc].gio}, giá {signed(PHUT[buoc].g, 1)}%</h3><span>Đường giá mô phỏng</span></div>
      <p class="b24-tin" aria-live="polite">{TIN[buoc]}</p>
      <LineChart height={210} label={`Giá so với trước khi có tin, tới ${PHUT[buoc].gio} là ${signed(PHUT[buoc].g, 1)}%.`}
        series={[{ id: 'gia', name: 'giá', tone: 'white', points: diem }]} tipX={(x) => `13:${String(7 + Math.round(x)).padStart(2, '0')}`}
        x={{ min: 0, max: 10, ticks: [0, 5, 10], fmt: (x) => `13:${String(7 + x).padStart(2, '0')}`, label: '' }}
        y={{ min: -1.05, max: 0.15, ticks: [0, -0.3, -0.6, -0.9], fmt: (x) => `${signed(x, 1)}%` }} />
      <div class="stats b24-hai">
        <Stat label="Bot đang giữ" value={dien(xong ? 1 : v.giu)} note={xong ? 'đã đưa về như lúc đầu' : v.giu ? 'cổ phiếu, tính theo giá lúc 13:07' : 'không còn cổ phiếu nào'} />
        <Stat label={xong ? 'Kết quả sau phí' : 'Nếu dừng ở đây'} value={tr(v.lai)} note={xong ? 'trên 1 tỷ đồng ban đầu' : 'đã tính phí, trên 1 tỷ đồng'} />
      </div>
      {!xong && (
        <div class="actions">
          <button type="button" class="btn led solid" onClick={() => lam('g')}>{v.giu ? 'Giữ nguyên, chờ tin tiếp theo' : 'Đứng ngoài, chờ tin tiếp theo'}</button>
          <button type="button" class="btn led" onClick={() => lam('d')}>{v.giu ? 'Bán hết' : 'Mua lại'} ở giá {signed(PHUT[buoc].g, 1)}%</button>
        </div>
      )}
      {xong && (
        <div class="verdict" tabIndex={-1} ref={kq}>
          <p><b>{Math.abs(v.lai) < 0.05 ? 'Bạn không mất đồng nào.' : v.lai < 0 ? `Bạn mất ${num(-v.lai, 1)} triệu vì một dòng tin sai.` : `Bạn lãi ${num(v.lai, 1)} triệu.`}</b> Chuyện này có thật: ngày 23/4/2013, tài khoản Twitter của hãng tin AP bị chiếm và đăng đúng tin này. Chứng khoán Mỹ giảm 0,9% rồi phục hồi hoàn toàn (<Page n="74" />).</p>
          <p class="b24-cach-nho">Nhưng một lần chưa nói lên điều gì. Nếu cũng dòng tin đó mà là tin thật, và giá rơi tới 3%, thì kết quả sẽ khác hẳn:</p>
          <table class="quote b24-bang">
            <thead><tr><th scope="col">Cách làm lúc 13:08</th><th scope="col">Nếu tin giả</th><th scope="col">Nếu tin thật</th></tr></thead>
            <tbody>{Object.keys(SAU_PHIEU).map((k) => { const h = haiTheGioi(k); return <tr key={k} class={k === guess ? 'b24-phieu' : ''}><th scope="row">{LAM[k]}{k === guess && <small>bạn đã chọn</small>}</th><td>{signed(h.gia, 1)}</td><td>{signed(h.that, 1)}</td></tr>; })}</tbody>
          </table>
          <p class="hint">Bảng tính cho trường hợp bạn không đổi ý sau 13:08. Đơn vị là triệu đồng, đã trừ phí {num(PHI, 2)}% cho một <Term k="vonggiaodich">round trip</Term>. Bài này giả định rằng nếu tin thật thì lúc nguồn thứ hai xác nhận, giá đã rơi 1,5%, và cuối cùng rơi 3%.</p>
        </div>
      )}
    </div>
  );
}

const TEN = { ban: 'Bán ngay', cho: 'Chờ nguồn thứ hai', giu: 'Giữ tới cùng' };
function KhiNao({ play, keep }) {
  const q = play.q ?? 10, e = play.e ?? 0.3, thay = play.thay ?? [];
  const [cham, setCham] = useState(null); // mức vừa chốt trượt: 'som' (chưa đáng bán) hoặc 'muon' (đáng bán từ mức thấp hơn)
  const mat = matKhi(q / 100, e), re = Object.keys(mat).reduce((a, k) => (mat[k] < mat[a] - 1e-9 ? k : a), 'giu');
  const dat = (p) => { setCham(null); keep({ ...play, q, e, ...p }); };
  const chot = () => { const k = chamMuc(q / 100, e); if (k === 'dung') dat({ thay: [...thay, e] }); else setCham(k); };
  const du = thay.includes(0.3) && thay.includes(0.9);
  return (
    <>
      <div class="lead b24-cach">
        <h2>Tin chắc tới mức nào thì nên bán ngay?</h2>
        <p>Những tin kiểu này sẽ còn tới nhiều lần nữa. Bạn hãy tìm mức tin chắc thấp nhất mà từ đó bán ngay bắt đầu ít thiệt hơn chờ, rồi chốt mức đó. Làm một lần cho bot nhanh, bán được khi giá mới rơi 0,3%, và một lần cho bot chậm, bán được thì giá đã rơi 0,9%.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Số tiền mất trung bình mỗi lần có tin</h3><span>Đang giữ 1 tỷ đồng cổ phiếu</span></div>
        <div class="controls">
          <Segments label="Lúc bot bán được, giá đã rơi" value={e} options={E_BOT.map((x) => ({ v: x, ten: `${num(x, 1)}%` }))} onChange={(x) => dat({ e: x })} />
          <Slider label="Khả năng tin là thật" value={q} min={0} max={100} step={1} fmt={(x) => `${x}%`} onInput={(x) => dat({ q: x })} />
        </div>
        <Bars label="Số tiền mất trung bình" max={30} fmt={(x) => `${num(x, 1)} triệu`} rows={Object.keys(mat).map((k) => ({ id: k, ten: TEN[k], v: mat[k], tone: k === re ? 'white' : 'mo', note: k === re ? 'mất ít nhất' : '' }))} />
        <div class="actions"><button type="button" class="btn led solid" disabled={thay.includes(e)} onClick={chot}>{thay.includes(e) ? `Đã chốt cho mức ${num(e, 1)}%` : `Chốt: tin chắc từ ${q}% thì bán ngay`}</button></div>
        <p class="hint" role="status">{du
          ? <>Nếu bot bán được ở −0,3%, chỉ cần tin chắc hơn {pct(hoa(0.3))} là nên bán ngay. Nếu tới −0,9% mới bán được thì phải chắc hơn {pct(hoa(0.9))}, vì bán ở giá đó cũng không tránh thêm được bao nhiêu.</>
          : cham === 'som' ? `Chưa đúng: mới tin chắc ${q}% thì chờ nguồn thứ hai vẫn mất ít hơn. Bạn kéo lên thêm.` : cham === 'muon' ? 'Chưa phải mức thấp nhất: kéo lùi lại một chút thì bán ngay vẫn còn ít thiệt hơn chờ.'
            : thay.includes(e) ? `Đúng mức rồi. Giờ bạn chọn mức đã rơi ${thay.includes(0.3) ? '0,9' : '0,3'}% và tìm lại.` : 'Kéo tới khi thanh “Bán ngay” vừa ngắn hơn thanh “Chờ nguồn thứ hai”, rồi chốt.'}</p>
      </div>
    </>
  );
}

const Day = ({ day, ten }) => (
  <div class="b24-day" role="img" aria-label={`${ten}: đúng ${day.filter(Boolean).length} trên ${day.length} phiên`}>
    {day.map((x, i) => <span key={i} class={x ? 'dung' : ''}>{x ? '✓' : '✕'}</span>)}
  </div>
);

function BanHang({ play, keep, unlocked, unlock, read }) {
  const [keoToi, setKeo] = useState(15), kq = useRef(null);
  const v = useMemo(() => thi(SEED, 1000), []), doan = play.doan, n = play.n ?? 1000;
  const cuoc = useMemo(() => thi(SEED, n), [n]);
  const mo = () => { keep({ ...play, doan: keoToi, n: 1000 }); unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead b24-cach">
        <h2>Có người chào bán mô hình AI</h2>
        <p>Họ nói mô hình này đoán được thị trường tăng hay giảm, nên bạn khỏi phải tự đọc tin nữa. Giá là 100 triệu đồng một năm, còn bằng chứng là kết quả 20 phiên gần nhất.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Đoán đúng {v.dung} trên {PHIEN} phiên</h3><span>Mô phỏng</span></div>
        <Day day={v.day} ten="Hai mươi phiên dùng để chào hàng" />
        {doan === undefined ? (
          <>
            <Slider label="Theo bạn, 20 phiên tới nó đúng mấy phiên?" value={keoToi} min={0} max={PHIEN} fmt={(x) => `${x} phiên`} onInput={setKeo} />
            <div class="actions"><button type="button" class="btn led solid" onClick={mo}>Cho nó chạy 20 phiên mới</button></div>
          </>
        ) : (
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p>Trong 20 phiên mới, nó đúng <b>{v.dungSau}</b> phiên. Bạn đoán {doan}.</p>
            <Day day={v.sau} ten="Hai mươi phiên mới" />
            <p class="b24-cach-nho">Mô hình này thật ra chỉ là một đồng xu. Người bán đã tung 1.000 đồng xu, mỗi đồng 20 lần, rồi đem đồng đoán đúng nhiều nhất đi chào bạn. Bạn thử đổi số đồng xu xem sao:</p>
            <Segments label="Số đồng xu tham gia" value={n} options={SO_MO.map((x) => ({ v: x, ten: num(x) }))} onChange={(x) => keep({ ...play, n: x })} />
            <div class="stats b24-hai">
              <Stat label="Đồng tốt nhất lượt này" value={`${cuoc.dung} trên ${PHIEN}`} note="phiên đoán đúng" />
              <Stat label={`Xác suất có đồng đúng từ ${KHOE} phiên`} value={pct(coIt(n), coIt(n) < 0.1 || coIt(n) > 0.99 ? 1 : 0)} note={`khi tung ${num(n)} đồng xu`} />
            </div>
            <p class="hint">Lượt 1.000 đồng xu ở trên là do web chọn sẵn cho dễ thấy. Nếu lặp lại {LAP.so} lượt như vậy thì {LAP.dat} lượt có đồng đúng từ {KHOE} phiên trở lên, nhưng sang 20 phiên sau đó, đồng tốt nhất chỉ đúng trung bình {num(LAP.sau, 1)} phiên.</p>
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
          </div>
        )}
      </div>
    </>
  );
}

function PhongTin(p) {
  const play = p.play ?? {}, q = { ...p, play }, du = [0.3, 0.9].every((x) => play.thay?.includes(x));
  return (
    <>
      <div class="lead">
        <h2>Bot đã làm theo bạn, và tin mới vẫn tiếp tục tới</h2>
        <p>Cứ một lúc lại có thêm một tin. Bạn vẫn được đổi ý cho tới khi mọi chuyện rõ ràng.</p>
      </div>
      <DongTin {...q} />
      {play.hd?.length === 3 && <KhiNao {...q} />}
      {(du || play.doan !== undefined) && <BanHang {...q} />}
      {!p.unlocked && <p class="fine">Phần giải thích sẽ mở sau khi bạn làm xong ba phần: các dòng tin, mức tin chắc để bán ngay, và mô hình AI.</p>}
    </>
  );
}

const MO_DAU = {
  ban: 'Bạn cho bot bán hết ngay. Không đổi ý thì gặp tin giả mất 4,2 triệu, còn gặp tin thật cũng chỉ mất từng đó.',
  nua: 'Bạn cho bot bán một nửa. Gặp tin giả thì mất ít đi một nửa, nhưng gặp tin thật thì phần còn giữ vẫn lỗ nặng.',
  cho: 'Bạn cho bot chờ nguồn thứ hai. Năm 2013 làm vậy thì không mất gì, nhưng gặp tin thật thì mất 16,2 triệu.',
  mua: 'Bạn cho bot mua thêm. Năm 2013 làm vậy thì lãi một chút, còn gặp tin thật thì mất nhiều nhất trong bốn cách.',
};

export default function Bai24() {
  return (
    <LessonShell id={24}
      intro={
        <div class="prose">
          <p>13 giờ 07, giờ New York. Tài khoản Twitter của một hãng tin lớn đăng: có vụ nổ ở Nhà Trắng, Tổng thống bị thương. Bot của bạn đang giữ 1 tỷ đồng cổ phiếu Mỹ (tiền giả định).</p>
          <p>Một phút sau, giá đã rơi 0,3% và vẫn đang rơi. Chưa hãng nào khác đưa tin, còn bot thì cần lệnh của bạn ngay bây giờ.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn cho bot làm gì?',
        options: [
          { id: 'ban', text: 'Bán hết ngay, vì chậm một phút là lỗ thêm' },
          { id: 'nua', text: 'Bán một nửa cho chắc' },
          { id: 'cho', text: 'Chờ nguồn thứ hai xác nhận rồi mới bán' },
          { id: 'mua', text: 'Mua thêm một nửa, vì giá đang rẻ' },
        ],
        say: (g) => LAM[g],
      }}
      sim={(p) => <PhongTin {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Bán ngay thì luôn mất phần giá đã rơi cộng phí. Bot càng nhanh thì mất càng ít, nên không cần tin quá chắc. Bot chậm thì bán ngay cũng không tránh được bao nhiêu.</p>
          <p>Sách gom ba công nghệ vào mục này. Đầu tiên là ảnh vệ tinh, cơ bản nhất là đếm xe để đánh giá một chuỗi bán lẻ (<Page n="73" />). Đây là một loại <Term k="thaythe">alternative data</Term>, và sách cho rằng chưa khả thi ở Việt Nam vì thị trường còn nhỏ (<Page n="74" />). Thứ hai là <Term k="camtinh">sentiment strategy</Term>, tức là đọc tin tức và mạng xã hội rồi tự vào lệnh. Lúc sách ra đời, chưa có bằng chứng cách này có lợi thế ở Việt Nam (<Page n="74" />).</p>
          <p>Thứ ba là <Term k="hocmay">machine learning</Term>. Nó mạnh ở nơi có quy luật rõ, còn giá thì nhiều <Term k="nhieu">noise</Term>, nên quy luật tìm được trong quá khứ hay biến mất về sau (<Page n="74–75" />). Dù vậy, sách vẫn tin AI sẽ dẫn đầu khi có đủ dữ liệu (<Page n="75" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Có hai điều nên nhớ cho thuật toán của bạn. Nếu lệnh được kích hoạt bằng tin tức thì phải chờ nguồn thứ hai, hoặc chỉ vào khối lượng nhỏ. Còn mỗi khi thấy một kết quả đẹp, bạn hãy hỏi nó được chọn ra từ bao nhiêu lần thử.</p>
          <p class="fine">Sách ghi cú rơi năm 2013 diễn ra trong vài giây. Phần lớn các bản tin hôm đó ghi là khoảng hai tới ba phút, xem <a href="#/dinh-chinh">Đính chính</a>.</p>
          <HienNay k="du-lieu-ve-tinh" />
          <HienNay k="sentifi" />
        </>
      }
    />
  );
}
