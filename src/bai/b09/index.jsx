import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { BAN_DAU, chayMot, COC, dam, SEED, SO_LENH, VON } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b09.css';

const CAT = { 0: 'không đặt', 4: '4 điểm', 10: '10 điểm' };
const DAT = { ngay: 'market order', cho: 'limit order' };
const SAY = { gop: 'góp 100 triệu', 'cat-lo': 'góp, nhưng phải đặt stop-loss 4 điểm', hoi: 'hỏi xem một lệnh thua mất bao nhiêu', cho: 'chờ thêm một tháng rồi mới góp' };
const giong = (a, b) => a.cat === b.cat && a.hd === b.hd && a.dat === b.dat && a.mo === b.mo;

function O({ so, ten, children }) {
  return <li><span class="b09-so">{so}</span><div><b>{ten}</b>{children}</div></li>;
}

function LapRap({ guess, play, keep, unlock, unlocked, read }) {
  const phieu = play?.phieu ?? BAN_DAU, lan = play?.lan ?? [], xem = play?.xem ?? 0;
  const kq = useRef(null), bang = useRef(null);
  const nay = lan.at(-1);
  const chay = useMemo(() => nay && chayMot(SEED, nay), [nay]);
  const truoc = useMemo(() => lan.slice(-3, -1).map((c) => chayMot(SEED, c)), [lan]);
  // Trên điện thoại bản mô tả nằm trên, bảng nằm dưới: chạy xong mà bảng còn ngoài màn hình thì cuộn tới.
  const nhin = () => setTimeout(() => {
    kq.current?.focus({ preventScroll: true });
    const top = bang.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > innerHeight * 0.5) bang.current.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, 0);
  const doi = (x) => keep({ phieu: { ...phieu, ...x } });
  const chayPhieu = (p = phieu) => {
    const sau = [...lan.filter((l) => !giong(l, p)), p].slice(-30);
    keep({ lan: sau, xem: 300, phieu: p });
    if (p.mo) unlock();
    nhin();
  };
  const khac = lan.filter((l) => !l.mo), thuCat = khac.some((l) => l.cat > 0), thuNho = khac.some((l) => l.hd < 3);
  const moDuoc = khac.length >= 3 && thuCat && thuNho;
  const duThay = lan.some((l) => l.mo);
  const den = xem === 20 ? 20 : chay?.het ?? SO_LENH;
  const diem = chay ? chay.duong.slice(0, den + 1) : [VON];
  const b20 = useMemo(() => chayMot(SEED, BAN_DAU, 20), []);
  const tienDo = useTien(nay ? `${xem}/${lan.length}/${nay.cat}/${nay.hd}/${nay.dat}/${nay.mo}` : null, 900);
  const dang = nay && giong(nay, phieu);
  const am = nay ? dam(nay) : null;
  const mau = (v) => (v > VON + 0.05 ? 'up' : v < VON - 0.05 ? 'down' : 'tc');

  return (
    <>
      <div class="lead">
        <h2>Chạy tiếp thuật toán của anh ấy</h2>
        <p>Bên dưới là bản mô tả thuật toán, gồm sáu mục. Tháng đầu có 20 lệnh, thắng 19. Bạn chạy lại 20 lệnh đó trước, rồi chạy tiếp tới đủ {SO_LENH} lệnh.</p>
      </div>
      <div class="b09-khung">
        <ol class="b09-phieu" aria-label="Bản mô tả thuật toán, sáu mục">
          <O so="1" ten="Điểm mở vị thế"><p>{phieu.mo ? 'Tín hiệu mới. Trong 12 lần nhích giá đầu tiên sau khi vào lệnh, khoảng 60% là nhích đúng hướng.' : <>Giá vừa giảm 3 <Term k="diem">điểm</Term> thì mua.{moDuoc && ' Đo lại nhiều lần thì thấy sau tín hiệu này, khả năng giá lên và giá xuống ngang nhau.'}</>}</p>
            {duThay && <Segments label="Chọn tín hiệu" value={phieu.mo} onChange={(mo) => doi({ mo })} options={[{ v: false, ten: 'Của anh ấy' }, { v: true, ten: 'Có lợi thế' }]} />}</O>
          <O so="2" ten="Take-profit"><p>Lãi 2 điểm thì chốt lời. Chưa lãi đủ thì giữ tới cuối phiên rồi đóng.</p></O>
          <O so="3" ten="Stop-loss">
            {xem === 300 ? <Segments label="Mức stop-loss" value={phieu.cat} onChange={(cat) => doi({ cat })} options={[0, 10, 4].map((v) => ({ v, ten: CAT[v] }))} /> : <p>Không đặt. “Kiểu gì giá chẳng quay lại.”</p>}</O>
          <O so="4" ten="Thị trường mục tiêu"><p><Term k="hopdongtuonglai">Hợp đồng tương lai</Term> VN30 của tháng gần nhất.</p></O>
          <O so="5" ten="Tỷ trọng vị thế">
            {xem === 300 ? <><Segments label="Số hợp đồng mỗi lệnh, với vốn 100 triệu" value={phieu.hd} onChange={(hd) => doi({ hd })} options={[1, 2, 3]} /><p class="fine">Cần {num(phieu.hd * COC)} triệu margin. Giá nhích 1 điểm là lãi hoặc lỗ {num(phieu.hd * 100)} nghìn đồng.</p></> : <p>Mua hết cỡ: 3 hợp đồng, cần 78 triệu <Term k="kyquy">margin</Term> trong khi vốn có 100 triệu.</p>}</O>
          <O so="6" ten="Cách đặt lệnh">
            {xem === 300 ? <Segments label="Khi có tín hiệu thì đặt" value={phieu.dat} onChange={(dat) => doi({ dat })} options={['ngay', 'cho'].map((v) => ({ v, ten: DAT[v] }))} /> : <p>Luôn dùng <Term k="lenhthitruong">market order</Term>, mua bán ngay với giá đang có.</p>}
            {xem === 300 && <p class="fine">{phieu.dat === 'ngay' ? 'Khớp ngay. Phí và slippage tốn 0,95 điểm cho mỗi round trip.' : 'Chờ giá tốt mới khớp. Phí và slippage còn khoảng 0,64 điểm cho mỗi round trip, nhưng bạn bỏ lỡ một phần tư số tín hiệu.'}</p>}</O>
          {xem === 300 && <li class="b09-nut"><button type="button" class="btn" disabled={dang} onClick={() => chayPhieu()}>Chạy 300 lệnh với cấu hình này</button>{dang && <p class="fine">Cấu hình này vừa chạy rồi. Bạn đổi một mục để chạy lại.</p>}</li>}
        </ol>
        <div class="board" ref={bang}>
          <div class="board-head"><h3>100 triệu đồng, {xem === 20 ? 20 : SO_LENH} lệnh</h3><span>Giá và lệnh mô phỏng</span></div>
          {xem < 300 && <div class="controls">
            {xem === 0 && <button type="button" class="btn led solid" onClick={() => { keep({ xem: 20, lan: [BAN_DAU], phieu: BAN_DAU }); nhin(); }}>Chạy 20 lệnh đầu</button>}
            {xem === 20 && <button type="button" class="btn led solid" onClick={() => { keep({ xem: 300 }); nhin(); }}>Chạy tiếp tới lệnh 300</button>}
          </div>}
          <figure class="solo">
            <figcaption>Vốn sau từng lệnh, tính bằng triệu đồng. Vạch vàng là mức 100 triệu ban đầu{truoc.length > 0 && xem === 300 ? ', nét mờ là các lần chạy trước' : ''}.</figcaption>
            <LineChart height={240} den={tienDo === 1 ? undefined : giua(xem === 300 && lan.length === 1 ? 20 : 0, den, tienDo)} label={chay ? `Vốn sau ${den} lệnh còn ${num(diem.at(-1), 1)} triệu đồng` : 'Chưa chạy lệnh nào.'}
              series={[...(xem === 300 ? truoc : []).map((t, i) => ({ id: `t${i}`, ghost: true, points: t.duong.map((v, j) => [j, v]) })), { id: 'nay', name: 'vốn', tone: mau(diem.at(-1)), points: xem ? diem.map((v, i) => [i, v]) : [] }]}
              tipX={(v) => <em>Sau lệnh {num(v)}</em>}
              x={{ min: 0, max: xem === 300 ? 300 : 20, ticks: xem === 300 ? [0, 100, 200, 300] : [0, 5, 10, 15, 20], fmt: (v) => num(v), label: 'Số lệnh' }}
              y={xem === 300 ? { min: 40, max: 150, ticks: [40, 60, 80, 100, 120, 140], fmt: (v) => num(v), tip: (v) => `${num(v, 1)} triệu` } : { min: 94, max: 106, ticks: [94, 97, 100, 103, 106], fmt: (v) => num(v), tip: (v) => `${num(v, 1)} triệu` }} refs={[VON]} />
          </figure>
          {xem === 20 && (
            <div class="verdict" tabIndex={-1} ref={kq}>
              <p><b>Đúng như lời khoe: thắng {b20.thang} trong 20 lệnh, vốn lên {num(b20.von, 1)} triệu.</b> Lệnh thua duy nhất mất khoảng {num(-b20.te)} điểm, bằng {num(Math.round(-b20.te / 1.05))} lệnh thắng cộng lại. Mà đó mới chỉ là một lần thua.</p>
            </div>
          )}
          {xem === 300 && (
            <>
              <div class="stats b09-o">
                <Stat label={<Term k="tylethang">Win rate</Term>} value={pct(chay.thang / chay.vao)} note={`trên ${chay.vao} lệnh`} />
                <Stat label="Vốn còn" value={`${num(chay.von, 1)} triệu`} tone={mau(chay.von)} note={chay.het ? `thiếu margin ở lệnh ${chay.het}` : 'chạy đủ 300 lệnh'} />
                <Stat label="Lệnh lỗ nặng nhất" value={`${signed(chay.te, 1)} điểm`} tone="down" note={`mất ${num(-chay.te * nay.hd * 0.1, 1)} triệu`} />
                <Stat label="Trong 200 người khác" value={`${am.lai} người lãi`} tone={am.lai > 100 ? 'up' : 'down'} note={am.het ? `${am.het} người phải dừng vì thiếu margin` : 'không ai bị thiếu margin'} />
              </div>
              <div class="verdict" tabIndex={-1} ref={kq}>
                <Loi {...{ guess, lan, nay, chay, am, moDuoc, khac, thuCat, thuNho }} />
                <div class="actions">
                  {moDuoc && !duThay && <button type="button" class="btn led solid" onClick={() => chayPhieu({ ...phieu, mo: true })}>Thay mục 1 bằng tín hiệu có lợi thế</button>}
                  {unlocked && <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      {lan.length > 1 && (
        <div class="board b09-so-sanh">
          <div class="board-head"><h3>Các cấu hình đã chạy</h3><span>Cùng một đường giá</span></div>
          <NhatKy label="Các cấu hình đã chạy" cot={['Tín hiệu', 'Stop-loss', 'Số hợp đồng', 'Loại lệnh', 'Vốn còn', 'Người lãi (trên 200)']}
            dong={lan.slice(-8).map((l, i) => { const c = chayMot(SEED, l), d = dam(l); return { id: i, tone: mau(c.von), o: [l.mo ? 'có lợi thế' : 'cũ', CAT[l.cat], l.hd, l.dat === 'ngay' ? 'market' : 'limit', c.het ? <>{num(c.von, 1)}<small class="b09-dung">dừng ở lệnh {c.het}</small></> : num(c.von, 1), d.lai] }; })} />
          {lan.slice(-8).some((l) => chayMot(SEED, l).het) && lan.slice(-8).some((l) => !chayMot(SEED, l).het) && <p class="hint">Cấu hình nào thiếu margin thì phải dừng giữa chừng, nên có khi vốn còn lại của nó trông cao hơn cấu hình chạy đủ 300 lệnh.</p>}
        </div>
      )}
      <p class="fine">{!unlocked ? 'Giá ở đây là mô phỏng.' : 'Mỗi phiên giá nhích 240 lần, mỗi lần 1 điểm, khả năng lên và xuống ngang nhau. Tín hiệu “có lợi thế” chỉ là giả định, ngoài đời bạn phải tự tìm ra. Đường giá này được chọn sẵn cho giống lời khoe thắng 19 trong 20 lệnh, còn 200 người kia mỗi người gặp một đường giá riêng, không chọn trước.'} Margin tính bằng 20% giá trị hợp đồng ở mức 1.300 điểm, tức 26 triệu mỗi hợp đồng. Phí và slippage 0,95 điểm gồm 0,25 điểm thuế phí do web tạm tính và 0,7 điểm slippage theo sách (<Page n="112" />).</p>
      {!unlocked && <p class="fine">Để mở phần giải thích, bạn chạy thêm ít nhất hai cấu hình khác, trong đó có thử đặt stop-loss và thử giảm số hợp đồng, rồi thay tín hiệu ở mục 1.</p>}
    </>
  );
}

const thang2 = (c) => { let k = 0; for (let i = 20; i < 40; i++) if (c.duong[i + 1] > c.duong[i]) k++; return k; };
function Loi({ guess, lan, nay, chay, am, moDuoc, thuCat, thuNho, khac }) {
  if (!nay.mo && lan.some((l) => l.mo)) return <p><b>Quay về tín hiệu cũ thì {am.lai ? `chỉ còn ${am.lai} trong 200 người lãi` : 'không ai trong 200 người có lãi'}.</b> Khi tín hiệu ở mục 1 không có lợi thế thì dù bạn sửa các mục kia thế nào, chi phí mỗi lệnh vẫn ăn dần vào vốn.</p>;
  if (nay.mo) return <p><b>Lần này {am.lai} trong 200 người có lãi.</b> {nay.cat === 0 || nay.hd === 3 ? `Tín hiệu đã có lợi thế mà ${am.het ? `vẫn có ${am.het} người phải dừng vì thiếu margin` : 'khoản lỗ lúc xấu nhất vẫn do số hợp đồng và stop-loss quyết định'}. Bạn thử đổi mục 3 và mục 5 để thấy hai mục này làm được gì khi tín hiệu đã tốt.` : 'Lãi đến từ tín hiệu mở vị thế, còn stop-loss và số hợp đồng giữ cho một lệnh xấu không lấy hết khoản lãi đó.'}</p>;
  if (lan.length === 1) return <p><b>Win rate vẫn là {pct(chay.thang / chay.vao)}, vậy mà tới lệnh {chay.het} thì vốn không còn đủ 78 triệu margin cho 3 hợp đồng nên phải dừng.</b> {{ gop: `Bạn đã góp 100 triệu, giờ còn ${num(chay.von, 1)} triệu.`, 'cat-lo': `Vì không đặt stop-loss, 100 triệu giờ còn ${num(chay.von, 1)} triệu. Đây đúng là thứ bạn đã đòi. Giờ mục đó sửa được rồi, bạn thử xem nó có cứu được không.`,
    hoi: `Bạn đã hỏi đúng chỗ: một lệnh thua mất nhiều hơn hẳn một lệnh thắng. Ai góp mà không hỏi thì giờ còn ${num(chay.von, 1)} triệu.`,
    cho: `Bạn đã chờ thêm một tháng. Tháng đó anh ấy lại thắng ${thang2(chay)} trong 20 lệnh nên bạn góp, dù vốn đã giảm từ ${num(chay.duong[20], 1)} xuống ${num(chay.duong[40], 1)} triệu. 100 triệu góp lúc đó giờ còn ${num(100 + chay.von - chay.duong[40], 1)} triệu.` }[guess]} Từ giờ bạn sửa được mục 3, 5 và 6. Hãy thử cứu thuật toán này.</p>;
  if (!moDuoc) return <p>Trong 200 người dùng cấu hình này, {am.lai ? `chỉ ${am.lai} người có lãi` : 'không ai có lãi'}. {nay.cat ? `Lệnh lỗ nặng nhất giờ chỉ mất ${num(-chay.te, 1)} điểm. ` : ''}{khac.length < 3 ? 'Bạn sửa tiếp xem có cấu hình nào cứu được không.' : !thuCat ? 'Bạn chưa thử đặt stop-loss.' : !thuNho ? 'Bạn chưa thử giảm số hợp đồng.' : ''}</p>;
  const nhat = Math.max(...khac.map((l) => dam(l).lai));
  return <p><b>Bạn đã thử {khac.length} cấu hình. {nhat ? `Cấu hình tốt nhất cũng chỉ có ${nhat} trong 200 người lãi.` : 'Cấu hình nào cũng không có ai lãi trong 200 người.'}</b> {guess === 'cat-lo' ? 'Stop-loss như bạn đòi làm mỗi lần thua nhỏ lại, nhưng số lần thua lại nhiều lên. ' : 'Đặt stop-loss thì mỗi lần thua nhỏ lại, giảm số hợp đồng thì lỗ chậm hơn, nhưng cuối cùng vẫn lỗ. '}Còn mục 1 thì bạn chưa đụng tới. Đo lại thì sau tín hiệu của anh ấy, khả năng giá lên và xuống ngang nhau, nên thứ chắc chắn duy nhất là chi phí mỗi lệnh. Vậy mà cứ 1.000 người làm y như thế thì 380 người vẫn khoe được 19 hoặc 20 lệnh thắng trong tháng đầu.</p>;
}

export default function Bai09() {
  return (
    <LessonShell id={9}
      intro={
        <div class="prose">
          <p>Một người bạn khoe <Term k="thuattoan">thuật toán</Term> giao dịch hợp đồng <Term k="vn30">VN30</Term> của mình: tháng đầu có 20 <Term k="lenh">lệnh</Term> thì thắng 19. Anh ấy rủ bạn góp 100 triệu đồng, lãi chia đôi.</p>
          <p>Bạn hỏi lỡ giá đi ngược thì sao. Anh ấy cười: “Tôi không đặt <Term k="catlo">stop-loss</Term>, kiểu gì giá chẳng quay lại.”</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn trả lời anh ấy thế nào?',
        options: [
          { id: 'gop', text: 'Góp luôn, thắng 95% thì khó mà lỗ được' },
          { id: 'cat-lo', text: 'Góp, nhưng anh ấy phải đặt stop-loss 4 điểm cho an toàn' },
          { id: 'hoi', text: 'Chưa góp, hỏi xem một lệnh thua mất bao nhiêu so với lệnh thắng' },
          { id: 'cho', text: 'Chờ thêm một tháng, nếu vẫn thắng trên 90% thì góp' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <LapRap {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'gop' && 'Khoản góp của bạn mất 23,5 triệu, dù win rate vẫn khoảng 90%. '}
            {g === 'cat-lo' && 'Stop-loss 4 điểm làm mỗi lần thua nhỏ lại, nhưng trong 200 người vẫn không ai có lãi. '}
            {g === 'hoi' && 'Bạn hỏi đúng chỗ: win rate 95% chưa nói lên điều gì khi chưa biết mỗi lần thua mất bao nhiêu. '}
            {g === 'cho' && 'Tháng thứ hai vẫn thắng 19 trong 20 lệnh dù vốn đã giảm, nên theo cách đó bạn vẫn góp. '}
            Bỏ stop-loss thì bạn thắng nhỏ nhiều lần, nhưng phải trả giá bằng vài lần thua rất lớn. Chuyện này hay gặp ở chiến lược <Term k="hoiquy">mean reversion</Term> và <Term k="luotsong">scalping</Term> (<Page n="29" />).
          </p>
          <p>Trong sáu mục, điểm mở <Term k="vithe">vị thế</Term> và <Term k="chotloi">take-profit</Term> là bắt buộc, thêm bốn mục kia thì mới đầy đủ (<Page n="29–30" />). Ở mô phỏng này, lợi thế chỉ đến từ mục 1. Các mục còn lại giữ cho lợi thế đó không bị một lệnh xấu, một lần vào quá nhiều hợp đồng hay <Term k="truotgia">slippage</Term> lấy mất.</p>
          <p>Có tín hiệu cũng chưa chắc mở được vị thế: ở nhiều chiến lược, <Term k="tylekhop">fill rate</Term> có thể dưới 10% (<Page n="29" />). Mỗi mã lại có nhóm người mua bán riêng, nên luật hợp với mã này chưa chắc hợp với mã khác (<Page n="30" />).</p>
          <p>Sách ước tính 95% thuật toán ở Việt Nam dồn cả tài khoản vào mỗi lệnh mà không tính <Term k="tytrong">tỷ trọng</Term>. Nhiều thuật toán chạy chung một tài khoản mà làm vậy thì rất dễ sập cả hệ thống trong ba năm (<Page n="30" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Thuật toán bạn chọn ở bài 12 cũng phải có đủ sáu mục này. Mục nào bạn chưa chắc con số thì tới bước 4 và bước 5 sẽ kiểm tra bằng backtest.</p>
          <p>Riêng mục 6, nếu bạn giao dịch cổ phiếu thì đây là các loại lệnh mà sàn đang nhận:</p>
          <HienNay k="loai-lenh-co-so" />
        </>
      }
    />
  );
}
