import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { CACH, CAN, chiaDeu, datHan, GIA, HAN, mua, TROI, VANG_TU } from './mo-phong.js';
import Canh from './canh.jsx';
import { giua, useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b08.css';

const ty = (x, d = 1) => `${signed(x / 1e9, d)} tỷ`;
const tone = (x) => (x > 0 ? 'down' : 'up');
const SAY = { gap: 'mua gấp, ai bán bao nhiêu lấy bấy nhiêu', pov: 'mỗi phiên mua bằng 10% khối lượng khớp', twap: 'mỗi phiên mua đúng 250.000 cổ phiếu' };
const CHON = Object.entries(CACH).map(([v, c]) => ({ v, ten: c.ten }));
const cuoi = (x) => x.doi ?? x.cach;
const ten = (x) => (x.doi ? `${CACH[x.cach].ten}, từ phiên 6 đổi sang ${x.doi === 'gap' ? 'mua gấp' : CACH[x.doi].ten}` : CACH[x.cach].ten);

function MuaLenh({ guess, play, keep }) {
  const cach = play?.cach ?? guess, toi = play?.toi ?? 0, doi = play?.doi ?? null, luot = play?.luot ?? [];
  const kq = useRef(null);
  const chay = useMemo(() => mua(cach, { doi, toi: toi === 0 ? 0 : toi === 5 ? 5 : 400 }), [cach, doi, toi]);
  // Vừa bấm chạy thì hai biểu đồ đi từng phiên. Quyết định ở phiên 6 xong thì đi tiếp từ phiên 5.
  const p = useTien(`${toi}/${luot.length}`, 900), den = p === 1 ? undefined : giua(toi === 99 && cach !== 'gap' ? 5 : 0, chay.phien, p);
  const truoc = useMemo(() => luot.slice(0, toi === 99 ? -1 : undefined).slice(-3).map((x) => ({ x, k: mua(x.cach, { doi: x.doi }) })), [play?.luot, toi]);
  const nhin = () => setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'nearest' }); }, 0);
  const xong = (d) => { keep({ cach, toi: 99, doi: d, luot: [...luot, { cach, doi: d }].slice(-20) }); nhin(); };
  const bat = () => { if (cach === 'gap') xong(null); else { keep({ cach, toi: 5, doi: null }); nhin(); } };
  const caoNhat = Math.max(40, ...truoc.map((t) => t.k.dinh * 100), chay.dinh * 100);
  const thieu = ['pov', 'twap'].filter((c) => !luot.some((x) => cuoi(x) === c));
  const Dai = (x) => mua(x.cach, { doi: x.doi });
  return (
    <div class="board">
      <div class="board-head"><h3>Mua 5.000.000 cổ phiếu, giá lúc nhận lệnh là {num(GIA)} đồng</h3><span>Thị trường và giá mô phỏng</span></div>
      <div class="controls">
        <Segments label="Cách mua" value={cach} disabled={toi === 5} onChange={(v) => keep({ cach: v, toi: 0, doi: null })} options={CHON} />
        {toi !== 5 && <button type="button" class={`b08-chay btn led ${toi === 0 ? 'solid' : ''}`} onClick={bat}>{toi === 99 ? 'Chạy lại cách này từ đầu' : cach === 'gap' ? 'Chạy tới khi mua đủ' : 'Chạy 5 phiên đầu'}</button>}
      </div>
      {toi === 5 && (
        <div class="verdict b08-ket" tabIndex={-1} ref={kq}>
          <p><b>Sáng phiên 6, thanh khoản giảm còn một nửa.</b> Từ giờ mỗi phiên cả thị trường chỉ khớp 1.250.000 cổ phiếu. Bạn mới mua được {num(chay.da.at(-1)[1], 2)} triệu, còn thiếu 3,75 triệu. Bạn giữ cách cũ hay đổi?</p>
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => xong(null)}>Giữ nguyên, chạy tiếp</button>
            {['pov', 'twap', 'gap'].filter((c) => c !== cach).map((c) => <button key={c} type="button" class="btn led" onClick={() => xong(c)}>{{ pov: 'Đổi sang POV 10%', twap: 'Đổi sang TWAP, 250.000 mỗi phiên', gap: 'Mua gấp phần còn lại' }[c]}</button>)}
          </div>
        </div>
      )}
      {toi === 99 && (
        <div class="verdict b08-ket" tabIndex={-1} ref={kq}>
          <p>{luot.length === 1 && cach === guess && <><b>Bạn đã chọn {SAY[guess]}{doi ? ', rồi đổi cách ở phiên 6' : ''}.</b> </>}Lệnh mua đủ sau <b>{chay.phien} phiên</b> với giá khớp trung bình {num(chay.tb)} đồng. So với giá lúc nhận lệnh, bạn trả thêm tổng cộng <b>{num(chay.them / 1e9, 1)} tỷ đồng</b>. {
            { gap: cach === 'gap' ? 'Bạn xong trước cả khi thanh khoản giảm, nhưng mỗi phiên bạn mua bằng tất cả những người khác cộng lại.' : 'Phần còn lại mua xong rất nhanh, nhưng đó cũng là lúc bạn tự đẩy giá mạnh nhất.',
              pov: 'Lệnh của bạn lúc nào cũng chỉ bằng 10% khối lượng khớp, đổi lại ngày mua xong phụ thuộc vào thị trường.', twap: 'Bạn xong đúng 20 phiên như dự tính, đổi lại từ phiên 6 lệnh của bạn tăng từ 10% lên 20% khối lượng khớp.' }[cuoi({ cach, doi })]}</p>
          <NhatKy label="Các lần đã chạy" cot={['Cách mua', 'Số phiên', 'Trả thêm', 'Tỷ lệ cao nhất']} dong={luot.slice(-5).map((x, i) => { const k = Dai(x); return { id: i, o: [ten(x), num(k.phien), `${num(k.them / 1e9, 1)} tỷ`, pct(k.dinh)] }; })} />
          {thieu.length > 0 && <p class="hint">Bạn chạy thêm {thieu.map((c) => CACH[c].ten).join(' và ')} để so sánh. Đổi cách ở mục Cách mua phía trên.</p>}
        </div>
      )}
      <div class="two">
        <figure>
          <figcaption>Số cổ phiếu đã mua được, tính bằng triệu. Vạch vàng là mốc 5 triệu cần mua{truoc.length > 0 && ', nét mờ là các lần chạy trước'}.</figcaption>
          <LineChart height={230} label={`Đã mua được ${num(chay.da.at(-1)[1], 2)} triệu cổ phiếu sau ${chay.phien} phiên`}
            series={[...truoc.map((t, i) => ({ id: `t${i}`, ghost: true, points: t.k.da })), { id: 'nay', name: 'đã mua', tone: 'white', points: chay.da }]} den={den}
            tipX={(v) => <em>Hết phiên {num(v)}</em>}
            x={{ min: 0, max: 40, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Phiên' }}
            y={{ min: 0, max: 5.4, ticks: [0, 1, 2, 3, 4, 5], fmt: (v) => num(v), tip: (v) => `${num(v, 2)} triệu` }} refs={[5]} />
        </figure>
        <figure>
          <figcaption>Khối lượng bạn mua mỗi phiên, tính bằng % khối lượng khớp của những người khác. Tỷ lệ này càng cao thì bạn càng tự đẩy giá lên.</figcaption>
          <LineChart height={230} label={`Lúc cao nhất, lệnh của bạn bằng ${num(chay.dinh * 100)}% khối lượng khớp của những người khác`}
            series={[...truoc.map((t, i) => ({ id: `t${i}`, ghost: true, points: t.k.ty })), { id: 'nay', name: 'so với người khác', tone: 'white', points: chay.ty }]} den={den}
            tipX={(v) => <em>Phiên {num(v)}</em>}
            marks={toi ? [{ x: VANG_TU, label: 'thanh khoản còn một nửa' }] : []}
            x={{ min: 0, max: 40, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Phiên' }}
            y={{ min: 0, max: caoNhat * 1.1, ticks: caoNhat > 60 ? [0, 25, 50, 75, 100] : [0, 10, 20, 30, 40], fmt: (v) => `${num(v)}%` }} />
        </figure>
      </div>
    </div>
  );
}

const TRUC = Array.from({ length: 39 }, (_, i) => i + 2);
// Hai nhánh giá trôi không phải lãi hay lỗ, nên không tô xanh đỏ: nhánh trên luôn là giá tăng dần, nhánh dưới là giảm dần.
const QUAT = [{ id: 'len', name: 'giá tăng dần', tone: 'dash', troi: TROI }, { id: 'yen', name: 'giá đứng yên', tone: 'white', troi: 0 }, { id: 'xuong', name: 'giá giảm dần', tone: 'dash', troi: -TROI }];
function ChonNhip({ play, keep, unlock, unlocked, read }) {
  const ngay = play?.ngay ?? [];
  const [n, setN] = useState(ngay.at(-1) ?? 20);
  const [yen, len, xuong] = [chiaDeu(n, 0), chiaDeu(n, TROI), chiaDeu(n, -TROI)];
  const tim = ngay.some(datHan);
  const thu = (v) => { if (!ngay.includes(v)) keep({ ngay: [...ngay, v].slice(-60) }); if (datHan(v)) unlock(); };
  const daThu = ngay.includes(n);
  return (
    <div class="board">
      <div class="board-head"><h3>Chia đều trong bao nhiêu phiên?</h3><span>Giá mô phỏng, mỗi phiên thị trường khớp đủ 2,5 triệu cổ phiếu</span></div>
      <p class="lead-in">Mua chậm lại thì bạn ít tự đẩy giá hơn, nhưng giá cũng có thêm thời gian để tự chạy. Sếp giao hai hạn mức: nếu giá đứng yên thì chỉ được trả thêm tối đa 5 tỷ, còn nếu giá tăng 0,3% mỗi phiên thì tối đa 10 tỷ. Bạn kéo thanh trượt rồi thả ra để thử.</p>
      <div class="controls"><Slider label="Số phiên" value={n} min={2} max={40} step={1} fmt={(v) => `${num(v)} phiên`} onInput={setN} onChange={thu} /></div>
      <div class="stats">
        <Stat label="Giá đứng yên" value={ty(yen)} tone={tone(yen)} note={yen <= HAN.yen ? 'trong hạn mức 5 tỷ' : 'vượt hạn mức 5 tỷ'} />
        <Stat label="Giá tăng dần" value={ty(len)} tone={tone(len)} note={len <= HAN.len ? 'trong hạn mức 10 tỷ' : 'vượt hạn mức 10 tỷ'} />
        <Stat label="Giá giảm dần" value={ty(xuong)} tone={tone(xuong)} note={xuong < 0 ? 'mua được rẻ hơn' : 'vẫn phải trả thêm'} />
        <Stat label="Mỗi phiên mua" value={num(CAN / n)} note={`${pct(CAN / n / 2.5e6)} khối lượng khớp`} />
      </div>
      <figure class="solo">
        <figcaption>Số tiền trả thêm so với giá lúc nhận lệnh, tính bằng tỷ đồng, theo số phiên. Nét liền là khi giá đứng yên. Nét đứt phía trên là khi giá tăng 0,3% mỗi phiên, nét đứt phía dưới là khi giá giảm 0,3%. Vạch vàng là mức 0.</figcaption>
        <LineChart height={280} label={tim ? 'Ba đường càng lúc càng xa nhau: chia càng nhiều phiên thì kết quả càng phụ thuộc vào hướng đi của giá.' : `Bạn đã thử ${ngay.length} mức.`}
          series={tim ? QUAT.map((s) => ({ ...s, points: TRUC.map((d) => [d, chiaDeu(d, s.troi) / 1e9]), end: false })) : []}
          tipX={(v) => <em>Chia trong {num(v)} phiên</em>}
          dots={[...new Set([...ngay, n])].flatMap((d) => QUAT.map((s, i) => ({ x: d + i * 1e-6, y: chiaDeu(d, s.troi) / 1e9, tone: s.tone, big: d === n })))}
          x={{ min: 0, max: 41, ticks: [0, 10, 20, 30, 40], fmt: (v) => num(v), label: 'Số phiên' }}
          y={{ min: -22, max: 30, ticks: [-20, -10, 0, 10, 20, 30], fmt: (v) => num(v), tip: (v) => `${signed(v, 1)} tỷ` }} refs={[0]} />
      </figure>
      <div class="controls">
        {!tim && <p class="hint">{!daThu ? 'Bạn thả thanh trượt ở một mức mới để ghi lại lần thử.' : yen > HAN.yen ? `${n} phiên là quá nhanh: giá đứng yên mà vẫn phải trả thêm hơn 5 tỷ.` : `${n} phiên là quá chậm: nếu giá tăng dần thì vượt mức 10 tỷ.`} {ngay.length > 0 && `Bạn đã thử ${ngay.length} mức.`}</p>}
        {tim && <p class="hint">Bạn đã tìm ra mức {ngay.filter(datHan).at(-1)} phiên. Các mức từ 7 tới 10 phiên đều nằm trong cả hai hạn mức. Còn nếu kéo dài tới 40 phiên thì bạn có thể mua rẻ hơn 20 tỷ, cũng có thể phải trả thêm 27 tỷ, tùy giá đi hướng nào.</p>}
        {unlocked && tim && <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>}
      </div>
      {tim && <TableView head={['Số phiên', 'Giá giảm dần', 'Đứng yên', 'Tăng dần']} rows={[2, 5, 7, 10, 20, 30, 40].map((d) => [num(d), ty(chiaDeu(d, -TROI)), ty(chiaDeu(d, 0)), ty(chiaDeu(d, TROI))])} title="Xem bảng số theo số phiên" />}
    </div>
  );
}

function ThucThi(p) {
  const luot = p.play?.luot ?? [];
  const du = ['pov', 'twap'].every((c) => luot.some((x) => cuoi(x) === c));
  return (
    <>
      <div class="lead">
        <h2>Chạy lệnh theo cách bạn chọn</h2>
        <p>Sếp chỉ hỏi hai câu: bao giờ mua xong, và đắt hơn bao nhiêu. Bạn hãy chạy thử cách mình đã chọn. Cách mua theo 10% khối lượng khớp gọi là <Term k="pov">POV</Term>, còn chia đều mỗi phiên 250.000 cổ phiếu gọi là <Term k="twap">TWAP</Term>. Giữa chừng có thể có chuyện, khi đó bạn được đổi cách một lần.</p>
      </div>
      <MuaLenh {...p} />
      {du && (
        <>
          <div class="lead" style={{ marginTop: '34px' }}><h2>Vậy cứ mua thật chậm là rẻ nhất?</h2></div>
          <ChonNhip {...p} />
        </>
      )}
      <p class="fine">Cách tính phần giá đắt thêm là mô hình đơn giản do web đặt ra, sách không cho công thức.{p.unlocked && ' Mỗi phiên, giá khớp cao hơn 2% nhân với căn bậc hai của tỷ lệ giữa lệnh của bạn và khối lượng khớp của người khác, cộng một phần nhỏ còn lưu lại sang phiên sau. Giá tăng hay giảm đều 0,3% mỗi phiên cũng không hiếm: một mã dao động 2% mỗi phiên thì sau 20 phiên, khoảng một nửa số lần giá đã đi xa hơn mức đó.'}</p>
      {!p.unlocked && <p class="fine">{du ? 'Bạn cần tìm một số phiên nằm trong cả hai hạn mức để mở phần giải thích.' : 'Bạn chạy đủ cả POV 10% và TWAP để sang phần sau.'}</p>}
    </>
  );
}

export default function Bai08() {
  return (
    <LessonShell id={8}
      intro={
        <div class="prose">
          <p>Quỹ giao cho desk của bạn mua 5.000.000 <Term k="cophieu">cổ phiếu</Term> của một công ty. Giá lúc này là 80.000 đồng, tổng cộng 400 tỷ. Mua mã nào, mua bao nhiêu thì quỹ đã chốt, bạn chỉ lo phần đặt lệnh.</p>
          <p>Có một chỗ khó: mỗi <Term k="phien">phiên</Term> cả thị trường chỉ <Term k="khoplenh">khớp</Term> 2.500.000 cổ phiếu của mã này. Lệnh của bạn bằng hai ngày mua bán của tất cả mọi người cộng lại.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn sẽ mua theo cách nào?',
        options: [
          { id: 'gap', text: 'Mua gấp: ai bán bao nhiêu lấy bấy nhiêu, xong trong hai phiên' },
          { id: 'pov', text: 'Mỗi phiên mua bằng 10% khối lượng khớp, dự kiến 20 phiên' },
          { id: 'twap', text: 'Mỗi phiên mua đúng 250.000 cổ phiếu, 20 phiên là đủ' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <ThucThi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'gap' && 'Mua gấp thì chắc ngày xong, nhưng trong mô phỏng bạn trả thêm tới 8,4 tỷ, khoảng gấp đôi hai cách kia. '}
            {g === 'pov' && 'Cách bạn chọn giữ cho lệnh luôn nhỏ so với thị trường, đổi lại phải mất 35 phiên thay vì 20. '}
            {g === 'twap' && 'Cách bạn chọn giữ đúng hẹn 20 phiên, đổi lại phải mua đắt hơn khi thanh khoản giảm. '}
            Lúc lên kế hoạch, POV 10% và TWAP giống hệt nhau: đều 20 phiên, mỗi phiên 250.000. Hai cách chỉ tách ra khi <Term k="thanhkhoan">thanh khoản</Term> thay đổi.
          </p>
          <p>Lệnh lớn hay nhỏ là so với thanh khoản. Một triệu cổ phiếu chỉ là 2% nếu mỗi ngày mã đó khớp 50 triệu, nhưng là 50% nếu chỉ khớp 2 triệu (<Page n="25" />). Thấy lệnh lớn, người khác dễ nghĩ bạn biết tin gì nên sửa lại giá họ chào (<Page n="26" />). Phần giá do chính bạn đẩy đi gọi là <Term k="tacdonggia">market impact</Term>.</p>
          <p><Term k="pov">POV</Term> không hẹn được ngày xong: thanh khoản giảm một nửa ngay từ đầu thì 20 phiên thành 40 (<Page n="27" />). <Term k="twap">TWAP</Term> chia đều theo thời gian, <Term k="vwap">VWAP</Term> chia theo khối lượng từng khung giờ của những ngày trước, nên cả hai biết trước ngày xong (<Page n="27–28" />).</p>
          <p>Mua chậm thì ít đẩy giá hơn, nhưng kết quả lại tùy hướng đi của giá. Với quỹ lớn, sách coi việc này quan trọng không kém chọn cổ phiếu hay quản lý rủi ro (<Page n="26" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="cachDat"><p>Với lệnh nhỏ thì cách nào cũng gần như nhau. Tới bước 8, khi chạy bằng tiền thật, lựa chọn này sẽ ảnh hưởng tới slippage của desk.</p></GhiBan>
          <HienNay k="lo-chan" />
        </>
      }
    />
  );
}
