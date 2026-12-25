import { useMemo } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct } from '../../core/format.js';
import { CAN, chayLuat, chuoiNgay, demNhat, doiNguon, HAN, HAT_CHUOI, HAT_NGAY, HON200, kip, LUAT, MA, motNgay, nhat, SO_TIN, soDo, TB200 } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b30.css';

const TIN = motNgay(HAT_NGAY), CUOI = demNhat(TIN), DO = MA.map((_, i) => soDo(TIN, i));
const CHUOI = chuoiNgay(HAT_CHUOI, CAN);
const KQ = Object.fromEntries(Object.keys(LUAT).map((l) => [l, chayLuat(CHUOI, l)]));
const ms = (x) => (x === 0 ? 'mất tin' : `${num(x)} ms`);
const chuHan = (h) => (h < 1000 ? `${h} mili giây` : `${h / 1000} giây`);
const DOAN = { x1: 'dùng luôn nguồn thắng nhiều nhất hôm nay', thang: 'mỗi tối đếm lại, mai dùng nguồn vừa thắng', bon: 'dùng cả bốn, tin nào tới trước thì lấy' };

function DuaTin({ guess, play, keep, unlock, unlocked, read }) {
  const n = play?.tin ?? 0, han = play?.han ?? CAN, luat = play?.luat ?? guess, thu = play?.thu ?? [];
  const w = useMemo(() => demNhat(TIN.slice(0, n)), [n]);
  const t = n ? TIN[n - 1] : null, ve = t && nhat(t), het = n >= SO_TIN;
  const kp = MA.map((_, i) => kip(TIN, i, han)), tot = kp.indexOf(Math.max(...kp));
  const chay = () => { const m = thu.includes(luat) ? thu : [...thu, luat]; keep({ thu: m, luat }); if (m.length > 1) unlock(); };

  return (
    <>
      <div class="lead">
        <h2>Cho bốn nguồn đua trong một ngày</h2>
        <p>Mỗi giao dịch khớp trên sàn là một tin. Cả bốn nguồn đều gửi tin đó tới máy bạn, và chương trình của bạn ghi lại nguồn nào tới trước.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{het ? `Hết ngày, ${num(SO_TIN)} tin` : n ? `Tin thứ ${num(n)} trên ${num(SO_TIN)}` : `Chưa có tin nào trên ${num(SO_TIN)}`}</h3><span>Mô phỏng, dựng sao cho giống Hình 07 (tr. 104)</span></div>
        {!het && (
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => keep({ tin: n + 1 })}>Tin tiếp theo</button>
            <button type="button" class="btn led" onClick={() => keep({ tin: Math.min(SO_TIN, n + 10) })}>10 tin nữa</button>
            <button type="button" class="btn led" onClick={() => keep({ tin: SO_TIN })}>Chạy hết ngày</button>
          </div>
        )}
        {t && !het && (
          <figure>
            <figcaption class="hint">Tin này mất bao nhiêu mili giây (ms) để tới máy bạn</figcaption>
            <Bars label={`Latency của bốn nguồn ở tin thứ ${n}`} max={Math.max(500, ...t.filter(Number.isFinite))} fmt={ms}
              rows={MA.map((k, i) => ({ id: k, ten: k, v: Number.isFinite(t[i]) ? Math.round(t[i]) : 0, note: i === ve ? 'về nhất' : Number.isFinite(t[i]) ? `chậm hơn ${num(Math.round(t[i]) - Math.round(t[ve]))}` : 'không tới' }))} />
          </figure>
        )}
        {n > 0 && (
          <figure>
            <figcaption class="hint">Số lần về nhất sau {num(n)} tin</figcaption>
            <Bars label="Số lần về nhất" max={Math.max(...w)} fmt={(v) => num(v)} rows={MA.map((k, i) => ({ id: k, ten: k, v: w[i] }))} />
          </figure>
        )}
        {!het && <p class="hint">Hãy để ý cả những lần X1 thua, xem nó thua bao nhiêu. Muốn xem bảng đầy đủ thì bấm “Chạy hết ngày”.</p>}
        {het && (
          <>
            <Segments label="Tin còn dùng được nếu tới trong vòng" value={han} onChange={(v) => keep({ han: v })} options={HAN.map((v) => ({ v, ten: chuHan(v) }))} />
            <NhatKy label="Bốn nguồn sau một ngày" cot={['Nguồn', 'Về nhất', '1% chậm nhất', 'Mất tin', 'Tới kịp']}
              dong={MA.map((k, i) => ({ id: k, o: [k, num(CUOI[i]), `trên ${num(DO[i].p99 / 1000, 1)} giây`, pct(DO[i].mat, 1), i === tot ? <b>{pct(kp[i], 1)}, nhất</b> : pct(kp[i], 1)] }))} />
            <p class="b30-chu" aria-live="polite">X1 về nhất nhiều lần nhất. {tot === 1 ? `Nếu cần tin trong vòng ${chuHan(han)}, X1 cũng là nguồn có nhiều tin tới kịp nhất, dù chỉ được ${pct(kp[1], 1)}.` : `Nhưng nếu cần tin trong vòng ${chuHan(han)} thì nguồn có nhiều tin tới kịp nhất lại là ${MA[tot]}.${tot === 3 ? ' X3 gần như không bao giờ về nhất, nhưng cũng không bao giờ mất tin.' : ' Những lúc X1 thua, có khi nó chậm tới mấy giây hoặc mất hẳn tin.'}`}</p>
          </>
        )}
      </div>

      {het && (
        <div class="board b30-hai">
          <div class="board-head"><h3>20 ngày tiếp theo</h3><span>Mô phỏng, thuật toán cần tin trong vòng {CAN} mili giây</span></div>
          <p class="b30-chu">Nguồn nào cũng có những đợt nghẽn kéo dài vài ngày. Bạn chọn một cách lấy nguồn rồi chạy thử. Phải chạy ít nhất hai cách thì mới so sánh được.</p>
          <Segments label="Cách chọn nguồn" value={luat} onChange={(v) => keep({ luat: v })} options={Object.entries(LUAT).map(([v, l]) => ({ v, ten: l.ten }))} />
          <div class="actions"><button type="button" class="btn led solid" disabled={thu.includes(luat)} onClick={chay}>{thu.includes(luat) ? 'Cách này đã chạy rồi' : 'Chạy 20 ngày'}</button></div>
          {thu.length > 0 && (
            <ul class="b30-luat">
              {thu.map((l) => (
                <li key={l}>
                  <span><b>{LUAT[l].ten}</b>{l === guess && ' (cách bạn đã chọn)'}<small>{LUAT[l].y}{l === 'thang' || l === 'kip' ? `, đổi nguồn ${doiNguon(KQ[l].o)} lần` : ''}</small></span>
                  <strong>{pct(KQ[l].tb, 1)}</strong>
                  <div class="b30-cot" role="img" aria-label={`Tỷ lệ tin tới kịp mỗi ngày, thấp nhất ${pct(Math.min(...KQ[l].o.map((x) => x.kip)), 0)}, cao nhất ${pct(Math.max(...KQ[l].o.map((x) => x.kip)), 0)}.`}>{KQ[l].o.map((x, d) => <i key={d} style={{ height: `${x.kip * 100}%` }} />)}</div>
                </li>
              ))}
            </ul>
          )}
          {thu.length > 0 && <p class="hint">Số lớn là tỷ lệ tin tới kịp, tính trung bình 20 ngày. Mỗi cột là một ngày, cột nào thấp thì hôm đó nguồn đang dùng bị nghẽn.</p>}
          {thu.length > 1 && (
            <div class="verdict">
              <p>{thu.includes('bon')
                ? <><b>Khi dùng cả bốn nguồn, tin gần như lúc nào cũng tới kịp,</b> vì hiếm khi cả bốn cùng nghẽn một lúc. Đổi lại, bạn phải viết code và theo dõi bốn kết nối, và phải biết bỏ các tin trùng.</>
                : thu.includes('x1') ? <><b>Đo lại mỗi tối tốt hơn là giữ mãi một nguồn.</b> Mỗi đợt nghẽn kéo dài vài ngày, nên số đo tối nay thường vẫn còn đúng cho sáng mai. Bạn chưa chạy cách dùng cả bốn nguồn.</>
                  : <><b>Hai cách này đều đo lại mỗi tối, chỉ khác nhau ở thứ được đếm.</b> Trong 20 ngày này, đếm số tin tới kịp cho kết quả nhỉnh hơn đếm số lần về nhất. Bạn còn hai cách chưa chạy là giữ mãi X1 và dùng cả bốn.</>}</p>
              {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
            </div>
          )}
        </div>
      )}
      <p class="fine">{!het ? 'Khi chạy hết ngày, bạn sẽ sang phần 20 ngày tiếp theo. ' : !unlocked ? 'Khi bạn chạy đủ hai cách, phần giải thích sẽ mở ra. ' : ''}Latency, tỷ lệ mất tin và các đợt nghẽn đều là giả định. Web chọn sẵn 20 ngày này vì kết quả gần với mức trung bình.{thu.length > 3 && ` Khi chạy lại 200 lần với seed khác nhau, tỷ lệ trung bình của từng cách là: ${Object.keys(LUAT).map((l) => `${LUAT[l].ten.toLowerCase().replace('x1', 'X1')} ${pct(TB200[l], 1)}`).join(', ')}. Lấy nguồn vừa thắng tốt hơn giữ mãi X1 ở ${HON200} trên 200 lần, nên vẫn có lúc kém hơn.`}</p>
    </>
  );
}

