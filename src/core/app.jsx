import { createContext } from 'preact';
import { useContext, useEffect, useLayoutEffect, useState, useCallback } from 'preact/hooks';
import { KEY, load, save } from './state.js';
import { addCard, dayKey, gradeReview } from './srs.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [state, setState] = useState(load);
  const [saved, setSaved] = useState(true);
  const [today, setToday] = useState(dayKey);
  // Lưu ngay khi trạng thái đổi, không đợi vẽ xong: bấm rồi đóng tab liền vẫn không mất.
  useLayoutEffect(() => { setSaved(save(state)); }, [state]);

  // Mở hai tab cùng lúc: tab kia lưu thì tab này đọc lại, tránh ghi đè tiến độ mới hơn.
  useEffect(() => {
    const on = (e) => { if (e.key === KEY || e.key === null) setState(load()); };
    addEventListener('storage', on);
    return () => removeEventListener('storage', on);
  }, []);

  // Để trang mở qua nửa đêm thì ngày cũng phải sang trang, nếu không câu đến hạn bị kẹt.
  useEffect(() => {
    const tick = () => setToday(dayKey());
    const timer = setInterval(tick, 30_000);
    addEventListener('focus', tick);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(timer); removeEventListener('focus', tick); document.removeEventListener('visibilitychange', tick); };
  }, []);

  const setLesson = useCallback((id, patch) => setState((s) => ({
    ...s, lessons: { ...s.lessons, [id]: { ...s.lessons[id], ...(typeof patch === 'function' ? patch(s.lessons[id] ?? {}) : patch) } },
  })), []);
  const setDesk = useCallback((patch) => setState((s) => ({ ...s, desk: { ...s.desk, ...patch } })), []);
  const missCard = useCallback((id) => setState((s) => ({ ...s, cards: addCard(s.cards, id, dayKey()) })), []);
  const reviewCard = useCallback((id, ok) => setState((s) => ({ ...s, cards: gradeReview(s.cards, id, ok, dayKey()) })), []);

  return <Ctx.Provider value={{ state, setState, saved, today, setLesson, setDesk, missCard, reviewCard }}>{children}</Ctx.Provider>;
}

export function useRoute() {
  const read = () => location.hash.replace(/^#\/?/, '');
  const [route, set] = useState(read);
  useEffect(() => {
    const on = () => { set(read()); scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function useWidth() {
  const [w, set] = useState(0);
  const [el, ref] = useState(null);
  useEffect(() => {
    if (!el) return;
    // Đợi khung hình sau mới vẽ lại, nếu không Safari báo lỗi vòng lặp ResizeObserver.
    const ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); requestAnimationFrame(() => set(w)); });
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);
  return [ref, w];
}
