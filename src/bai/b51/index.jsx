import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Rich, Stat, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { GhiBan, TRUONG, useBan } from '../../ban/ban.jsx';
import { num, signed } from '../../core/format.js';
import { giua, useTien } from '../../core/nhip.js';
import { chay, CHAY_LIEU, congDon, DOAN, DUNG_OAN, KET, lenhBan, LOI_THE, MAU, motNam, N, NGUONG, nhieuNam, PHI, SEED, SO_NAM, SU, sut, tong } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b51.css';

const X = motNam(SEED), QUY_TRINH = congDon(chay(X, MAU.quyTrinh)), DE_YEN = congDon(chay(X, MAU.ke));
const trieu = (x) => `${num(Math.abs(x), 1)} triệu`;
const doi = (x) => `${signed(x, 1)} triệu`;
const tone = (x) => (x > 0.049 ? 'up' : x < -0.049 ? 'down' : 'tc');
const muoi = (s) => tong(X, s.tai, s.tai + DOAN);

const NUT = { tat: 'Dừng thuật toán, tự xử lý bằng tay', dao: 'Dừng thuật toán, tự đặt lệnh ngược lại', ghi: 'Để thuật toán chạy, ghi một dòng vào sổ ý tưởng', nho: 'Để thuật toán chạy, đặt lệnh nhỏ ở tài khoản khác' };
const NGAN = { tat: 'dừng thuật toán', dao: 'đặt lệnh ngược', ghi: 'ghi sổ ý tưởng', nho: 'đặt lệnh nhỏ riêng' };
const LOAI = { cam: 'cảm giác', do: 'đo được', hong: 'hỏng thật' };
const CHUYEN = {
  tin: { ten: 'Tin xấu tràn ngập', so: 'Có nên giảm khối lượng khi tin xấu dồn dập không? Chạy backtest thử.' },
  ba: { ten: 'Lỗ ba lệnh liền', chu: `Ba lệnh vừa rồi đều lỗ, tổng cộng mất ${trieu(tong(X, 61, 64))}. Bạn có cảm giác thuật toán đang lạc nhịp với thị trường.`, so: 'Lỗ ba lệnh liền có hay xảy ra không? Đếm lại trong backtest.' },
  dinh: { ten: 'Lãi đang ở đỉnh', chu: 'Lãi của thuật toán vừa lên mức cao nhất từ đầu năm. Bạn sợ mất phần lãi đó nên muốn dừng lại cho chắc.', so: 'Thử luật nghỉ vài lệnh mỗi khi equity curve lập đỉnh mới.' },
  ket: { ten: 'Vị thế bị kẹt', chu: 'Thuật toán báo đã đóng vị thế, nhưng tài khoản ở công ty chứng khoán cho thấy vị thế vẫn còn nguyên. Giá đang chạy ngược với bạn.' },
  'dao-han': { ten: 'Lỗ vào ngày đáo hạn', chu: 'Xem lại lịch sử lệnh, bạn thấy ba tháng liền cứ chiều [[daohan|ngày đáo hạn]] là thuật toán lỗ. Hôm nay lại đúng là ngày đáo hạn.', so: 'Không mở vị thế vào chiều ngày đáo hạn. Backtest riêng luật này trên năm năm dữ liệu.' },
  chat: { ten: 'Nhóm chat hoảng loạn', chu: 'Nhóm chat bảo ngày mai thị trường sập, ai cũng đã bán hết rồi. Thuật toán của bạn vẫn đang giữ long.', so: 'Ghi lại ngày giờ nhóm chat hoảng loạn, tháng sau đối chiếu với giá.' },
  nguong: { ten: 'Chạm ngưỡng dừng', chu: `Thuật toán vừa sụt ${trieu(sut(congDon(X.slice(0, 200))))} từ đỉnh. Trước khi chạy thật, bạn đã viết: drawdown quá ${NGUONG} triệu thì dừng. Bây giờ bạn lại có linh cảm là nó sắp hồi.` },
};

