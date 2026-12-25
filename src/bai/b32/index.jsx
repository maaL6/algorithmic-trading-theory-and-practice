import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { money, num, pct, signed, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BAO_CAO_2, COC, DIEM, DONG, HOP_DONG, LAI_AO, LAI_NAM, LAI_VONG, LOI, NHIEU_NAM, PHI, PHIEN, RUNG, SO_BO, TRUOT, motVongTB, namTheo, quetSo, suaLoi, taiKhoan } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b32.css';

const mau = (x) => (x > 1e-9 ? 'up' : x < -1e-9 ? 'down' : 'tc');
const p0 = (x) => signedPct(x, 0);
const p1 = (x) => signedPct(x, Math.abs(x * 100 - Math.round(x * 100)) < 0.05 ? 0 : 1);
const DOAN = { con25: 'khoảng 25%', con20: 'khoảng 20%', am5: 'khoảng −5%', am30: 'khoảng −30%' };
const TEN = { goc: 'Ý tưởng kiếm được', khop: 'Chọn bộ đẹp nhất', nhin: 'Mua ở đáy, bán ở đỉnh', phi: 'Thuế và phí', truot: 'Slippage', thanh: 'Quét sâu vào order book', toc: 'Lệnh tới trễ 2 giây' };
const DONG_LOI = {
  khop: { ma: `params = max(PARAM_SETS_${SO_BO}, key=return_this_year)`, y: `Chạy ${SO_BO} bộ tham số trên chính năm này rồi giữ lại bộ lãi nhất.`, sua: 'Dùng bộ tham số chốt từ trước', suaY: 'Tham số được chọn trước khi thấy kết quả.' },
  thanh: { ma: 'filled_qty = order_qty', y: 'Đặt 100 hợp đồng thì cả 100 đều khớp ở giá tốt nhất.', sua: 'Khớp dần theo order book', suaY: 'Giả định ở mỗi bước giá 0,1 điểm có 30 hợp đồng đang chờ.' },
  nhin: { ma: 'buy(bars[t].low)', y: 'Có tín hiệu ở phút nào thì mua đúng giá thấp nhất của phút đó, còn lúc thoát thì bán đúng giá cao nhất.', sua: 'Khớp ở phút kế tiếp', suaY: 'Dùng giá mở cửa của phút ngay sau tín hiệu.' },
  toc: { ma: 'fill_time = signal_time', y: 'Vừa có tín hiệu là lệnh khớp ngay, không trễ chút nào.', sua: 'Cho lệnh tới trễ 2 giây', suaY: 'Giả định lợi thế giảm dần theo thời gian, sau 5 giây chỉ còn 37%.' },
};
const Q = [{ v: 1, ten: '1 hợp đồng' }, { v: 100, ten: '100' }, { v: 500, ten: '500' }];
const lay = (p) => ({ phi: p.phi, truot: p.truot, nhin: p.nhin, khop: p.khop, thanh: p.thanh, toc: p.toc, q: p.q });

function DoThi({ dau, nay, tenDau, cao, tran, den }) {
  const cham = (a) => a.map((v, i) => [i, v]), cuoi = nay[nay.length - 1], buoc = tran > 200 ? 50 : 25;
  return (
    <LineChart den={den} height={cao} label={`Tài khoản bắt đầu từ 100, cuối năm còn ${num(cuoi, 1)}. Theo ${tenDau} thì còn ${num(dau[dau.length - 1], 1)}.`}
      series={[{ id: 'nay', name: 'sau khi tính', tone: mau(cuoi - 100), points: cham(nay) }, { id: 'dau', name: tenDau, tone: 'dash', points: cham(dau) }]} tipX={(v) => <em>Phiên {num(v)}</em>}
      x={{ min: 0, max: PHIEN, ticks: [0, 125, 250], fmt: (v) => num(v), label: 'Phiên' }}
      y={{ min: 0, max: tran, ticks: Array.from({ length: Math.floor(tran / (buoc * 2)) + 1 }, (_, i) => i * buoc * 2), fmt: (v) => num(v), tip: (v) => num(v, 1) }} refs={[100]} />
  );
}
function MotVong({ c, moc }) {
  const { khoan, con } = motVongTB(c);
  return (
    <figure class="solo">
      <figcaption>Lãi lỗ trung bình của một round trip, tính bằng <Term k="diem">điểm</Term>. Một điểm là 100.000 đồng.</figcaption>
      <Bars label="Các khoản lãi lỗ trong một round trip, tính bằng điểm" fmt={(v) => signed(v, 2)} tien={moc} max={2.5} rows={[...khoan.map((k) => ({ id: k.id, ten: TEN[k.id], v: k.v, tone: mau(k.v) })), { id: 'con', ten: 'Còn lại', note: `${signed(Math.round(con * DONG / 100) * 100)} đồng`, v: con, tone: mau(con) }]} />
    </figure>
  );
}

