import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { normal, rng } from '../../core/rng.js';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { buoiSang, cong, congKH, DUNG, HAT, ID_KH, ID_MA, KY_HAN, lenh, loi, MA, NGUONG, PHAN, rong, SO_BUOI, thieu, TONG_KH, traiDau } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b57.css';

const SAY = { dua: 'đưa 320 tỷ cho thuật toán', nua: 'đưa 320 tỷ, nhưng chỉ vào một nửa khối lượng', tach: 'không đưa, vì cần số của riêng VN30', thoi: 'không đưa, vì khối ngoại không liên quan' };
const LENH = { mua: 'đặt lệnh mua', ban: 'đặt lệnh bán', ngoai: 'đứng ngoài' };
const NHOM = { trong: 'VN30', ngoai: 'ngoài VN30', roi: 'vừa rời VN30' };
const ty = (x) => `${signed(x)} tỷ`;
const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : 'tc');
const doiDong = (ds, id) => (ds.includes(id) ? ds.filter((x) => x !== id) : [...ds, id]);
const giong = (a, b) => !!b && a.length === b.length && a.every((x) => b.includes(x));

const VI = {
  h: () => <>Trong số này có <b>390 tỷ của riêng mã H</b>, mà H lại nằm ngoài rổ VN30. Hợp đồng VN30 đi theo 30 mã trong rổ, nên H tăng hay giảm cũng không kéo giá hợp đồng theo.</>,
  g: (ds) => <>Mã G đã <b>rời rổ VN30 ở kỳ đổi danh sách vừa rồi</b>. Bạn còn cộng theo danh sách cũ nên thừa 130 tỷ{lenh(cong(ds)) === 'ngoai' && ', và con số rơi đúng vào khoảng đứng ngoài'}.</>,
  k: (ds) => <>Mã K nằm ngoài rổ VN30.{!thieu(ds).length && ' Số của K nhỏ nên lần này lệnh không đổi, nhưng nếu cứ để vậy thì hôm khác có thể ra lệnh sai.'}</>,
  thieu: () => <>Hợp đồng VN30 đi theo cả rổ, nên mã nào trong rổ cũng phải cộng, kể cả những mã họ đang bán.</>,
};
const conThieu = (ds) => (thieu(ds).length ? ` Bạn còn thiếu mã ${thieu(ds).join(', ')}.` : '');