function ketQua(k, c) {
  const s = SU[k], d = muoi(s), cuoi = tong(chay(X, MAU.ke), s.tai), dau = tong(X, s.tai, s.tai + DOAN);
  if (s.id === 'ket') return { tat: `Bạn gọi công ty chứng khoán để đóng bằng tay, mất ${trieu(KET.tat)}, rồi ngồi tìm lỗi.`, dao: `Lệnh ngược của bạn đóng được vị thế. Nhưng lúc bật lại, thuật toán không biết điều đó nên gửi thêm một lệnh đóng nữa. Xử lý xong thì mất ${trieu(KET.dao)}.` }[c] ?? `Không ai đóng vị thế đó, tới chiều thì nó lỗ ${trieu(KET.ghi)}.`;
  if (s.id === 'nguong') return {
    tat: `Bạn dừng đúng như đã viết. Nếu cứ để chạy thì mười lệnh đầu gỡ lại được ${trieu(dau)}, nhưng tính tới cuối năm lại lỗ ${trieu(cuoi)}.`,
    dao: `Đặt lệnh ngược lại cũng lỗ ${trieu(tong(chay(X, [...MAU.ke.slice(0, 6), 'dao']), s.tai))}. Thị trường đã đổi, nên trừ phí và slippage xong thì vào chiều nào cũng mất tiền.`,
  }[c] ?? `Mười lệnh đầu gỡ lại được ${trieu(dau)}, đúng như linh cảm của bạn. Nhưng tính tới cuối năm thì đoạn này lỗ ${trieu(cuoi)}.`;
  const kq = (x) => `${x < 0 ? 'lỗ' : 'lãi'} ${trieu(x)}`, neu = `Nếu cứ để chạy, mười lệnh tiếp theo sẽ ${kq(d)}.`;
  if (c === 'tat') return d < 0 ? `${neu} Bạn đứng ngoài nên tránh được trọn khoản đó.` : `${neu} Bạn đứng ngoài nên không được đồng nào.`;
  if (c === 'dao') return `${neu} Bạn đặt ngược lại nên ${kq(-d - DOAN * PHI)}.`;
  if (c === 'nho') return `Mười lệnh tiếp theo, thuật toán ${kq(d)}. Lệnh nhỏ ở tài khoản khác ${kq((-d - DOAN * PHI) / 10)}, còn kết quả của thuật toán thì không bị lẫn.`;
  return `Mười lệnh tiếp theo, thuật toán ${kq(d)}. Sổ ý tưởng có thêm một dòng: “${CHUYEN[s.id].so}”`;
}

