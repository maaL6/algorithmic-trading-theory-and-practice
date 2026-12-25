import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { money, num, pct, signedPct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CHET, CHO_PHEP, HO_SO, HOI, luot, NEN_KY, PHI_HD, rong, SO_LUOT, TEN_TRE, TRA_LOI, TRE, VON, xacSuatLo } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b20.css';

const le = (x) => { const d = Math.abs(x * 100); return d >= 1 ? 1 : Math.abs(d * 100 - Math.round(d * 100)) < 1e-6 ? 2 : 3; };
const phanTram = (x) => signedPct(x, le(x));
const chenh = (h) => pct(h.ho, le(h.ho) === 1 ? 0 : 2);
const lo = (q) => pct(q, q < 0.1 ? 1 : 0);
const VN_GIAM = 0.03, MUA_THAP = 1240, RO = 1250;
const loMotLeg = VON * ((RO * (1 - VN_GIAM)) / MUA_THAP - 1 - PHI_HD);

const SAU_LAM = {
  btc: `Trên giấy bạn đang có ${money(VON * (1 + rong(HO_SO[0])))}. Nhưng đó là tiền won nằm trong tài khoản ở Hàn Quốc và chưa có cách nào mang về. Desk của bạn thì hết sạch tiền, nên không làm được lượt thứ hai.`,
  'hai-san': `Mỗi lượt lãi ${money(VON * rong(HO_SO[1]))}. Nghe thì ít, nhưng cuối ngày tiền đã quay về và mai bạn lại làm tiếp được.`,
  cao: `Trả phí xong thì lỗ ${money(-VON * rong(HO_SO[2]))}. Càng làm nhiều lượt thì càng lỗ nhiều.`,
  thap: `Bạn chỉ làm được phần mua hợp đồng. Như vậy là bạn đang đặt cược giá lên: nếu tới ngày đáo hạn VN30 giảm ${pct(VN_GIAM)} thì bạn lỗ khoảng ${money(-loMotLeg)}.`,
};
const SAU_BO = {
  btc: 'Mức chênh 50% là có thật, chỉ là không có cách nào mang tiền về. Bạn vẫn giữ được 1 tỷ đồng ở nhà.',
  'hai-san': `Tiếc quá, đây là cơ hội duy nhất làm được trọn vẹn. Mỗi lượt bạn bỏ lỡ ${money(VON * rong(HO_SO[1]))}.`,
  cao: `Bạn quyết định đúng. Mức chênh 0,32% không đủ trả 0,375% phí, nên bạn tránh được khoản lỗ ${money(-VON * rong(HO_SO[2]))}.`,
  thap: 'Bạn quyết định đúng. Muốn ăn được mức chênh này thì phải bán rổ cổ phiếu, mà bạn không có rổ đó.',
};
const VUONG = { btc: 'Không mang được tiền về', 'hai-san': 'Không vướng gì', cao: 'Phí lớn hơn mức chênh', thap: 'Không bán được bên giá cao' };

