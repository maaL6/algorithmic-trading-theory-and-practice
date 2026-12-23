// Ôn cách quãng: câu sai quay lại sau 1, 3 rồi 7 ngày. Đúng cả ba lần thì nghỉ.
export const GAPS = [1, 3, 7];

export function dayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n, 12));
}

export function addCard(cards, id, today) {
  return { ...cards, [id]: { step: 0, due: addDays(today, GAPS[0]), misses: (cards[id]?.misses ?? 0) + 1 } };
}

// Chấm một lần ôn. Trả lời sai thì luôn quay về mốc 1 ngày. Trả lời đúng chỉ được tính khi thẻ đang đến hạn,
// để ôn cùng một câu ở hai tab không nhảy qua các quãng 3 và 7 ngày.
export function gradeReview(cards, id, correct, today) {
  if (!correct) return addCard(cards, id, today);
  return cards[id] && cards[id].due <= today ? answerCard(cards, id, true, today) : cards;
}

export function answerCard(cards, id, correct, today) {
  if (!correct) return addCard(cards, id, today);
  const step = cards[id].step + 1;
  if (step >= GAPS.length) {
    const { [id]: _, ...rest } = cards;
    return rest;
  }
  return { ...cards, [id]: { ...cards[id], step, due: addDays(today, GAPS[step]) } };
}

export const dueCards = (cards, today) => Object.keys(cards).filter((id) => cards[id].due <= today);
