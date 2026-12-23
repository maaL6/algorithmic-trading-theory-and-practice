// Câu vận dụng của mọi bài và quyết định của mọi trận boss. Ôn tập lấy từ đây nên id không được đổi.
import { BAI } from './bai.js';
export const QUESTIONS = Object.fromEntries(Object.entries(BAI).map(([id, b]) => [id, b.cauHoi ?? b.vong]));
export const questionById = Object.fromEntries(Object.entries(QUESTIONS).flatMap(([lesson, qs]) => qs.map((q) => [q.id, { ...q, lesson }])));