function Desk({ guess, play, keep, unlock, unlocked, read }) {
  const { hoi = {}, ky = {}, tre = [], luat } = play ?? {};
  const xong = HO_SO.filter((h) => ky[h.id] !== undefined).length, het = xong === HO_SO.length;
  return (
    <>
      <div class="lead">
        <h2>Bốn cơ hội, mỗi cơ hội được hỏi hai câu</h2>
        <p>Lúc đầu bạn chỉ biết mức chênh. Muốn biết thêm thì phải hỏi, nhưng bạn chỉ kịp hỏi hai câu trước khi cơ hội trôi qua. Mỗi lần quyết định làm, bạn bỏ vào 1 tỷ đồng.</p>
      </div>
      {HO_SO.slice(0, xong + 1).map((h, i) => <CoHoi key={h.id} h={h} i={i} hoi={hoi} ky={ky} keep={keep} />)}
      {het && <TongKet ky={ky} guess={guess} />}
      {het && <HaiLeg tre={tre} luat={luat} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
      <p class="fine">{!het ? <>Giá ở đây là mô phỏng, riêng mức chênh 50% của bitcoin lấy từ sách (<Page n="61" />){ky.btc !== undefined && ', còn chuyện khó chuyển tiền ra khỏi Hàn Quốc là thông tin ngoài sách'}. Khi bạn quyết định xong cả bốn cơ hội, web sẽ nói rõ các con số còn lại từ đâu ra.</> : <>Mức 50% của bitcoin và phí cổ phiếu 0,35% lấy từ sách (<Page n="32, 61" />, số liệu 2022–2023). Chuyện khó chuyển tiền ra khỏi Hàn Quốc là thông tin ngoài sách. Các mức giá, phí và thời gian còn lại là giả định để bạn học. Web chọn seed của {SO_LUOT} lượt mô phỏng sao cho kết quả sát với xác suất tính bằng công thức.</>}</p>
    </>
  );
}

function CoHoi({ h, i, hoi, ky, keep }) {
  const da = hoi[h.id] ?? [], quyet = ky[h.id], roi = quyet !== undefined, con = 2 - da.length;
  return (
    <section class={`board ${i ? 'b20-viec' : ''}`} aria-label={h.ten}>
      <div class="board-head"><h3>Cơ hội {i + 1}: {h.ten}</h3><span>{roi ? (quyet ? 'Bạn đã làm' : 'Bạn đã bỏ qua') : con ? `Còn hỏi được ${con} câu` : 'Hết lượt hỏi'}</span></div>
      <p class="b20-ho"><b class="tc">{chenh(h)}</b><span>{h.y}</span></p>
      <div class="b20-hoi">
        {HOI.filter((q) => !roi || q.id === (CHET[h.id] ?? 'phi')).map((q) => (da.includes(q.id) || roi
          ? <div key={q.id}><small>{q.ten}{!da.includes(q.id) && ' (bạn chưa hỏi câu này)'}</small>{TRA_LOI[h.id][q.id]}</div>
          : <button key={q.id} type="button" disabled={con === 0} onClick={() => keep({ hoi: { ...hoi, [h.id]: [...da, q.id] } })}>{q.ten}</button>))}
      </div>
      {!roi && <div class="actions">
        <button type="button" class="btn led solid" onClick={() => keep({ ky: { ...ky, [h.id]: true } })}>Làm, bỏ vào 1 tỷ</button>
        <button type="button" class="btn led" onClick={() => keep({ ky: { ...ky, [h.id]: false } })}>Bỏ qua cơ hội này</button>
        {con === 0 && <span class="hint">Bạn đã hỏi đủ hai câu, giờ phải quyết định.</span>}
      </div>}
      {roi && <p class="verdict"><b>{quyet ? 'Bạn chọn làm.' : 'Bạn chọn bỏ qua.'}</b> {quyet ? SAU_LAM[h.id] : SAU_BO[h.id]}</p>}
    </section>
  );
}

const DOAN = { btc: 'bitcoin ở Hàn Quốc, chênh 50%', 'hai-san': 'cổ phiếu niêm yết hai nơi, chênh 0,5%', cao: 'hợp đồng VN30 đắt hơn rổ, chênh 0,32%', thap: 'hợp đồng VN30 rẻ hơn rổ, chênh 0,8%' };
function TongKet({ ky, guess }) {
  const dung = HO_SO.filter((h) => ky[h.id] === NEN_KY(h.id)).length;
  return (
    <div class="board b20-viec">
      <div class="board-head"><h3>Nhìn lại bốn cơ hội</h3><span>Quyết định đúng {dung} trên {HO_SO.length}</span></div>
      <NhatKy label="Tổng kết bốn cơ hội" cot={['Cơ hội', 'Chênh', 'Sau phí', 'Vướng ở đâu', 'Bạn']}
        dong={HO_SO.map((h) => ({ id: h.id, o: [h.ten, chenh(h), phanTram(rong(h)), VUONG[h.id], ky[h.id] ? 'làm' : 'bỏ qua'] }))} />
      <p class="verdict">Lúc đầu bạn chọn <b>{DOAN[guess]}</b>. {guess === 'hai-san' ? 'Mức chênh này chỉ hơn được một cơ hội khác, nhưng lại là mức duy nhất bạn thật sự lấy được.' : `Cơ hội đó vướng ở chỗ ${VUONG[guess].toLowerCase()}. Cơ hội làm được là cổ phiếu niêm yết hai nơi, dù chỉ chênh 0,5%.`} Khi mức chênh nhỏ, bạn nên hỏi về phí trước. Khi mức chênh lớn mà vẫn còn đó, bạn nên hỏi vì sao chưa ai lấy.</p>
    </div>
  );
}

function HaiLeg({ tre, luat, keep, unlock, unlocked, read }) {
  const [i, setI] = useState(TRE.indexOf(luat ?? tre[tre.length - 1] ?? 3600));
  const t = TRE[i], da = tre.includes(t), x = useMemo(() => luot(t), [t]), p = xacSuatLo(t);
  const o = useMemo(() => x.a.map((v) => (v < 0 ? 'down' : 'up')), [x]), hien = useTien(tre.length, 900) * SO_LUOT; // vừa bấm chạy thì các ô hiện dần
  const chot = () => { keep({ luat: t }); unlock(); };
  const tien = (v) => money(Math.round((v * VON) / 1e5) * 1e5);
  return (
    <div class="board b20-viec">
      <div class="board-head"><h3>Cơ hội 2, vào hôm đường truyền chậm</h3><span>Giá mô phỏng</span></div>
      <p class="lead-in">Trừ phí xong, cơ hội này lãi 0,2% mỗi lượt. Nhưng hôm nay <Term k="chanlenh">leg</Term> short chỉ gửi đi được sau leg long một lúc, và trong lúc đó giá vẫn chạy. Bạn phải đặt luật cho hệ thống: chậm quá bao lâu thì hủy. Sếp chấp nhận tối đa {num(CHO_PHEP * 100)} lượt lỗ trên 100 lượt. Hãy tìm mức chậm lâu nhất mà vẫn đạt yêu cầu này.</p>
      <div class="controls"><Slider label="Leg short đi sau leg long" min={0} max={TRE.length - 1} value={i} disabled={luat !== undefined} fmt={(v) => TEN_TRE[TRE[v]]} onInput={setI} /></div>
      {luat === undefined && <div class="actions">
        <button type="button" class={`btn led ${da ? '' : 'solid'}`} disabled={da} onClick={() => keep({ tre: [...tre, t] })}>{da ? 'Đã chạy mức chậm này' : `Chạy ${SO_LUOT} lượt, chậm ${TEN_TRE[t]}`}</button>
        <button type="button" class={`btn led ${da && p <= CHO_PHEP ? 'solid' : ''}`} disabled={!da || p > CHO_PHEP} onClick={chot}>Đặt luật: chậm quá {TEN_TRE[t]} thì hủy</button>
        <span class="hint">{!da ? 'Bạn cần chạy thử mức này trước khi đặt luật.' : p > CHO_PHEP ? 'Mức này lỗ nhiều hơn mức sếp cho phép, nên chưa đặt luật ở đây được.' : 'Mức này đạt. Bạn thử xem có cho chậm thêm được không.'}</span>
      </div>}
      {da && <>
        <div class="stats">
          <Stat label="Xác suất lỗ mỗi lượt" value={lo(p)} tone={p > CHO_PHEP ? 'down' : ''} note={`mô phỏng: ${num(x.lo)}/${SO_LUOT} lượt`} />
          <Stat label="Trung bình mỗi lượt" value={signedPct(x.tb, 2)} tone="up" note="về lâu dài vẫn là 0,2%, chậm hay nhanh cũng vậy" />
          <Stat label="Lượt tệ nhất" value={signedPct(x.te, 2)} tone={x.te < 0 ? 'down' : 'up'} note={tien(x.te)} />
          <Stat label="Lượt tốt nhất" value={signedPct(x.tot, 2)} tone="up" note={tien(x.tot)} />
        </div>
        <figure class="wall">
          <figcaption>Mỗi ô là một lượt, xếp từ lượt lỗ nặng nhất tới lượt lãi nhiều nhất. Ô đỏ là lỗ, ô xanh là lãi.</figcaption>
          <div class="wall-grid" role="img" aria-label={`${x.lo} lượt lỗ, ${SO_LUOT - x.lo} lượt lãi`}>{o.map((c, k) => <i key={k} class={k < hien ? c : ''} />)}</div>
        </figure>
      </>}
      {tre.length > 0 && <NhatKy label="Các mức chậm đã chạy" cot={['Chậm', 'Xác suất lỗ', 'Trung bình', 'Lượt tệ nhất']}
        dong={TRE.filter((v) => tre.includes(v)).map((v) => { const l = luot(v), q = xacSuatLo(v); return { id: v, o: [TEN_TRE[v], `${lo(q)}, ${q > CHO_PHEP ? 'quá mức' : 'đạt'}`, signedPct(l.tb, 2), signedPct(l.te, 2)] }; })} />}
      {unlocked && luat !== undefined && <div class="verdict">
        <p><b>Luật của bạn: chậm quá {TEN_TRE[luat]} thì hủy.</b> {luat === 300 ? `Đây là mức chậm lâu nhất còn đạt. Chậm 10 phút thì đã có ${lo(xacSuatLo(600))} số lượt bị lỗ.` : `Luật này an toàn nhưng hơi chặt, vì chậm tới 5 phút thì cũng chỉ lỗ ${lo(xacSuatLo(300))} số lượt.`} Còn nếu chậm cả một ngày thì {lo(xacSuatLo(86400))} số lượt bị lỗ, gần như tung đồng xu, dù trên màn hình mức chênh vẫn là 0,5%.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
      </div>}
    </div>
  );
}

export default function Bai20() {
  return (
    <LessonShell id={20}
      intro={
        <div class="prose">
          <p>Desk của bạn có 1 tỷ đồng và bốn cơ hội <Term k="chenhlechgia">arbitrage</Term>. Cơ hội nào cũng dựa trên một ý: cùng một thứ đang có hai giá, nên mua ở bên rẻ rồi bán ở bên đắt.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Cơ hội</th><th scope="col">Chênh trước phí</th></tr></thead>
              <tbody>{HO_SO.map((h) => <tr key={h.id}><th scope="row">{h.ten}</th><td class="tc">{chenh(h)}</td></tr>)}</tbody>
            </table>
          </div>
          <p>“Rổ” là 30 cổ phiếu của <Term k="vn30">chỉ số VN30</Term>, mua đủ theo đúng tỷ trọng. Cơ hội bitcoin là chuyện có thật vào năm 2017.</p>
          <p>Hợp đồng VN30 có <Term k="daohan">ngày đáo hạn</Term>. Hôm đó lãi lỗ được tính lần cuối theo chỉ số VN30, nên giá hợp đồng và giá rổ phải bằng nhau.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Nếu chỉ được làm một, bạn chọn cơ hội nào?',
        options: [
          { id: 'btc', text: 'Bitcoin, bên Hàn Quốc đắt hơn bên Mỹ 50%' },
          { id: 'thap', text: 'Hợp đồng VN30 rẻ hơn rổ cổ phiếu 0,8%, tới ngày đáo hạn chắc chắn bằng nhau' },
          { id: 'hai-san', text: 'Một cổ phiếu niêm yết hai nơi, giá chênh nhau 0,5%' },
          { id: 'cao', text: 'Hợp đồng VN30 đắt hơn rổ cổ phiếu 0,32%, tới ngày đáo hạn chắc chắn bằng nhau' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <Desk {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>Bạn đã chọn {DOAN[g]}. {g === 'hai-san' ? 'Đó là cơ hội duy nhất làm được trọn vẹn.' : `Cơ hội này vướng ở chỗ ${VUONG[g].toLowerCase()}.`}</p>
          <p>Arbitrage cần hai điều kiện. Một là giá lệch thật: cùng một tài sản mà có hai giá, hoặc hai tài sản sẽ mang về dòng tiền như nhau nhưng giá lại khác nhau. Hai là mua và bán cùng lúc, vì hai leg đặt cách nhau càng lâu thì rủi ro càng lớn (<Page n="60–61" />). Mức chênh cũng phải lớn hơn chi phí (<Page n="62" />).</p>
          <p>Năm 2017, bitcoin ở Hàn Quốc có lúc đắt hơn thế giới 50%. Nhiều người biết nhưng không tận dụng được. Sách viết rằng ai mua bán được thì hoàn toàn không có rủi ro (<Page n="61" />). Câu đó không đúng (<a href="#/dinh-chinh">đính chính</a>).</p>
          <p>Thị trường mà tin nào cũng vào giá ngay thì không còn cơ hội như vậy (<Page n="60" />). Trên thị trường chứng khoán Việt Nam, arbitrage gần như không có. Ở nơi khác, nó thường thuộc về các ngân hàng quốc tế (<Page n="61" />). Hệ thống tự động lại quét rất nhanh, nên có cơ hội chỉ tồn tại vài giây (<Page n="62" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Từ bài này, bạn giữ lại hai câu hỏi để thử mọi ý tưởng sau này của desk: lãi có lớn hơn phí không, và nếu dễ như vậy thì vì sao chưa ai làm.</p>
          <HienNay k="ban-khong" />
          <HienNay k="san-forex" />
        </>
      }
    />
  );
}