function MotNam({ guess, play, keep, unlock, unlocked, read }) {
  const chon = play?.chon ?? [guess], k = chon.length, xong = k === SU.length, s = SU[k];
  const hop = useRef(null), ket = useRef(null);
  const l = useMemo(() => chay(X, chon), [chon.join()]);
  const cum = congDon(l), t = l.length, tien = cum[t], di = useTien(k, 900); // đường chạy tiếp từ chuyện vừa rồi tới chuyện kế tiếp
  // Dừng ở lần chạm ngưỡng thì thuật toán chỉ có 200 lệnh. Trong năm so với thuật toán để yên, hết năm so với desk làm đúng quy trình.
  const mayChay = xong && chon[6] === 'tat' ? SU[6].tai : t, moc = xong ? QUY_TRINH : DE_YEN, tenMoc = xong ? 'Làm đúng quy trình' : 'Để thuật toán tự chạy';
  const ban = lenhBan(chon), tay = chon.filter((c, i) => SU[i].loai !== 'hong' && (c === 'tat' || c === 'dao')).length;
  const bam = (c) => {
    keep({ chon: [...chon, c] });
    setTimeout(() => { const o = k + 1 === SU.length ? ket : hop; o.current?.focus({ preventScroll: true }); o.current?.scrollIntoView({ block: 'nearest' }); }, 0);
  };
  const ds = [...cum, ...moc.slice(0, t + 1)], lo = Math.floor((Math.min(...ds) - 2) / 5) * 5, hi = Math.ceil((Math.max(...ds) + 2) / 5) * 5;
  const vach = []; for (let v = Math.ceil(lo / 10) * 10; v <= hi; v += 10) vach.push(v);
  return (
    <>
      <div class="lead"><h2>Bảy lần muốn can thiệp</h2><p>Trong năm nay có bảy lần bạn muốn can thiệp vào thuật toán. Lần đầu làm theo lựa chọn bạn vừa chốt, sáu lần sau bạn chọn tiếp. Mỗi lần can thiệp thường ảnh hưởng tới mười lệnh kế tiếp.</p></div>
      <div class="board">
        <div class="board-head"><h3>Năm đầu chạy tiền thật</h3><span>Mô phỏng, {num(t)}/{N} lệnh</span></div>
        {!xong && (
          <div class="b51-chuyen" ref={hop} tabIndex={-1} aria-live="polite">
            <p class="b51-qua"><b>{CHUYEN[SU[k - 1].id].ten}, bạn chọn {NGAN[chon[k - 1]]}.</b> {ketQua(k - 1, chon[k - 1])}</p>
            <p><b>Sau lệnh thứ {s.tai}.</b> <Rich text={CHUYEN[s.id].chu} /></p>
            <div class="b51-nut">{Object.entries(NUT).map(([c, chu]) => <button key={c} type="button" class="btn led" onClick={() => bam(c)}>{chu}</button>)}</div>
          </div>
        )}
        {xong && (
          <div class="b51-chuyen" ref={ket} tabIndex={-1}>
            <p class="b51-qua"><b>{CHUYEN.nguong.ten}, bạn chọn {NGAN[chon[6]]}.</b> {ketQua(6, chon[6])}</p>
            <p><b>Hết năm, desk của bạn {tien >= 0 ? 'lãi' : 'lỗ'} {trieu(tien)}.</b> Làm đúng quy trình thì lãi {trieu(QUY_TRINH[N])}. Quy trình đó là: có linh cảm thì vẫn để thuật toán chạy, còn hỏng thật hoặc chạm ngưỡng thì dừng. {tay ? `Trong 5 lần nghi ngờ mà thuật toán không hỏng, bạn đã can thiệp ${tay} lần.` : 'Trong 5 lần nghi ngờ mà thuật toán không hỏng, lần nào bạn cũng để yên.'}</p>
          </div>
        )}
        <div class="stats">
          <Stat label="Desk của bạn" value={doi(tien)} tone={tone(tien)} />
          <Stat label={tenMoc} value={doi(moc[t])} tone={tone(moc[t])} />
          <Stat label="Drawdown của thuật toán" value={trieu(sut(congDon(X.slice(0, mayChay))))} note={`ngưỡng dừng ${NGUONG} triệu`} />
          <Stat label="Lệnh không bị can thiệp" value={`${num(mayChay - ban)}/${num(mayChay)}`} note="thuật toán chạy trọn từ đầu tới cuối" />
        </div>
        <figure class="solo">
          <figcaption>Lãi lỗ cộng dồn, tính bằng triệu đồng. <i class="key" />desk của bạn, <i class="key dash" />{tenMoc.toLowerCase()}. Vạch vàng là hòa vốn.</figcaption>
          <LineChart den={di === 1 ? undefined : giua(SU[k - 1].tai, t, di)} height={220} label={`Sau ${t} lệnh, desk của bạn ${doi(tien)}, ${tenMoc.toLowerCase()} ${doi(moc[t])}.`}
            series={[{ id: 'b', name: 'desk của bạn', tone: 'white', points: cum.map((v, i) => [i, v]) }, { id: 'q', name: tenMoc.toLowerCase(), tone: 'dash', points: moc.slice(0, t + 1).map((v, i) => [i, v]) }]}
            marks={xong ? [{ x: 200, label: 'chạm ngưỡng' }] : []} tipX={(v) => <em>Sau {num(v)} lệnh</em>}
            x={{ min: 0, max: N, ticks: [0, 50, 100, 150, 200, 250], fmt: (v) => num(v), label: 'Số lệnh' }}
            y={{ min: lo, max: hi, ticks: vach, fmt: (v) => signed(v), tip: (v) => signed(v, 1) }} refs={[0]} />
        </figure>
      </div>
      {xong && <SauNam {...{ chon, play, keep, unlock, unlocked, read }} />}
      <p class="fine">Thuật toán ở đây lãi trung bình {num(LOI_THE, 1)} triệu mỗi lệnh, và lệnh nào cũng có thể lãi hoặc lỗ hơn 1 triệu. Mọi số tiền là giả định của bài, không lấy từ sách. Drawdown của thuật toán tính cả những lệnh nó đáng lẽ đã đặt trong lúc bị bạn dừng. {xong ? 'Dãy lệnh này được chọn sẵn để lần nghi ngờ đầu tiên trông như linh cảm đúng. Trong 1.000 năm khác, linh cảm không đúng nhiều hơn tung đồng xu.' : 'Khi hết năm, bạn chạy thêm 1.000 năm khác thì phần giải thích sẽ mở ra.'}</p>
    </>
  );
}

