import { render } from 'preact';
import { useEffect } from 'preact/hooks';
import './styles/main.css';
import './styles/bai.css';
import './styles/py.css';
import './styles/canh.css';
import { AppProvider, useApp, useRoute } from './core/app.jsx';
import { dueCards } from './core/srs.js';
import { ghiCho, veCho } from './core/cho-doc.js';
import Home from './pages/home.jsx';
import { Errata, LessonMap, Progress, Review } from './pages/others.jsx';
import Ban from './pages/ban.jsx';
import TotNghiep from './pages/tot-nghiep.jsx';
import TuDien from './pages/tu-dien.jsx';
import { maTu } from './data/bai.js';
import { EN } from './core/lang.js';
import { useNen } from './core/nen.js';
import MAN_HINH from '#man-hinh';

const THU_MUC = Object.fromEntries(Object.keys(MAN_HINH).map((d) => [maTu(d), d])); // chỉ lấy tên: đọc MAN_HINH[d] là chạy mã của bài đó
const WEB = 'TRT';
const NAV = EN ? [['', 'Roadmap'], ['ban', 'Desk'], ['on-tap', 'Review'], ['64-bai', 'Lessons'], ['tien-do', 'Progress']]
  : [['', 'Lộ trình'], ['ban', 'Desk'], ['on-tap', 'Ôn tập'], ['64-bai', '64 bài'], ['tien-do', 'Tiến độ']];
const CUOI_TRANG = EN ? [['tu-dien', 'Glossary'], ['dinh-chinh', 'Errata']] : [['tu-dien', 'Từ điển'], ['dinh-chinh', 'Đính chính']];
const TEN_KHAC = { 'cuoi-khoa': EN ? 'Final project' : 'Cuối khóa', ...Object.fromEntries(CUOI_TRANG) };
const PAGES = { '': Home, ban: Ban, 'cuoi-khoa': TotNghiep, 'on-tap': Review, '64-bai': LessonMap, 'dinh-chinh': Errata, 'tu-dien': TuDien, 'tien-do': Progress };

function NotFound({ route }) {
  useEffect(() => { document.title = EN ? `Page not found, ${WEB}` : `Không có trang này, ${WEB}`; }, [route]);
  return (
    <div class="page">
      <h1>{EN ? 'There’s no such page' : 'Không có trang này'}</h1>
      <p>{EN ? 'The address may have been mistyped.' : 'Có thể bạn đã gõ nhầm đường dẫn.'}</p>
      <a class="btn" href="#/">{EN ? 'Back to the roadmap' : 'Về lộ trình'}</a>
    </div>
  );
}

function Shell() {
  const route = useRoute();
  const { state, saved, today } = useApp();
  const [nen, doiNen] = useNen(), toi = nen === 'toi';
  const due = dueCards(state.cards, today).length;
  const lesson = route.match(/^(bai|boss)\/([1-9]\d?)$/);
  const View = lesson ? MAN_HINH[THU_MUC[lesson[1] === 'bai' ? lesson[2] : `boss-${lesson[2]}`]] : Object.hasOwn(PAGES, route) ? PAGES[route] : null;
  useEffect(() => { if (!lesson && View) document.title = route ? `${NAV.find(([r]) => r === route)?.[1] ?? TEN_KHAC[route]}, ${WEB}` : WEB; }, [route]);
  useEffect(() => veCho(route), []); // vừa đổi thứ tiếng thì về đúng chỗ đang đọc
  return (
    <>
      <a class="skip" href="#noi-dung" onClick={(e) => { e.preventDefault(); document.getElementById('noi-dung').focus(); }}>{EN ? 'Skip to content' : 'Tới nội dung'}</a>
      <header class="top">
        <a class="brand" href="#/">{WEB}</a>
        <nav aria-label={EN ? 'Main pages' : 'Trang chính'}>
          {NAV.map(([r, name]) => (
            <a key={r} href={`#/${r}`} aria-current={r === route ? 'page' : undefined}>{name}{r === 'on-tap' && due > 0 && <b class="due">{due}</b>}</a>
          ))}
        </nav>
        <button type="button" class="doi-nen" onClick={doiNen}>{EN ? (toi ? 'Light mode' : 'Dark mode') : (toi ? 'Nền sáng' : 'Nền tối')}</button>
        {/* Hai bản dùng chung tiến độ và chung đường dẫn, nên đổi tiếng vẫn ở đúng bài đang học, và ở đúng đoạn đang đọc. */}
        <a class="doi-tieng" href={`${EN ? 'vi' : 'index'}.html#/${route}`} lang={EN ? 'vi' : 'en'} hreflang={EN ? 'vi' : 'en'} onClick={() => ghiCho(route)}>{EN ? 'Tiếng Việt' : 'English'}</a>
      </header>
      {!saved && <p class="warn unsaved">{EN ? <>Your browser is blocking saved data, perhaps because of private browsing. <a href="#/tien-do">Export a file</a> before you close this page, or your progress is gone.</>
        : <>Trình duyệt đang chặn lưu dữ liệu, có thể vì bạn mở ở chế độ ẩn danh. Đóng trang là mất tiến độ, nên hãy <a href="#/tien-do">xuất file</a> trước.</>}</p>}
      <main id="noi-dung" tabIndex={-1}>{View ? <View key={route} /> : <NotFound route={route} />}</main>
      <footer class="foot">
        <nav aria-label={EN ? 'More pages' : 'Trang khác'}>{CUOI_TRANG.map(([r, name]) => <a key={r} href={`#/${r}`} aria-current={r === route ? 'page' : undefined}>{name}</a>)}</nav>
        {EN ? <p>A private study site based on “Algorithmic Trading Theory and Practice” (ALGOTRADE, 2023). Prices and orders are simulated unless a page says they come from the book. Nothing here is a recommendation to buy or sell. Every term is in the Glossary, and mistakes in the book are listed under Errata.</p>
          : <p>Web học riêng, viết lại từ sách “Thực tiễn giao dịch thuật toán tại thị trường chứng khoán Việt Nam” (ALGOTRADE, 2023). Giá và lệnh đều là mô phỏng, trừ những chỗ ghi rõ là lấy từ sách. Web không khuyến nghị mua bán. Quên thuật ngữ nào thì tra ở Từ điển, còn những chỗ sách ghi sai nằm ở Đính chính.</p>}
      </footer>
    </>
  );
}

render(<AppProvider><Shell /></AppProvider>, document.getElementById('app'));
