// Từ điển: mọi từ đã giải nghĩa trong các bài, để tra lại khi quên.
import { useState } from 'preact/hooks';
import { TERMS } from '../data/thuat-ngu.js';
import { chuanBi, timTu } from '../core/tim-tu.js';
import { EN } from '../core/lang.js';

const DS = chuanBi(Object.entries(TERMS).map(([k, [ten, nghia]]) => ({ k, ten, nghia })).sort((a, b) => a.ten.localeCompare(b.ten, EN ? 'en' : 'vi')), !EN);

export default function TuDien() {
  const [tu, setTu] = useState('');
  const t = tu.trim(), kq = timTu(DS, t);
  return (
    <div class="page">
      <h1>{EN ? 'Glossary' : 'Từ điển'}</h1>
      <p>{EN ? 'Every technical term explained in the lessons. Inside a lesson, click any underlined term to see what it means.' : 'Tất cả thuật ngữ được giải thích trong các bài. Khi đang học, bạn bấm vào chữ có gạch dưới là thấy nghĩa ngay.'}</p>
      <label class="ten-ban"><span>{EN ? 'Search' : 'Tìm từ'}</span><input type="search" value={tu} placeholder={EN ? 'For example: margin' : 'Ví dụ: margin, vi the'} autocomplete="off" onInput={(e) => setTu(e.currentTarget.value)} /></label>
      <p class="fine" role="status">{EN ? (t ? (kq.length ? `${kq.length} found` : `Nothing matches “${t}”`) : `${DS.length} terms, in alphabetical order`) : t ? (kq.length ? `Tìm thấy ${kq.length} từ` : `Không có từ nào khớp với “${t}”`) : `${DS.length} từ, xếp theo bảng chữ cái`}</p>
      <dl class="tu-dien">{kq.map((x) => <div key={x.k}><dt>{x.ten}</dt><dd>{x.nghia}</dd></div>)}</dl>
    </div>
  );
}
