/**
 * Lesson search, done in memory over every lesson's title, summary and
 * outcome (about 600 short texts). Forgiving on purpose: case, accents,
 * plurals ("tiktoks" finds "TikTok") and word starts ("dropship" finds
 * "dropshipping") all match.
 */
export type SearchDoc = {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
};

export type SearchHit = { slug: string; title: string; summary: string };

/** Lowercase, no accents, no punctuation: "TikTok's" → "tiktok s". */
export function normalize(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’]s\b/g, "")
    .replace(/[^a-z0-9€$£%]+/g, " ")
    .trim();
}

/** A rough word stem, so singular and plural meet: "boxes" → "box". */
export function stem(word: string) {
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && /(ches|shes|sses|xes|zes)$/.test(word))
    return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss"))
    return word.slice(0, -1);
  return word;
}

const words = (text: string) => normalize(text).split(" ").filter(Boolean);

/** How well one text matches every query word: 0 when a word is missing. */
function fieldScore(textWords: string[], query: string[]) {
  let score = 0;
  for (const q of query) {
    let best = 0;
    for (const w of textWords) {
      const s = stem(w);
      if (s === q || w === q) best = Math.max(best, 3);
      else if (s.startsWith(q) || w.startsWith(q)) best = Math.max(best, 2);
      else if (q.length >= 4 && w.includes(q)) best = Math.max(best, 1);
    }
    if (!best) return 0;
    score += best;
  }
  return score;
}

/** Lessons that contain every word of the query, best matches first. */
export function rankLessons(
  docs: SearchDoc[],
  query: string,
  limit = 60,
): SearchHit[] {
  const q = words(query.slice(0, 80)).map(stem).slice(0, 8);
  if (!q.length || q.join("").length < 2) return [];
  return docs
    .map((d) => {
      const title = fieldScore(words(d.title), q);
      const rest = fieldScore(words(`${d.summary} ${d.outcome}`), q);
      const all = fieldScore(words(`${d.title} ${d.summary} ${d.outcome}`), q);
      // The title counts most; a lesson must match every word somewhere.
      const score = all ? title * 3 + rest + all : 0;
      return { d, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.d.title.localeCompare(b.d.title))
    .slice(0, limit)
    .map(({ d }) => ({ slug: d.slug, title: d.title, summary: d.summary }));
}
