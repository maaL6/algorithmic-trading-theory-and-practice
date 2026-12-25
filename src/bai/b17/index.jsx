import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { money, num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { chayPhien, DICH, DIEM_DONG, GIUA, HAT, KHONG_CHAN, motVong, MUC, PHI, PHIEU, PHUT, SO_PHIEN, trungBinh } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b17.css';

const diem = (d) => `${num(d, 1)} điểm`;
const mau = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const tien = (x) => { const t = money(Math.round(x * DIEM_DONG / 1000) * 1000); return x > 0.005 ? `+${t}` : t; };
const TEN_TRAN = { [KHONG_CHAN]: 'Không giới hạn', 10: '10 hợp đồng', 3: '3 hợp đồng' };

// Vạch chia trục y cho một dải số bất kỳ.
function vach(lo, hi) {
  const rong = Math.max(hi - lo, 4), buoc = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((s) => rong / s <= 5.5) ?? 1000;
  const a = Math.floor((lo - rong * 0.04) / buoc) * buoc, b = Math.ceil((hi + rong * 0.04) / buoc) * buoc, ticks = [];
  for (let t = a; t <= b + 1e-9; t += buoc) ticks.push(t);
  return { min: a, max: b, ticks };
}

// p: phiên đã chạy được bao nhiêu phần, 1 là chạy xong.
function HaiBieuDo({ x, chu, p }) {
  const den = p === 1 ? undefined : p * PHUT;
  const cong = x.dau.ho.map((h, i) => h + x.dau.treo[i]);
  const mt = [...x.dau.ho, ...x.dau.treo, ...cong];
  const diemCua = (a) => a.map((v, i) => [i, v]);
  const truc = { min: 0, max: PHUT, ticks: [0, 60, 120, 180, 240], fmt: (v) => num(v), label: 'Phút trong phiên' };
  return (
    <div class="two">
      <figure>
        <figcaption>Tiền kiếm được, tính bằng điểm. Đường liền màu trắng là phần thu từ spread, đã trừ phí. Đường đứt là lãi lỗ của số hợp đồng đang giữ. Đường màu là tổng của hai phần đó, còn vạch vàng là hòa vốn.</figcaption>
        <LineChart height={250} label={`${chu}. Phần thu từ spread là ${signed(x.ho, 1)} điểm, lãi lỗ của số hợp đồng đang giữ là ${signed(x.treo, 1)} điểm, tổng cộng ${signed(x.tong, 1)} điểm.`}
          series={[{ id: 'c', name: 'tổng', tone: mau(x.tong), points: diemCua(cong) }, { id: 'h', name: 'spread', tone: 'white', points: diemCua(x.dau.ho) }, { id: 't', name: 'đang giữ', tone: 'dash', points: diemCua(x.dau.treo) }]} den={den}
          tipX={(v) => <em>Phút {num(v)}</em>} x={truc} y={{ ...vach(Math.min(...mt), Math.max(...mt)), fmt: (v) => num(v), tip: (v) => `${signed(v, 1)}` }} refs={[0]} />
      </figure>
      <figure>
        <figcaption>Số hợp đồng đang giữ. Phía trên vạch vàng là đang <Term k="vithemua">long</Term>, phía dưới là đang <Term k="vitheban">short</Term>.</figcaption>
        <LineChart height={250} label={`Số hợp đồng đang giữ theo thời gian, nhiều nhất là ${num(x.omMax)}, cuối phiên là ${num(x.om)}.`}
          series={[{ id: 'o', name: 'hợp đồng', tone: 'white', points: diemCua(x.dau.om) }]} den={den}
          tipX={(v) => <em>Phút {num(v)}</em>} x={truc} y={{ ...vach(Math.min(...x.dau.om), Math.max(...x.dau.om)), fmt: (v) => num(v), tip: (v) => num(v) }} refs={[0]} />
      </figure>
    </div>
  );
}

function BanChao({ guess, play, keep, unlock, unlocked, read }) {
  const d0 = PHIEU[guess], b0 = Math.round(d0 * 10);
  const em = play?.em ?? [b0], giu = play?.giu ?? null, chieu = play?.chieu ?? [];
  const [b, setB] = useState(giu ?? em[em.length - 1]);
  const d = b / 10, daChay = em.includes(b);
  const x = useMemo(() => chayPhien('em', d, KHONG_CHAN, HAT.em, true), [d]);
  const tb = daChay ? trungBinh('em', d, KHONG_CHAN) : null;
  const tot = em.reduce((a, c) => (trungBinh('em', c / 10, KHONG_CHAN).tong > trungBinh('em', a / 10, KHONG_CHAN).tong ? c : a));
  const con = Math.max(0, 3 - em.length), datDich = trungBinh('em', tot / 10, KHONG_CHAN).tong >= DICH;
  const tbPhieu = trungBinh('em', d0, KHONG_CHAN), p = useTien(em.length, 900);

  return (
    <>
      <div class="lead">
        <h2>Một ngày làm market maker</h2>
        <p>Thuật toán của bạn luôn đặt sẵn hai lệnh ở hai bên mid price, một lệnh mua thấp hơn và một lệnh bán cao hơn, mỗi lệnh 1 hợp đồng. Lúc đầu, nó chạy với khoảng cách bạn vừa đoán.</p>
        <p>Desk yêu cầu trung bình mỗi phiên yên ắng phải lãi ít nhất {DICH} điểm. Bạn hãy thử ít nhất ba khoảng cách rồi chốt một.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Phần 1: tìm khoảng cách lãi nhất</h3><span>Giá và người mua bán đều là mô phỏng</span></div>
        <div class="controls"><Slider label="Cách mid price" min={0.1} max={2} step={0.1} value={d} fmt={diem} disabled={giu !== null} onInput={(v) => setB(Math.round(v * 10))} /></div>
        <div class="table-scroll">
          <table class="quote b17-gia">
            <caption class="sr">Hai giá bạn đặt khi cách mid price {diem(d)}</caption>
            <thead><tr><th scope="col">Bạn mua</th><th scope="col">Mid price</th><th scope="col">Bạn bán</th><th scope="col">Một round trip, trừ phí</th></tr></thead>
            <tbody><tr><td>{num(GIUA - d, 1)}</td><td class="tc">{num(GIUA, 1)}</td><td>{num(GIUA + d, 1)}</td><td class={mau(motVong(d))}>{signed(motVong(d), 2)}</td></tr></tbody>
          </table>
        </div>
        {giu === null && <div class="actions">
          <button type="button" class={`btn led ${daChay ? '' : 'solid'}`} disabled={daChay} onClick={() => keep({ em: [...em, b] })}>{daChay ? `Đã chạy với khoảng cách ${diem(d)}` : `Chạy phiên yên ắng, cách ${diem(d)}`}</button>
          <span class="hint">{!daChay ? 'Hai giá ở trên là lúc mở cửa. Khi mid price đổi, thuật toán dời cả hai lệnh theo để giữ đúng khoảng cách này.' : con > 0 ? `Kéo thanh sang khoảng cách khác. Bạn còn phải thử ít nhất ${con} lần nữa.` : datDich ? 'Đã đạt yêu cầu. Bạn có thể chốt ở bên dưới hoặc thử thêm.' : `Khoảng cách tốt nhất của bạn mới được ${signed(trungBinh('em', tot / 10, KHONG_CHAN).tong, 1)} điểm. Hãy thử khoảng cách khác.`}</span>
        </div>}
        {daChay && <>
          <div class="stats">
            <Stat label="Khớp trong phiên này" value={`${num(x.khop)} lần`} note={`mua ${num(x.mua)}, bán ${num(x.ban)}`} />
            <Stat label="Lãi lỗ phiên này" value={`${signed(x.tong, 1)} điểm`} tone={mau(x.tong)} note={tien(x.tong)} />
            <Stat label={`Trung bình ${SO_PHIEN} phiên yên ắng`} value={`${signed(tb.tong, 1)} điểm`} tone={mau(tb.tong)} note={`${tien(tb.tong)} mỗi phiên`} />
            <Stat label="Số phiên bị lỗ" value={`${num(tb.lo)}/${SO_PHIEN}`} note="với cùng khoảng cách này" />
          </div>
          <HaiBieuDo x={x} p={p} chu={`Phiên yên ắng, đặt lệnh cách mid price ${diem(d)}`} />
        </>}
        <NhatKy label="Các khoảng cách đã chạy trong phiên yên ắng" cot={['Khoảng cách', 'Khớp mỗi phiên', 'Một round trip, trừ phí', `Trung bình ${SO_PHIEN} phiên`]}
          dong={[...em].sort((a, c) => a - c).map((c) => { const t = trungBinh('em', c / 10, KHONG_CHAN); return { id: c, tone: mau(t.tong), o: [`${diem(c / 10)}${c === b0 ? ' (bạn đoán)' : ''}`, `${num(t.khop, t.khop < 10 ? 1 : 0)} lần`, `${signed(motVong(c / 10), 2)} điểm`, `${signed(t.tong, 1)} điểm`] }; })} />
        <div class="verdict">
          <p>Bạn đoán <b>{diem(d0)}</b>. Với khoảng cách này, mỗi phiên khớp trung bình {num(tbPhieu.khop, tbPhieu.khop < 10 ? 1 : 0)} lần và {tbPhieu.tong >= 0 ? 'lãi' : 'lỗ'} <b class={mau(tbPhieu.tong)}>{num(Math.abs(tbPhieu.tong), 1)} điểm</b>.{' '}
            {guess === 'sat' && 'Trong bốn phương án thì đây là phương án khớp nhiều nhất, và cũng là phương án duy nhất bị lỗ, vì mỗi round trip chỉ thu được 0,2 điểm mà phải trả 0,43 điểm phí.'}
            {guess === 'vua' && 'Như vậy là có lãi, nhưng hơn hai phần ba spread đã phải trả cho phí.'}
            {guess === 'xa' && 'Số lần khớp ít hơn hẳn so với 0,1 điểm mà vẫn lãi, vì sau khi trừ phí mỗi round trip còn được 0,77 điểm.'}
            {guess === 'ratxa' && 'Mỗi round trip lãi rất dày, nhưng phần lớn các phiên không có ai khớp với lệnh của bạn.'}
          </p>
          {giu === null && con === 0 && datDich && <div class="actions"><button type="button" class="btn led solid" onClick={() => { setB(tot); keep({ giu: tot }); }}>Chốt {diem(tot / 10)}, sang phiên hôm sau</button></div>}
        </div>
      </div>
      {giu !== null && <PhienChieu d={giu / 10} chieu={chieu} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">Lượng người mua bán và mức biến động của giá ở đây là giả định để minh họa, không phải số đo từ thị trường. Phí 0,43 điểm lấy theo biểu phí năm 2026. Phiên vẽ trên biểu đồ được chọn vì kết quả khá gần mức trung bình của {SO_PHIEN} phiên. Từng phiên riêng lẻ có thể khác xa, nên bạn hãy nhìn vào số trung bình.</p>
    </>
  );
}

function PhienChieu({ d, chieu, keep, unlock, unlocked, read }) {
  const [tran, setTran] = useState(chieu[chieu.length - 1] ?? KHONG_CHAN);
  const da = chieu.includes(tran), chuTran = tran === KHONG_CHAN ? 'không giới hạn' : `giới hạn ${tran} hợp đồng`;
  const x = useMemo(() => chayPhien('chieu', d, tran, HAT.chieu, true), [d, tran]);
  const tb = da ? trungBinh('chieu', d, tran) : null;
  const chay = () => { const next = [...chieu, tran]; keep({ chieu: next }); if (next.length >= 2) unlock(); };
  const an = trungBinh('em', d, KHONG_CHAN).tong, p = useTien(chieu.length, 900);
  return (
    <div class="board b17-viec">
      <div class="board-head"><h3>Phần 2: phiên một chiều</h3><span>Giá và người mua bán đều là mô phỏng</span></div>
      <p class="lead-in">Sáng hôm sau có tin tốt. Cứ bốn người mua mới có một người bán, và mid price nhích lên suốt phiên. Thuật toán vẫn đặt lệnh ở cả hai bên, cách mid price {diem(d)}. Trước giờ mở cửa, bạn được quy định thuật toán giữ tối đa bao nhiêu hợp đồng về một phía.</p>
      <div class="controls"><Segments label="Số hợp đồng tối đa được giữ" value={tran} options={[KHONG_CHAN, 10, 3].map((v) => ({ v, ten: TEN_TRAN[v] }))} onChange={setTran} /></div>
      <div class="actions">
        <button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={chay}>{da ? 'Đã chạy với giới hạn này' : `Chạy phiên một chiều, ${chuTran}`}</button>
        {da && chieu.length < 2 && <span class="hint">Đổi sang giới hạn khác rồi chạy lại đúng phiên này.</span>}
      </div>
      {da && <>
        <div class="stats">
          <Stat label="Số lần bạn bán" value={`${num(x.ban)} lần`} note={`còn mua ${num(x.mua)} lần`} />
          <Stat label="Cuối phiên đang giữ" value={`${num(Math.abs(x.om))} hợp đồng`} note={x.om < 0 ? 'đều là short' : 'đều là long'} />
          <Stat label="Lãi lỗ phiên này" value={`${signed(x.tong, 0)} điểm`} tone={mau(x.tong)} note={tien(x.tong)} />
          <Stat label={`Trung bình ${SO_PHIEN} phiên như vậy`} value={`${signed(tb.tong, 0)} điểm`} tone={mau(tb.tong)} note={`lỗ ${num(tb.lo)}/${SO_PHIEN} phiên`} />
        </div>
        <HaiBieuDo x={x} p={p} chu={`Phiên một chiều, ${chuTran}`} />
        <p>Mid price đi từ {num(GIUA)} lên {num(GIUA + x.gia, 1)}. Phần spread vẫn mang về {signed(x.ho, 1)} điểm, nhưng số hợp đồng đang giữ lại ngược chiều giá nên lỗ mất {num(Math.abs(x.treo), 0)} điểm.</p>
      </>}
      {chieu.length > 0 && <NhatKy label="Các giới hạn đã chạy trong phiên một chiều" cot={['Giới hạn', 'Giữ cuối phiên', `Trung bình ${SO_PHIEN} phiên`, 'Bằng lãi của']}
        dong={[KHONG_CHAN, 10, 3].filter((t) => chieu.includes(t)).map((t) => { const m = trungBinh('chieu', d, t); return { id: t, tone: mau(m.tong), o: [TEN_TRAN[t], `${num(m.om, 0)} hợp đồng`, `${signed(m.tong, 0)} điểm`, an > 0.05 ? `${num(Math.abs(m.tong) / an, 0)} phiên yên ắng` : 'không bù được'] }; })} />}
      {unlocked && <div class="verdict">
        <p><b>Đặt giới hạn không làm phiên này có lãi, nhưng nó quyết định bạn lỗ bao nhiêu.</b> Mỗi lần có người mua là bạn short thêm một hợp đồng, rồi giá lại lên tiếp.</p>
        <MoiMuc d={d} />
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
      </div>}
    </div>
  );
}

function MoiMuc({ d }) {
  const kq = useMemo(() => Object.fromEntries(['em', 'dong'].map((l) => [l, MUC.map((m) => [m, trungBinh(l, m, KHONG_CHAN).tong])])), []);
  return (
    <figure class="solo">
      <figcaption>Lãi trung bình một phiên, tùy theo bạn đặt lệnh cách mid price bao xa. Đường liền là phiên yên ắng, đường đứt là phiên biến động mạnh nhưng không có xu hướng. Vạch vàng là hòa vốn.</figcaption>
      <LineChart height={250} label="Lãi trung bình theo khoảng cách tới mid price. Phiên yên ắng lãi nhiều nhất ở quanh 0,5 điểm, phiên biến động mạnh lãi nhiều nhất ở khoảng 1 tới 1,5 điểm. Ở 0,1 điểm thì cả hai đều lỗ."
        series={[{ id: 'em', name: 'yên ắng', tone: 'white', points: kq.em, end: false }, { id: 'dong', name: 'biến động mạnh', tone: 'dash', points: kq.dong, end: false }]}
        marks={[{ x: d, label: `bạn chốt ${num(d, 1)}` }]} tipX={(v) => <em>Cách mid price {diem(v)}</em>}
        x={{ min: 0.1, max: 2, ticks: [0.1, 0.5, 1, 1.5, 2], fmt: (v) => num(v, 1), label: 'Cách mid price (điểm)' }}
        y={{ min: -40, max: 80, ticks: [-40, 0, 40, 80], fmt: (v) => num(v), tip: (v) => `${signed(v, 1)} điểm` }} refs={[0]} />
      <p class="hint">Phiên yên ắng lãi nhiều nhất ở quanh 0,5 điểm. Vào ngày biến động mạnh thì phải đặt xa hơn, khoảng 1 tới 1,5 điểm, và một phiên như vậy lãi nhiều hơn hẳn.</p>
      <TableView head={['Khoảng cách', 'Phiên yên ắng', 'Phiên biến động mạnh']} rows={MUC.map((m, i) => [diem(m), `${signed(kq.em[i][1], 1)}`, `${signed(kq.dong[i][1], 1)}`])} />
    </figure>
  );
}

const PHIEU_CHU = { sat: 'cách 0,1 điểm, sát nhất', vua: 'cách 0,3 điểm', xa: 'cách 0,6 điểm', ratxa: 'cách 2 điểm, xa nhất' };
export default function Bai17() {
  return (
    <LessonShell id={17}
      intro={
        <div class="prose">
          <p>Desk của bạn thử làm <Term k="taolap">market making</Term> trên <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30. Giá đang ở quanh {num(GIUA)} điểm, mỗi <Term k="diem">điểm</Term> là 100.000 đồng.</p>
          <p>Bạn đặt sẵn một lệnh mua thấp hơn <Term k="giagiua">mid price</Term> và một lệnh bán cao hơn. Ai cần bán ngay thì bán cho bạn, ai cần mua ngay thì mua của bạn. Khi cả hai lệnh đều khớp, bạn thu được trọn phần chênh giữa hai giá, tức là <Term k="chenhlechmuaban">spread</Term>, rồi trả {num(PHI, 2)} điểm phí cho cả <Term k="vonggiaodich">round trip</Term>.</p>
          <p>Hôm nay thị trường yên ắng, và cả phiên dài 240 phút.</p>
        </div>
      }
      slip={{
        title: 'Bạn đặt mỗi lệnh cách mid price bao xa để cả phiên lãi nhiều nhất?',
        options: [
          { id: 'sat', text: '0,1 điểm: sát nhất nên khớp liên tục, mỗi lần lãi một chút' },
          { id: 'vua', text: '0,3 điểm: vẫn khớp nhiều mà mỗi lần lãi dày hơn' },
          { id: 'xa', text: '0,6 điểm: khớp ít đi hẳn' },
          { id: 'ratxa', text: '2 điểm: lâu lâu mới khớp, nhưng mỗi round trip thu được tới 4 điểm' },
        ],
        say: (g) => PHIEU_CHU[g],
      }}
      sim={(p) => <BanChao {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => {
        const t = trungBinh('em', PHIEU[g], KHONG_CHAN);
        return (
          <>
            <p>Cách mid price {diem(PHIEU[g])} thì sau phí mỗi round trip {motVong(PHIEU[g]) >= 0 ? 'lãi' : 'lỗ'} {num(Math.abs(motVong(PHIEU[g])), 2)} điểm, và một phiên yên ắng {t.tong >= 0 ? 'lãi' : 'lỗ'} trung bình {num(Math.abs(t.tong), 1)} điểm. {g === 'xa' ? 'Bạn đã chọn đúng vùng tốt nhất.' : g === 'sat' ? 'Càng khớp nhiều thì càng phải trả phí nhiều lần.' : 'Vùng tốt nhất nằm quanh 0,5 tới 0,6 điểm.'}</p>
            <p>Market making chỉ có lãi khi spread lớn hơn chi phí. Ở Việt Nam, đặt đúng ở <Term k="giacho">bid và ask</Term> tốt nhất thì hiếm khi được vậy, trừ những ngày biến động mạnh. Đặt xa hơn thì khớp ít hơn nhưng dễ thành công hơn (<Page n="54" />).</p>
            <p>Cách này còn giả định là cả hai bên đều khớp. Trong phiên một chiều, phần lớn lệnh khớp nằm ở một bên, nên bạn giữ ngày càng nhiều hợp đồng ngược chiều giá (<Page n="53" />). Cách đặt giới hạn ở phần 2 thì sách không nhắc tới.</p>
            <p>Đừng nhầm market maker với <Term k="doilai">đội lái</Term>. Market maker đặt lệnh thật ở cả hai bên, còn đội lái tạo cung cầu giả và tung tin sai (<Page n="53" />).</p>
            <p>Cổ phiếu mua xong phải chờ về nên bạn cần có sẵn hàng để bán. Phái sinh mua bán trong ngày được nên dễ làm hơn. Cả hai đều cần hệ thống đặt và hủy lệnh đủ nhanh (<Page n="54" />).</p>
          </>
        );
      }}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Nếu sau này bạn viết một bot market making, hãy chuẩn bị ba con số: khoảng cách tới mid price, số hợp đồng tối đa được giữ, và phí của một round trip. Backtest thường giả định rằng lệnh đang chờ lúc nào cũng khớp, mà toàn bộ lãi của chiến lược này lại dựa vào đúng giả định đó.</p>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
          <HienNay k="ban-trong-ngay" />
        </>
      }
    />
  );
}
