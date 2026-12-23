// Người học không có giờ cố định: đưa số phút đang có, nhận việc vừa với số phút đó.
export function planFor(minutes, { due, lessons, done, started = {}, lost = {} }) {
  const out = [];
  let left = minutes;
  if (due > 0) {
    const n = Math.min(due, Math.max(2, Math.floor(minutes * 0.4)));
    out.push({ kind: 'review', count: n, minutes: n });
    left -= n;
  }
  const chua = lessons.filter((l) => l.ready && !done[l.id]);
  const moi = chua.filter((l) => !lost[l.id]).sort((a, b) => (started[b.id] ? 1 : 0) - (started[a.id] ? 1 : 0));
  // Trận boss đã đánh mà chưa thắng không phải việc đang dở: bài kế tiếp luôn đứng trước, rồi mới xen một trận đánh lại.
  const lai = chua.filter((l) => lost[l.id]);
  const open = [...moi.slice(0, 1), ...lai.slice(0, 1), ...moi.slice(1), ...lai.slice(1)];
  // Giữ đúng thứ tự học: gặp bài không vừa thì dừng, không nhảy sang bài ngắn hơn ở chương sau.
  for (const l of open) {
    if (l.minutes > left && lost[l.id]) continue;
    if (l.minutes > left) break;
    out.push({ kind: 'lesson', id: l.id, minutes: l.minutes });
    left -= l.minutes;
  }
  if (!out.some((x) => x.kind === 'lesson') && open.length && left >= 3) {
    out.push({ kind: 'partial', id: open[0].id, minutes: left });
  }
  return out;
}
