// Bảng thuật ngữ chung, cộng thêm các từ chỉ một bài cần.
import { TERMS as CHUNG } from './glossary.js';
import { BAI } from './bai.js';
export const TERMS = Object.assign({}, ...Object.values(BAI).map((b) => b.thuatNgu ?? {}), CHUNG);
