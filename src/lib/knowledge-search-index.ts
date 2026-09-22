import fs from "fs";
import path from "path";

export interface SearchRecord {
  /** Slug array e.g. ["contacts", "upload-csv"] */
  slug: string[];
  title: string;
  category: string;
  /** Plain text body — frontmatter + MDX syntax stripped */
  body: string;
  /** The full URL path, e.g. /faq/contact-uss/upload-csv */
  href: string;
}

// ── MDX → plain text ─────────────────────────────────────────────────────────
function stripMdx(raw: string): string {
  return (
    raw
      // Remove frontmatter block
      .replace(/^---[\s\S]*?---\n?/, "")
      // JSX/MDX components: <Component ... /> and <Component>...</Component>
      .replace(/<[A-Z][^>]*?\/?>/g, "")
      .replace(/<\/[A-Z][a-zA-Z]+>/g, "")
      // Markdown headings
      .replace(/^#{1,6}\s+/gm, "")
      // Bold/italic/code
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .replace(/\*(.+?)\*/g, "$1")
      .replace(/`(.+?)`/g, "$1")
      // Links and images
      .replace(/!\[.*?\]\(.*?\)/g, "")
      .replace(/\[(.+?)\]\(.*?\)/g, "$1")
      // Collapse multiple whitespace
      .replace(/\s+/g, " ")
      .trim()
  );
}

// ── Lazily built index — initialised once per process ─────────────────────────
let _cache: SearchRecord[] | null = null;

export function buildSearchIndex(): SearchRecord[] {
  if (_cache) return _cache;

  const faqDir = path.join(process.cwd(), "content", "faq");
  const records: SearchRecord[] = [];

  function walk(dir: string, slugParts: string[]) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath, [...slugParts, entry.name]);
      } else if (entry.name.endsWith(".mdx")) {
        const raw = fs.readFileSync(fullPath, "utf-8");

        // Parse frontmatter manually
        const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
        let title = "";
        let category = "";

        if (fmMatch) {
          const fm = fmMatch[1];
          const titleMatch = fm.match(/^title:\s*(.+)$/m);
          const catMatch = fm.match(/^category:\s*(.+)$/m);
          title = titleMatch ? titleMatch[1].trim().replace(/^['"]|['"]$/g, "") : "";
          category = catMatch ? catMatch[1].trim().replace(/^['"]|['"]$/g, "") : "";
        }

        const body = stripMdx(raw);
        const fileSlug = entry.name.replace(/\.mdx$/, "");
        const slug = [...slugParts, fileSlug];
        // FAQ was refactored to a single page — all answers live on /faq.
        // Use a hash anchor so clicking a search result opens & scrolls to
        // the correct accordion item (id="<slug-joined-with-slash>").
        const href = `/faq#${slug.join("/")}`;

        records.push({ slug, title, category, body, href });
      }
    }
  }

  walk(faqDir, []);
  _cache = records;
  return records;
}

// ── Scoring search ────────────────────────────────────────────────────────────
export interface SearchHit {
  href: string;
  title: string;
  category: string;
  /** Short snippet with the matching context */
  snippet: string;
  score: number;
}

function makeSnippet(text: string, query: string, maxLen = 120): string {
  const lc = text.toLowerCase();
  const idx = lc.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, maxLen) + (text.length > maxLen ? "…" : "");

  const start = Math.max(0, idx - 30);
  const end = Math.min(text.length, idx + query.length + 80);
  const snippet = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
  return snippet;
}

export function searchFaq(query: string, limit = 8): SearchHit[] {
  if (!query.trim()) return [];

  const records = buildSearchIndex();
  const q = query.toLowerCase().trim();
  const terms = q.split(/\s+/).filter(Boolean);

  const hits: SearchHit[] = [];

  for (const record of records) {
    const titleLc = record.title.toLowerCase();
    const categoryLc = record.category.toLowerCase();
    const bodyLc = record.body.toLowerCase();

    let score = 0;

    for (const term of terms) {
      // Title matches score highest
      if (titleLc === term) score += 100;
      else if (titleLc.startsWith(term)) score += 60;
      else if (titleLc.includes(term)) score += 40;

      // Category matches
      if (categoryLc.includes(term)) score += 20;

      // Body matches (count occurrences, capped)
      const bodyOccurrences = (
        bodyLc.match(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) ?? []
      ).length;
      score += Math.min(bodyOccurrences * 5, 25);
    }

    // Bonus: all terms present in title
    if (terms.every((t) => titleLc.includes(t))) score += 30;

    if (score > 0) {
      hits.push({
        href: record.href,
        title: record.title,
        category: record.category,
        snippet: makeSnippet(record.body, terms[0] ?? q),
        score,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