function LapCong({ guess, play, keep, unlock, read }) {
  const p = { o: 1, chon: ID_MA, nop: null, chonK: ['m1'], nopK: null, phan: 0.4, ...play };
  const kq = useRef(null), dau = useRef(null);
  const xem = (ref) => setTimeout(() => ref.current?.focus({ preventScroll: ref === kq }), 0);
  const tong = cong(p.chon), sai = p.nop && loi(p.nop), xong1 = sai === 'dung';
  const tongK = congKH(p.chonK), xong2 = !!p.nopK && congKH(p.nopK) === TONG_KH;
  const nop1 = () => { keep({ nop: p.chon }); xem(kq); };
  const nop2 = () => { keep({ nopK: p.chonK }); if (congKH(p.chonK) === TONG_KH) unlock(); xem(kq); };
  const lech = useMemo(() => buoiSang(rng(HAT), normal, p.phan), [p.phan]);

  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Tự tính hai ô còn trống</h2>
        <p>Cổng dữ liệu của desk được làm theo Intel Center của Algotrade. Hai ô đầu là dữ liệu thô, lấy về là dùng được ngay. Hai ô sau thì phải tính, và người tính sẽ quyết định cộng những dòng nào. Hôm nay người đó là bạn.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Cổng dữ liệu của desk, 11:00</h3><span>Mô phỏng</span></div>
        <div class="stats">
          <Stat label="Hợp đồng VN30" value={num(1250.4, 1)} note="dữ liệu thô" />
          <Stat label="US 500 đêm qua" value={signedPct(0.004, 1)} tone="up" note="dữ liệu thô" />
          <Stat label="Khối ngoại trên VN30" value={xong1 ? ty(cong(DUNG)) : 'chưa tính'} tone={xong1 ? 'down' : ''} note={xong1 ? 'bạn vừa tính' : 'ô thứ nhất'} />
          <Stat label="Hợp đồng họ đang giữ" value={xong2 ? num(TONG_KH) : 'chưa tính'} note={xong2 ? 'số liệu ngày 9/9/2022' : 'ô thứ hai'} />
        </div>

        {p.o === 1 && (
          <>
            <p class="b57-chu"><b>Ô thứ nhất: khối ngoại trên VN30.</b> Cho gọn, coi như sáng nay khối ngoại chỉ mua bán chín mã. Bản tin đã cộng cả chín dòng. Bạn bấm vào từng dòng để bỏ ra hoặc cộng lại, rồi đưa kết quả cho thuật toán.</p>
            <NhatKy label="Khối ngoại mua bán từng mã tới 11:00, tính bằng tỷ đồng" cot={['Mã', 'Nhóm', 'Mua', 'Bán', 'Ròng']} picked={p.chon} onPick={(id) => keep({ chon: doiDong(p.chon, id) })}
              dong={MA.map((m) => ({ id: m.id, o: [m.ten, NHOM[m.ro], num(m.mua), num(m.ban), <span class={mau(rong(m.id))}>{signed(rong(m.id))}</span>] }))} />
            <p class="hint">Đơn vị là tỷ đồng. Luật của thuật toán: trên +{NGUONG} tỷ thì mua, dưới −{NGUONG} tỷ thì bán, còn ở giữa thì đứng ngoài.</p>
            <div class="controls">
              <p class="b57-dem">Đang cộng {p.chon.length} dòng: <b class={mau(tong)}>{ty(tong)}</b></p>
              <button type="button" class="btn led solid" disabled={!p.chon.length || giong(p.chon, p.nop)} onClick={nop1}>{giong(p.chon, p.nop) ? 'Thuật toán đã nhận số này' : 'Đưa số này cho thuật toán'}</button>
            </div>
            {p.nop && (
              <div class="b57-kq" ref={kq} tabIndex={-1}>
                <p><b>Thuật toán nhận {ty(cong(p.nop))} và {LENH[lenh(cong(p.nop))]}.</b> {!xong1 && <>{VI[sai](p.nop)}{conThieu(p.nop)} Bạn sửa lại rồi đưa con số khác.</>}</p>
                {xong1 && (
                  <>
                    <p>Đây đúng là những mã mà hợp đồng VN30 đi theo. {guess === 'dua' || guess === 'nua'
                      ? `Lúc đầu bạn chọn đưa 320 tỷ, tức là để thuật toán mua${guess === 'nua' ? ' một nửa khối lượng' : ''}. Nhưng tính riêng trong rổ VN30 thì khối ngoại đang bán ròng 180 tỷ.`
                      : guess === 'tach' ? 'Bạn đã đòi số của riêng VN30, và số đó ngược dấu với bản tin: cả sàn là +320 tỷ, còn trong rổ là −180 tỷ.' : 'Bạn không dùng con số của bản tin là đúng. Nhưng vẫn có một con số liên quan tới hợp đồng: trong rổ VN30, khối ngoại đang bán ròng 180 tỷ.'}</p>
                    <p>Chiều nay giá đi đâu thì chưa ai biết, nhưng ít ra thuật toán đang nhận đúng con số mà luật của nó cần.</p>
                    <div class="actions"><button type="button" class="btn led solid" onClick={() => { keep({ o: 2 }); xem(dau); }}>Tính ô thứ hai</button></div>
                  </>
                )}
              </div>
            )}
          </>
        )}

        {p.o === 2 && (
          <>
            <p class="b57-chu"><b>Ô thứ hai: khối ngoại đang <Term k="vithemua">long</Term> bao nhiêu hợp đồng VN30?</b> Đây là số liệu sách ghi cho ngày 9/9/2022 (<Page n="228" />), riêng tháng đáo hạn là do web điền thêm. Từ trước tới nay, thuật toán của bạn chỉ đọc VN30F1M, tức là hợp đồng đáo hạn sớm nhất và được giao dịch nhiều nhất.</p>
            <NhatKy label="Số hợp đồng khối ngoại đang giữ theo từng kỳ hạn" cot={['Hợp đồng', 'Đáo hạn', 'Đang giữ']} picked={p.chonK} onPick={(id) => keep({ chonK: doiDong(p.chonK, id) })}
              dong={KY_HAN.map((k) => ({ id: k.id, o: [k.ten, `tháng ${k.han}`, num(k.giu)] }))} />
            <div class="controls">
              <p class="b57-dem">Đang cộng {p.chonK.length} dòng: <b>{num(tongK)} hợp đồng</b></p>
              <button type="button" class="btn led solid" disabled={!p.chonK.length || giong(p.chonK, p.nopK)} onClick={nop2}>{giong(p.chonK, p.nopK) ? 'Thuật toán đã nhận số này' : 'Đưa số này cho thuật toán'}</button>
            </div>
            {p.nopK && (
              <div class="b57-kq" ref={kq} tabIndex={-1}>
                {!xong2
                  ? <p><b>Thuật toán nhận {num(congKH(p.nopK))} hợp đồng, bỏ sót {num(TONG_KH - congKH(p.nopK))} hợp đồng, tức là {pct(1 - congKH(p.nopK) / TONG_KH)}.</b> {p.nopK.length === 1 && p.nopK[0] === 'm1' ? 'Sáu ngày nữa hợp đồng tháng 9 đáo hạn. Khi khối ngoại chuyển dần sang hợp đồng tháng 10 thì dòng này giảm xuống, và thuật toán tưởng là họ đang rút đi.' : 'Hợp đồng nào ở đây cũng là đặt cược vào cùng chỉ số VN30, nên dòng nào cũng phải cộng.'} Bạn sửa lại rồi đưa con số khác.</p>
                  : (
                    <>
                      <p><b>Đủ {num(TONG_KH)} hợp đồng.</b> Lần này phải cộng hết, vì cả bốn hợp đồng đều đặt cược vào chỉ số VN30. Còn ở ô thứ nhất, cộng hết thì lại sai. Vậy nên trước khi cộng, bạn phải biết luật đang cần con số nào.</p>
                      <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
                    </>
                  )}
              </div>
            )}
            {xong2 && (
              <figure class="b57-khac">
                <figcaption><b>Web chọn buổi sáng này vì nó cho thấy vấn đề rất rõ. Còn {SO_BUOI} buổi sáng khác thì sao?</b></figcaption>
                <Segments label="Phần tiền khối ngoại nằm ngoài VN30" value={p.phan} onChange={(v) => keep({ phan: v })} options={PHAN.map((v) => ({ v, ten: pct(v) }))} />
                <div class="b57-buoi" role="img" aria-label={`${lech.filter(Boolean).length} trên ${SO_BUOI} buổi sáng có hai con số trái dấu.`}>{lech.map((x, i) => <i key={i} class={x ? 'b57-lech' : ''} />)}</div>
                <p class="hint">Mỗi ô là một buổi sáng mô phỏng. Ô trắng là buổi mà số của cả sàn trái dấu với số trong rổ VN30, ở đây là {lech.filter(Boolean).length} trên {SO_BUOI} buổi. Tính về lâu dài thì tỷ lệ này là {pct(traiDau(p.phan))}, và web đã chọn {SO_BUOI} buổi cho gần với mức đó. Cách tính này giả định tiền trong rổ và tiền ngoài rổ độc lập với nhau.</p>
              </figure>
            )}
          </>
        )}
      </div>
      {!xong2 && <p class="fine">Tính xong cả hai ô thì phần giải thích sẽ mở.</p>}
    </>
  );
}

