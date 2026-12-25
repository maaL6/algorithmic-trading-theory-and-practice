// Cảnh giải thích: một hình chuyển động ngắn ở đầu phần “hiểu”, dựng từ số của chính bài.
// buoc: [{ s: số giây, chu: một câu }]. ve(t, w): trả về nội dung svg ở giây t khi khung rộng w. cao: số, hoặc hàm theo w.
// Khung cuối phải đọc được như một hình tĩnh, vì cảnh dừng ở đó và người tắt chuyển động chỉ thấy các khung cuối bước.
import { useWidth } from '../core/app.jsx';
import { useCanh } from '../core/nhip.js';
import { EN } from '../core/lang.js';

export function Canh({ buoc, ve, cao = 290, tu, ten }) {
  const moc = buoc.reduce((a, b) => [...a, a[a.length - 1] + b.s], [0]), dai = moc[buoc.length];
  const [ref, w] = useWidth();
  const c = useCanh(dai, tu);
  const i = Math.max(0, moc.slice(1).findIndex((m) => c.t <= m)), W = Math.max(w, 260), H = typeof cao === 'function' ? cao(W) : cao;
  const nut = c.chay ? (EN ? 'Pause' : 'Dừng') : c.t >= dai ? (EN ? 'Play again' : 'Xem lại') : EN ? 'Play' : 'Chạy';
  return (
    <figure class="board canh" aria-label={ten}>
      <div ref={c.khung}>
        <div class="canh-hinh" ref={ref} style={{ height: `${H}px` }}>
          {w > 0 && <svg width={W} height={H} role="img" aria-label={buoc[i].chu}>{ve(c.t, W)}</svg>}
        </div>
      </div>
      <div class="canh-nut">
        {!c.giam && <button type="button" class="btn led canh-chay" onClick={c.bam}>{nut}</button>}
        <div class="slider canh-tua">
          <input type="range" min={0} max={dai} step={0.05} value={c.t} aria-label={EN ? 'Move through the animation' : 'Tua cảnh'} aria-valuetext={`${EN ? 'Step' : 'Bước'} ${i + 1}: ${buoc[i].chu}`} onInput={(e) => c.tua(Number(e.currentTarget.value))} />
          <div class="canh-buoc">
            {buoc.map((b, k) => (
              <button key={k} type="button" class={k === i ? 'on' : ''} style={{ flexGrow: b.s }} aria-current={k === i ? 'step' : undefined} aria-label={EN ? `Show step ${k + 1} of ${buoc.length}` : `Xem bước ${k + 1} trên ${buoc.length}`} onClick={() => c.doan(moc[k], moc[k + 1])}>{k + 1}</button>
            ))}
          </div>
        </div>
      </div>
      {/* Mọi câu nằm chồng lên nhau trong một ô, nên ô cao bằng câu dài nhất và trang không nhảy khi sang bước. */}
      <figcaption class="canh-chu">{buoc.map((b, k) => <p key={k} class={k === i ? 'on' : ''} aria-hidden={k !== i}>{b.chu}</p>)}</figcaption>
    </figure>
  );
}