const MO_DAU = {
  x1: `X1 thắng nhiều nhất trong ngày đầu, nhưng nếu cứ dùng mãi thì chỉ có ${pct(KQ.x1.tb, 1)} số tin tới kịp, thấp nhất trong bốn cách.`,
  thang: `Đếm lại mỗi tối thì ${pct(KQ.thang.tb, 1)} số tin tới kịp, tốt hơn giữ mãi X1 (${pct(KQ.x1.tb, 1)}). Đếm số tin tới kịp thay vì số lần thắng thì được ${pct(KQ.kip.tb, 1)}.`,
  bon: `Dùng cả bốn thì ${pct(KQ.bon.tb, 1)} số tin tới kịp, cao hơn hẳn ba cách còn lại. Đổi lại, bạn phải viết và theo dõi bốn kết nối.`,
};

export default function Bai30() {
  return (
    <LessonShell id={30}
      intro={
        <div class="prose">
          <p>Bạn có bốn <Term k="api">API</Term> cùng báo giá khớp của <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30, tạm gọi là X0, X1, X2 và X3. Thuật toán của bạn là <Term k="luotsong">scalping</Term>, mở rồi đóng lệnh chỉ trong vài giây, nên tin nào tới trễ hơn 250 mili giây thì coi như bỏ.</p>
          <p>Hôm nay bạn cho cả bốn nguồn chạy song song, và với mỗi tin, bạn đếm xem nguồn nào tới trước.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Đếm xong rồi thì từ mai bạn lấy giá ở đâu?',
        options: [
          { id: 'x1', text: 'Nguồn thắng nhiều nhất hôm nay, dùng luôn từ nay về sau' },
          { id: 'thang', text: 'Mỗi tối đếm lại, hôm sau dùng nguồn vừa thắng' },
          { id: 'bon', text: 'Dùng cả bốn nguồn, tin nào tới trước thì lấy' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <DuaTin {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Sách đếm số lần mỗi API về nhất, rồi lấy nguồn thắng hôm nay làm nguồn chính cho phiên sau (<Page n="104" />). Cách này dễ làm và theo kịp các đợt nghẽn, nhưng không cho biết lúc thua thì nguồn đó chậm bao nhiêu. Vì vậy bạn nên đếm thêm số tin tới kịp và số tin bị mất (ý này ngoài sách).</p>
          <p>Khi chưa đo được, hãy tạm dùng thứ tự của sách, từ nhanh tới chậm: API, dịch vụ cung cấp dữ liệu, <Term k="bangdien">bảng điện</Term> của công ty chứng khoán, trang tin tức (<Page n="103" />).</p>
          <p><Term k="taolap">Market making</Term>, scalping và <Term k="chenhlechgia">arbitrage</Term> cần nguồn nhanh nhất, vì dữ liệu chậm thì chỉ còn <Term k="laigiay">paper profit</Term> (<Page n="102" />). Với các thuật toán khác, nguồn nhanh giúp giảm <Term k="nhieu">noise</Term>, nên sách khuyên ai cũng nên tìm. Còn nếu giữ vị thế nhiều giờ thì trễ thêm vài giây cũng không sao, và nguồn không mất tin đáng giá hơn nguồn nhanh (cũng ngoài sách).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="doTre"><p>Bạn chọn theo thuật toán mình định viết. Cả ba thuật toán của desk đều giữ vị thế ít nhất hết phiên, nên ở bước 8, dù trễ 5 giây thì mỗi round trip cũng chỉ tốn thêm 0,05 điểm. Còn nếu bạn định làm scalping thì phải lấy nguồn nhanh nhất.</p></GhiBan>
          <HienNay k="gia-du-lieu-amibroker" />
          <HienNay k="tcbs-api" />
        </>
      }
    />
  );
}