const MO_DAU = {
  dua: 'Bạn chọn đưa 320 tỷ cho thuật toán, và nó sẽ mua. Nhưng tính riêng trong rổ VN30 thì khối ngoại đang bán ròng 180 tỷ.',
  nua: 'Vào một nửa khối lượng thì lỡ sai cũng mất ít hơn, nhưng lệnh vẫn ngược chiều: riêng trong rổ VN30, khối ngoại đang bán ròng 180 tỷ.',
  tach: 'Bạn đã đòi đúng con số cần có. Trong rổ VN30 nó là −180 tỷ, ngược chiều với bản tin.',
  thoi: 'Con số của cả sàn đúng là không dùng được. Nhưng khối ngoại vẫn liên quan tới hợp đồng, qua những mã họ mua bán trong rổ VN30.',
};

export default function Lesson57() {
  return (
    <LessonShell id={57}
      intro={
        <div class="prose">
          <p>11 giờ sáng. Bản tin ghi: “<Term k="khoingoai">Khối ngoại</Term> <Term k="muarong">mua ròng</Term> 320 tỷ đồng trên toàn sàn HOSE”.</p>
          <p>Thuật toán của bạn giao dịch hợp đồng tương lai <Term k="vn30">VN30</Term>, mỗi hợp đồng trị giá chừng 125 triệu đồng. Luật của nó là đi theo khối ngoại: họ mua ròng nhiều thì nó mua, họ bán ròng nhiều thì nó bán. Bây giờ nó đang chờ bạn đưa vào một con số.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn có đưa con số 320 tỷ này cho thuật toán không?',
        options: [
          { id: 'dua', text: 'Có, vì VN30 là nhóm lớn nhất nên sẽ cùng chiều với cả sàn' },
          { id: 'nua', text: 'Có, nhưng chỉ cho thuật toán vào một nửa khối lượng' },
          { id: 'tach', text: 'Không, vì số của cả sàn chưa nói gì về riêng VN30' },
          { id: 'thoi', text: 'Không, vì khối ngoại chẳng liên quan gì tới hợp đồng VN30' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <LapCong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Intel Center là cổng dữ liệu của Algotrade, giúp bạn tìm ý tưởng và lập giả thuyết (<Page n="224" />). Một phần là dữ liệu thô: giá cổ phiếu VN30, giá hợp đồng và tám chỉ số thế giới. Phần còn lại đã tính sẵn: khối ngoại mua ròng bao nhiêu trên riêng VN30, và giữ bao nhiêu hợp đồng ở cả bốn <Term k="kyhan">kỳ hạn</Term> (<Page n="225" />).</p>
          <p>Vì sao chỉ có VN30? Phiên bản đầu làm cho người giao dịch <Term k="phaisinh">phái sinh</Term>, nhóm mà theo sách chiếm trên 95% số người giao dịch thuật toán (<Page n="224" />). Hợp đồng của họ đi theo đúng 30 mã đó, nên một vụ mua lớn ở mã ngoài rổ không cho biết gì về hợp đồng.</p>
          <p>Dữ liệu tính sẵn giúp bạn đỡ công, nhưng trong đó có cả lựa chọn của người tính. Dùng số của ai thì bạn cũng nên hỏi họ đã cộng những gì, mấy giờ thì có. Còn đi theo khối ngoại có lãi không thì bài 58 sẽ thử.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <HienNay k="algotrade-intel-center" />
          <p>Sách hẹn các phiên bản sau sẽ có thêm chỉ số biến động VN30-VIX và mục theo dõi tỷ lệ sở hữu của khối ngoại, còn về lâu dài là API dữ liệu (<Page n="225" />). Khi web mở bảng này ngày 23/12/2026 thì chưa thấy hai mục đầu.</p>
          <HienNay k="hop-dong-moi-vn100" />
        </>
      }
    />
  );
}