function SauNam({ chon, play, keep, unlock, unlocked, read }) {
  const nam = play?.nam, r = useRef(null);
  const cach = useMemo(() => {
    if (!nam) return [];
    const giong = (m) => m.every((c, i) => c === chon[i] || (['ghi', 'nho'].includes(c) && ['ghi', 'nho'].includes(chon[i])));
    const ds = [['Làm đúng quy trình', MAU.quyTrinh], ['Dừng mỗi lần sợ', MAU.tat], ['Đặt ngược mỗi lần sợ', MAU.dao], ['Không bao giờ can thiệp', MAU.ke]].map(([ten, m]) => ({ ten: giong(m) ? `${ten} (bạn)` : ten, m, ban: giong(m) }));
    if (!ds.some((x) => x.ban)) ds.unshift({ ten: 'Đúng bảy lựa chọn của bạn', m: chon });
    return ds.map((x) => ({ ...x, ...nhieuNam(x.m) }));
  }, [nam, chon.join()]);
  const tat = cach.find((x) => x.m === MAU.tat);
  const dem = () => { keep({ nam: true }); unlock(); setTimeout(() => r.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board b51-dau">
      <div class="board-head"><h3>Bảy lần đó thuộc ba loại</h3><span>So với làm đúng quy trình</span></div>
      <NhatKy label="Bảy lần muốn can thiệp" cot={['Chuyện xảy ra', 'Loại', 'Bạn chọn', 'Hơn kém (triệu)']} dong={SU.map((s, i) => {
        const a = [...MAU.quyTrinh]; a[i] = chon[i];
        const d = tong(chay(X, a)) - tong(chay(X, MAU.quyTrinh));
        return { id: s.id, o: [CHUYEN[s.id].ten, LOAI[s.loai], NGAN[chon[i]], Math.abs(d) < 0.05 ? '0' : <span class={tone(d)}>{signed(d, 1)}</span>] };
      })} />
      {!nam ? <><p class="b51-so">Một năm thì chưa đủ để biết cách nào tốt hơn. Hãy cho đúng bảy chuyện này lặp lại trong {num(SO_NAM)} năm khác, mỗi năm một dãy lệnh khác nhau.</p><button type="button" class="btn led solid" onClick={dem}>Chạy {num(SO_NAM)} năm khác</button></>
        : <div class="verdict" tabIndex={-1} ref={r}>
          <NhatKy label={`Các cách làm qua ${num(SO_NAM)} năm`} cot={['Cách làm', 'Lãi mỗi năm', 'Hơn quy trình']} dong={cach.map((x) => ({ id: x.ten, o: [x.ten, <span class={tone(x.tb)}>{doi(x.tb)}</span>, x.m === MAU.quyTrinh ? '' : `${num(x.hon)}/${num(SO_NAM)} năm`] }))} />
          <p class="hint">Dừng mỗi lần sợ thì tính chung là kém hơn, vậy mà trong {num(tat.hon)} trên {num(SO_NAM)} năm nó vẫn cho kết quả tốt hơn. Ai gặp đúng một năm như vậy sẽ tin là linh cảm của mình đúng.</p>
          <p class="hint">Không bao giờ can thiệp còn kém hơn cả đặt ngược, vì trong bài này cứ chạm ngưỡng là thuật toán đã hỏng thật. Ngoài đời có lúc ngưỡng báo nhầm, như ở bài 40. Dừng oan thì bạn bỏ lỡ khoảng {num(DUNG_OAN)} triệu, còn hỏng thật mà vẫn cho chạy thì mất khoảng {num(CHAY_LIEU, 1)} triệu.</p>
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
        </div>}
    </div>
  );
}

function LuatCuaBan() {
  const { desk } = useBan();
  const co = ['chotVong', 'chotLo', 'boiDung'].map((k) => ({ f: TRUONG[k], v: desk[k] }));
  const VIEC = { chotVong: (v) => `Hệ thống gửi quá ${v} lệnh mỗi phút`, chotLo: (v) => `Lỗ quá ${num(v * 100)}% vốn trong một ngày`, boiDung: (v) => `Drawdown vượt ${num(v, v % 1 ? 1 : 0)} lần max drawdown ở bước 5` };
  return (
    <>
      <section class="b51-tat">
        <h3>Những lúc được phép dừng thuật toán của bạn</h3>
        <ul>
          {co.map(({ f, v }) => <li key={f.k}>{v !== undefined && v !== null ? <>{VIEC[f.k](v)}<span>bạn đã chọn ở bài {f.bai}</span></> : <>{f.ten}: bạn chưa chọn<span><a href={`#/bai/${f.bai}`}>Bài {f.bai}</a> sẽ hỏi bạn con số này</span></>}</li>)}
          <li>Thuật toán và tài khoản không khớp nhau<span>vị thế bị kẹt, lệnh gửi trùng, dữ liệu đứng yên</span></li>
        </ul>
      </section>
      <GhiBan k="luatNghiNgo"><p>{desk.aiTra === 'chua-biet' ? 'Ở bài 25 bạn trả lời là chưa biết lãi của mình đến từ ai. Đó là điều đầu tiên nên ghi vào sổ ý tưởng.' : 'Những nghi ngờ không nằm trong danh sách trên thì xử lý theo cách bạn chọn ở đây.'}</p></GhiBan>
    </>
  );
}

const TAT = nhieuNam(MAU.tat).tb, DAO = nhieuNam(MAU.dao).tb, QT = nhieuNam(MAU.quyTrinh).tb, DAU = muoi(SU[0]);
export default function Bai51() {
  return (
    <LessonShell id={51}
      intro={
        <div class="prose">
          <p>Thuật toán của bạn đã chạy tiền thật được 20 <Term k="lenh">lệnh</Term>. Theo backtest, mỗi lệnh lãi trung bình 100.000 đồng và <Term k="mdd">max drawdown</Term> là 8 triệu. Trước khi chạy, bạn đã chốt một <Term k="nguongdung">ngưỡng dừng</Term>: drawdown quá {NGUONG} triệu thì dừng.</p>
          <p>Sáng nay báo nào cũng viết là thị trường sắp giảm mạnh, còn thuật toán thì chuẩn bị mở <Term k="vithemua">long</Term>. Chưa chạm ngưỡng nào cả, nhưng tay bạn đã đặt sẵn lên nút dừng.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn làm gì?',
        options: [
          { id: 'tat', text: 'Dừng thuật toán, chờ thị trường yên rồi bật lại' },
          { id: 'dao', text: 'Dừng thuật toán, tự tay đặt lệnh ngược lại' },
          { id: 'ghi', text: 'Để thuật toán chạy, ghi điều bạn nghi ngờ vào sổ ý tưởng' },
          { id: 'nho', text: 'Để thuật toán chạy, đặt một lệnh rất nhỏ ở tài khoản khác' },
        ],
        say: (g) => ({ tat: 'dừng thuật toán', dao: 'dừng thuật toán, đặt lệnh ngược lại', ghi: 'để thuật toán chạy, ghi vào sổ ý tưởng', nho: 'để thuật toán chạy, đặt lệnh nhỏ ở tài khoản khác' })[g],
      }}
      sim={(p) => <MotNam {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{
            tat: `Bạn dừng thuật toán và tránh được khoản lỗ ${trieu(DAU)}. Nhưng nếu lần nào sợ cũng làm vậy thì trung bình mỗi năm chỉ còn lãi ${trieu(TAT)}, thay vì ${trieu(QT)}.`,
            dao: `Bạn đặt lệnh ngược lại và lãi ${trieu(-DAU - DOAN * PHI)}. Nhưng nếu lần nào sợ cũng làm vậy thì trung bình mỗi năm chỉ còn lãi ${trieu(DAO)}, thay vì ${trieu(QT)}.`,
            ghi: `Bạn để thuật toán chạy và lỗ ${trieu(DAU)} ở mười lệnh sau tin xấu. Nhưng tính trung bình 1.000 năm, làm đúng quy trình lãi ${trieu(QT)} mỗi năm, còn dừng mỗi lần sợ chỉ lãi ${trieu(TAT)}.`,
            nho: `Thuật toán lỗ ${trieu(DAU)} ở mười lệnh sau tin xấu. Nhưng tính trung bình 1.000 năm, làm đúng quy trình lãi ${trieu(QT)} mỗi năm, còn dừng mỗi lần sợ chỉ lãi ${trieu(TAT)}.`,
          }[g]}</p>
          <p>Người mới rất hay nghi ngờ thuật toán do chính mình viết. Nếu bạn can thiệp, sách nêu bốn hậu quả (<Page n="201–202" />). Bạn quay lại giao dịch theo cảm tính. Bạn căng thẳng hơn, vì lãi thì bớt tin thuật toán, mà lỗ thì hối hận. Bạn mất luôn thời gian rảnh vì phải ngồi theo dõi. Và số liệu bị lẫn lộn nên không đánh giá được thuật toán nữa.</p>
          <p>Khi nghi ngờ, hãy tự hỏi điều đó có đo được không (<Page n="203" />). Nếu đo được thì ghi vào <Term k="soytuong">sổ ý tưởng</Term> để phát triển thành thuật toán hoặc tính năng mới. Nếu chỉ là cảm giác thì đừng làm gì, hoặc đặt lệnh nhỏ ở tài khoản khác cho nhẹ lòng.</p>
          <p>Hỏng thật thì khác. Khi hệ thống không đóng được vị thế, hoặc drawdown chạm ngưỡng đã chốt, bạn phải can thiệp (<Page n="153" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<LuatCuaBan />}
    />
  );
}