const MOI = { chang: 1, phi: false, truot: false, nhin: false, khop: false, thanh: false, toc: false, q: 1, mau: 'coc', dau: null, xong: false, chamPhi: false };
function SuaBaoCao({ guess, play, keep, unlock, unlocked, read }) {
  const p = { ...MOI, ...play }, c = lay(p), hop = p.mau === 'hop' && p.chang === 1, von = hop ? HOP_DONG : COC;
  const dauBang = useRef(null), chay = useTien(p.dau, 900); // chọn dòng để sửa xong thì hai hình chạy dần ra
  const goc = p.chang === 1 ? { ...MOI, q: 1 } : BAO_CAO_2;
  const nay = useMemo(() => taiKhoan(c, von), [JSON.stringify(c), von]), dau = useMemo(() => taiKhoan(goc, von), [p.chang, von]);
  const { con } = motVongTB(c), nam = Math.max(-1, namTheo(con, von)), namGoc = namTheo(motVongTB(goc).con, von);
  const dat = (patch) => {
    const n = { ...p, ...patch }, het = n.chang === 2 && n.dau && LOI.every((id) => JSON.stringify(suaLoi(lay(n), id)) === JSON.stringify(lay(n)));
    keep({ ...n, xong: n.xong || !!het, chamPhi: n.chamPhi || n.phi });
    if (het) unlock();
  };
  const len = () => setTimeout(() => { dauBang.current?.focus({ preventScroll: true }); dauBang.current?.scrollIntoView({ block: 'start' }); }, 0);
  const daSua = (id) => (id === 'thanh' || id === 'toc' ? p[id] : !p[id]);
  const con4 = LOI.filter((id) => !daSua(id)).length;

  return (
    <>
      <div class="lead" ref={dauBang} tabIndex={-1}>
        {p.chang === 1 ? <>
          <h2>Trừ chi phí vào equity curve</h2>
          <p>Đường đứt là báo cáo lãi {pct(LAI_NAM)}, chưa trừ gì cả. Bạn bật từng khoản chi phí để xem 28 triệu đồng của mình thật ra đi về đâu.</p>
        </> : <>
          <h2>Báo cáo thứ hai</h2>
          <p>Tối hôm đó trợ lý gửi bản mới: “Lần này em trừ đủ phí với slippage rồi, vẫn lãi {pct(namTheo(motVongTB(BAO_CAO_2).con))} một năm. Mình chạy luôn 100 hợp đồng, 2,8 tỷ đồng nhé?”</p>
          {!p.dau && <p>Code của bản này có bốn dòng đáng ngờ. Một giờ nữa là phải chuyển tiền nên bạn chỉ kịp sửa một dòng. Bạn hãy chọn dòng đang tạo ra nhiều lãi ảo nhất.</p>}
        </>}
      </div>
      <div class="board">
        <div class="board-head"><h3>{p.chang === 1 ? '1 hợp đồng VN30, mỗi phiên một round trip' : `${num(p.q)} hợp đồng, mỗi phiên một round trip`}</h3><span>Giá và lệnh mô phỏng, {PHIEN} phiên</span></div>
        <div class="stats b32-ba">
          <Stat label={p.chang === 1 ? 'Báo cáo ban đầu' : 'Báo cáo của trợ lý'} value={p.chang === 1 ? p1(namGoc) : p0(namGoc)} tone={mau(namGoc)} />
          <Stat label="Sau khi tính lại" value={p.chang === 1 ? p1(nam) : p.dau ? p0(nam) : 'chưa sửa dòng nào'} tone={p.chang === 1 || p.dau ? mau(nam) : ''} />
          <Stat label={p.chang === 2 && !p.dau ? 'Tiền cuối năm theo báo cáo' : 'Tiền cuối năm'} value={money(Math.max(0, 1 + nam) * von * (p.chang === 2 ? p.q : 1))} note={`vốn ban đầu ${money(von * (p.chang === 2 ? p.q : 1))}`} />
        </div>

        {p.chang === 2 && !p.dau ? (
          <div class="b32-ma" role="group" aria-label="Chọn một dòng để sửa">
            {LOI.map((id) => <button key={id} type="button" onClick={() => { dat({ ...suaLoi(c, id), dau: id }); len(); }}><code>{DONG_LOI[id].ma}</code><span>{DONG_LOI[id].y}</span></button>)}
          </div>
        ) : (
          <>
            <figure class="solo">
              <figcaption>Tài khoản bắt đầu từ 100 (vạch vàng). Đường đứt là {p.chang === 1 ? 'báo cáo ban đầu' : 'báo cáo của trợ lý'}.</figcaption>
              <DoThi den={chay === 1 ? undefined : chay * PHIEN} dau={dau} nay={nay} tenDau="báo cáo" cao={p.chang === 1 ? 210 : 220} tran={p.chang === 1 ? 150 : Math.max(250, Math.ceil(Math.max(...nay) / 50) * 50)} />
            </figure>
            {p.chang === 1 && (
              <>
                <div class="switches">
                  <Switch label="Trừ thuế và phí" note={`${num(PHI * DONG)} đồng mỗi round trip`} checked={p.phi} onChange={(v) => dat({ phi: v })} />
                  <Switch label="Trừ slippage" note={p.chamPhi ? `${num(TRUOT * DONG)} đồng mỗi round trip` : 'Bật phí trước để so với dự đoán của bạn'} checked={p.truot} disabled={!p.chamPhi} onChange={(v) => dat({ truot: v })} />
                </div>
                {p.chamPhi && (
                  <div class="verdict">
                    {!p.truot
                      ? <p><b>{guess === 'am5' ? 'Bạn đoán đúng, còn −5%.' : `Bạn đoán ${DOAN[guess]}, còn kết quả là −5%.`}</b> Mỗi phiên mất {num(PHI * DONG)} đồng thì {PHIEN} phiên là {money(PHI * DONG * PHIEN)}, bằng {pct(namTheo(PHI))} của 28 triệu, mà cả năm ý tưởng này chỉ kiếm được {money(LAI_VONG * DONG * PHIEN)}. Giờ bạn bật tiếp slippage.</p>
                      : <p><b>Slippage còn tốn gấp đôi phí.</b> <Term k="lenhthitruong">Market order</Term> thường khớp ở giá xấu hơn giá bạn nhìn thấy. Sách ước tính mỗi round trip mất {num(TRUOT, 1)} điểm (<span class="b32-tr">tr. 112</span>), cộng cả năm là {money(TRUOT * DONG * PHIEN)}. Còn khi chỉ trừ phí, kết quả là −5%, {guess === 'am5' ? 'đúng như bạn đoán' : `trong khi bạn đoán ${DOAN[guess]}`}.</p>}
                  </div>
                )}
                <MotVong c={c} moc={chay} />
                {p.truot && (
                  <>
                    <div class="controls"><Segments label="Tính phần trăm trên số tiền nào?" value={p.mau} onChange={(v) => dat({ mau: v })} options={[{ v: 'coc', ten: 'Margin 28 triệu' }, { v: 'hop', ten: 'Hợp đồng 140 triệu' }]} /></div>
                    <p>{num(TRUOT, 1)} điểm thì lúc nào cũng là {num(TRUOT * DONG)} đồng. Số tiền này bằng <b>{pct((TRUOT * DONG) / COC, 2)}</b> tiền margin, nhưng chỉ bằng <b>{pct((TRUOT * DONG) / HOP_DONG, 2)}</b> giá trị hợp đồng. Sách ghi 0,25% “giá trị giao dịch”, trong khi con số đó chỉ đúng nếu tính trên margin (<a href="#/dinh-chinh">Đính chính</a>). Cứ tính bằng điểm hoặc bằng đồng thì bạn khỏi bị lẫn.</p>
                    <div class="actions"><button type="button" class="btn led solid" onClick={() => { dat({ ...BAO_CAO_2, chang: 2, dau: null, mau: 'coc' }); len(); }}>Mở báo cáo thứ hai của trợ lý</button></div>
                  </>
                )}
              </>
            )}
            {p.chang === 2 && (
              <>
                <div class="verdict">
                  {!p.xong
                    ? <p><b>Bạn sửa dòng “{DONG_LOI[p.dau].ma}” trước.</b> Riêng dòng này đã tạo ra {pct(LAI_AO[p.dau])} lãi ảo một năm. {p.dau === 'nhin' ? 'Đây đúng là lỗi nặng nhất: chỉ sửa một dòng này là báo cáo chuyển từ lãi sang lỗ.' : p.nhin ? 'Vẫn còn một lỗi nặng hơn nhiều.' : `Lỗi nặng nhất là dòng mua ở đáy nến, với ${pct(LAI_AO.nhin)}.`} {con4 > 0 && `Còn ${con4} dòng chưa sửa, bạn bật nốt ở bên dưới.`}</p>
                    : <p><b>Mua ở đáy, bán ở đỉnh tạo ra {pct(LAI_AO.nhin)} lãi ảo</b>, dù mỗi round trip chỉ ăn gian chưa tới 1,8 điểm. Chọn bộ tham số đẹp nhất tạo ra {pct(LAI_AO.khop)}, bỏ qua order book là {pct(LAI_AO.thanh)}, còn coi như lệnh tới ngay lập tức là {pct(LAI_AO.toc)}. Khi đã sửa đủ bốn dòng mà vẫn chạy 100 hợp đồng, cuối năm bạn mất {pct(-namTheo(motVongTB(LOI.reduce(suaLoi, BAO_CAO_2)).con))} vốn. Lúc nãy bạn {p.dau === 'nhin' ? 'đã chọn đúng lỗi nặng nhất để sửa trước' : <>chọn sửa trước lỗi tạo ra {pct(LAI_AO[p.dau])}</>}.</p>}
                  {unlocked && p.xong && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
                </div>
                <div class="switches">
                  {LOI.map((id) => <Switch key={id} label={DONG_LOI[id].sua} note={DONG_LOI[id].suaY} checked={daSua(id)} onChange={(v) => dat({ [id]: id === 'thanh' || id === 'toc' ? v : !v })} />)}
                  <Switch label="Trừ thuế và phí" note={`${num(PHI, 2)} điểm mỗi round trip`} checked={p.phi} onChange={(v) => dat({ phi: v })} />
                  <Switch label="Trừ slippage" note={`${num(TRUOT, 1)} điểm mỗi round trip`} checked={p.truot} onChange={(v) => dat({ truot: v })} />
                </div>
                {p.xong && <div class="controls"><Segments label="Chạy bao nhiêu hợp đồng một lúc?" value={p.q} onChange={(v) => dat({ q: v })} options={Q} /></div>}
                {p.xong && <p class="hint">{p.q === 1 ? 'Với 1 hợp đồng thì có quên order book, kết quả cũng không sai đi.' : `Mua ${p.q} hợp đồng cùng lúc thì phải khớp qua ${Math.ceil(p.q / 30)} mức giá, nên mỗi round trip mất thêm ${num(2 * quetSo(p.q), 2)} điểm.`}</p>}
                <MotVong c={c} moc={chay} />
              </>
            )}
          </>
        )}
      </div>
      {!unlocked && <p class="fine">{p.chang === 1 ? 'Phần giải thích sẽ mở sau khi bạn sửa xong báo cáo thứ hai của trợ lý.' : 'Khi bạn sửa đủ bốn dòng thì phần giải thích sẽ mở.'}</p>}
      <p class="fine">Mô phỏng này được chỉnh để lãi trước chi phí đúng bằng 25%, giống ví dụ trong sách. Lãi lỗ chỉ được cộng dồn, không tính lãi kép. Ngoài đời, bạn sẽ bị <Term k="callmargin">margin call</Term> ngay khi vốn tụt xuống dưới mức margin yêu cầu, chứ không chạy được tới hết năm.</p>
      {p.xong && <p class="fine">{`Ở đây giả định mỗi phút giá dao động khoảng ${num(RUNG, 1)} điểm. Giá dao động càng mạnh thì lãi ảo càng lớn. Khi chạy lại với 200 năm dữ liệu ngẫu nhiên khác, lỗi mua ở đáy, bán ở đỉnh tạo ra từ ${pct(NHIEU_NAM.nhin[0])} tới ${pct(NHIEU_NAM.nhin[1])}, còn lỗi chọn bộ đẹp nhất tạo ra từ ${pct(NHIEU_NAM.khop[0])} tới ${pct(NHIEU_NAM.khop[1])}. Năm nào lỗi thứ nhất cũng nặng hơn.`}</p>}
    </>
  );
}

const MO_DAU = {
  con25: 'Nhìn từng ngày thì phí rất nhỏ, nhưng cộng cả năm thì nó ăn hết lãi.',
  con20: 'Bạn có trừ hao tiền phí, nhưng cả năm phí lấy đi nhiều hơn 5 điểm phần trăm.',
  am5: 'Bạn đoán đúng, kết quả khoảng −5%.',
  am30: 'Phí đúng là lấy đi 30%, nhưng còn 25% lãi bù lại nên cả năm chỉ lỗ khoảng 5%.',
};

export default function Bai32() {
  return (
    <LessonShell id={32}
      intro={
        <div class="prose">
          <p>Bạn có 28 triệu đồng, vừa đủ tiền <Term k="kyquy">margin</Term> cho một <Term k="hopdongtuonglai">hợp đồng tương lai</Term> <Term k="vn30">VN30</Term> ở mức {num(DIEM)} điểm. Thuật toán của bạn mỗi phiên làm đúng một <Term k="vonggiaodich">round trip</Term>, tức là mua một lần rồi bán một lần. Báo cáo <Term k="kiemthu">backtest</Term> ghi lãi 25% sau 250 phiên, nhưng chưa trừ chi phí.</p>
          <p>Công ty chứng khoán báo thuế và phí cho một round trip là 33.600 đồng, bằng 0,12% tiền margin. Trợ lý của bạn cười: “Chưa đủ tiền một bát phở, trừ vào làm gì cho mất công.”</p>
        </div>
      }
      slip={{
        title: 'Trừ đúng khoản phí đó rồi thì kết quả cả năm là bao nhiêu?',
        options: [
          { id: 'con25', text: 'Khoảng 25%, phí nhỏ quá nên không đáng kể' },
          { id: 'con20', text: 'Khoảng 20%' },
          { id: 'am5', text: 'Khoảng −5%' },
          { id: 'am30', text: 'Khoảng −30%' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <SuaBaoCao {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Phép tính là 0,12% × 250 phiên = 30% tiền margin, nhiều hơn 25% lãi gộp (<Page n="111" />). Đây là cộng đơn giản, còn nếu giảm khối lượng dần theo vốn thì phí lấy khoảng 26%.</p>
          <p>Mỗi round trip, ý tưởng kiếm được 0,28 điểm, nhưng phí lấy 0,34 và <Term k="truotgia">slippage</Term> lấy 0,7 (<Page n="112" />). Lần nào cũng lỗ thì giao dịch càng nhiều càng lỗ nhanh.</p>
          <p>Sách nêu năm lỗi (<Page n="110–113" />): <Term k="quakhop">overfitting</Term>, quên phí, quên slippage, coi như mua bao nhiêu cũng khớp, coi như máy mình nhanh nhất. Sách gộp <Term k="nhintruoc">look-ahead bias</Term> vào overfitting, còn bài này tách riêng (<a href="#/dinh-chinh">Đính chính</a>) vì cách chữa khác nhau: lỗi này phải sửa code, còn overfitting thì bớt số lần thử.</p>
          <p>Lỗi <Term k="thanhkhoan">thanh khoản</Term> tùy khối lượng: 1 hợp đồng thì không thấy gì, 500 hợp đồng thì mỗi round trip mất thêm 1,57 điểm. Lỗi tốc độ tùy ý tưởng: ở đây trễ 2 giây chỉ mất 8%, còn thuật toán săn cơ hội chỉ tồn tại một giây thì chẳng khớp được lệnh nào (<Page n="113" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="phi"><p>Con số này sẽ bị trừ vào mọi round trip của thuật toán bạn chọn, bắt đầu từ bước 4. Tới bước 8, bạn sẽ so nó với chi phí của lệnh thật. Desk tạm tính thuế và phí là 0,25 điểm, thấp hơn mức {num(PHI, 2)} điểm của bài này và mức 0,43 điểm theo biểu phí hiện nay, nên kết quả của desk đẹp hơn thực tế một chút.</p></GhiBan>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
          <p class="fine">Mức 0,12% của sách cũng chỉ đúng khi tính trên tiền margin (<a href="#/dinh-chinh">Đính chính</a>). Nếu bạn bỏ đủ 140 triệu cho một hợp đồng thì cả năm vẫn trả đúng 8,4 triệu tiền phí đó, nhưng chỉ bằng {pct(namTheo(PHI, HOP_DONG))} số vốn. Vì vậy, gặp biểu phí ghi theo phần trăm thì bạn nên hỏi ngay: phần trăm của số tiền nào?</p>
        </>
      }
    />
  );
}
