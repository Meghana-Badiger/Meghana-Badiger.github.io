/**
 * A tiny, forgiving fake SQL engine for the hero console.
 * Supports:  SELECT <cols|*> FROM [meghana.]<table> [WHERE <col> = | LIKE '<value>'] [LIMIT n]
 * Plus:      SHOW TABLES, HELP, CLEAR and a few easter eggs.
 * Pure functions only — no DOM — so it is easy to test.
 */
import { PROJECTS } from '../data/projects';
import { ENGINEER, EXPERIENCE, EDUCATION, CERTIFICATIONS, SKILLS, AWARDS, LANGUAGES, AVAILABILITY } from '../data/profile';

export type Cell = string | number;
export type Row = Record<string, Cell>;

interface Table {
  description: string;
  section?: string; // id of the page section this table "lives" in
  rows: Row[];
}

const TABLES: Record<string, Table> = {
  engineers: { description: 'who I am', section: '/about/', rows: [{ ...ENGINEER }] },
  projects: {
    description: 'things I have built',
    section: '/work/',
    rows: PROJECTS.map((p) => ({ title: p.title, client: p.client, cloud: p.cloud, stack: p.stack.join(', ') })),
  },
  experience: { description: 'where I have worked', section: '/pipeline/', rows: EXPERIENCE.map((e) => ({ ...e })) },
  education: { description: 'where I studied', section: '/pipeline/', rows: EDUCATION.map((e) => ({ ...e })) },
  certifications: { description: 'certifications', section: '/pipeline/', rows: CERTIFICATIONS.map((c) => ({ ...c })) },
  availability: { description: 'when and where I can join', section: '/contact/', rows: [{ status: 'open to work', notice: AVAILABILITY.notice, roles: AVAILABILITY.roles.join(', '), mode: AVAILABILITY.mode, cities: AVAILABILITY.cities.join(', ') }] },
  skills: { description: 'my tech stack', section: '/skills/', rows: SKILLS.map((s) => ({ area: s.group, tools: s.items.map((i) => i.name).join(', ') })) },
  awards: { description: 'medals and titles', section: '/about/', rows: AWARDS.map((a) => ({ title: a.title, stage: a.stage, note: a.note ?? '' })) },
  languages: { description: 'languages I speak', section: '/about/', rows: LANGUAGES.map((l) => ({ ...l })) },
};

export const TABLE_NAMES = Object.keys(TABLES);

export type Result =
  | {
      kind: 'rows';
      table: string;
      columns: string[];
      rows: Row[];
      ms: number;
      section?: string;
      filter?: { column: string; value: string; op: '=' | 'like' };
    }
  | { kind: 'error'; message: string; hint?: string }
  | { kind: 'info'; lines: string[]; section?: string }
  | { kind: 'clear' };

/* ---------- helpers ---------- */

const fakeMs = () => Math.round((0.02 + Math.random() * 0.07) * 100) / 100;

function distance(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

function closest(word: string, options: string[]): string | undefined {
  let best: string | undefined;
  let bestD = Infinity;
  for (const o of options) {
    const d = distance(word.toLowerCase(), o);
    if (d < bestD) { bestD = d; best = o; }
  }
  return bestD <= Math.max(2, Math.floor(word.length / 2)) ? best : undefined;
}

function matches(cell: Cell, value: string, op: '=' | 'like', column: string): boolean {
  const c = String(cell).toLowerCase();
  const v = value.toLowerCase();
  if (op === 'like') {
    const re = new RegExp('^' + v.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$');
    return re.test(c);
  }
  // "stack = 'Glue'" means "stack contains Glue"
  if (column === 'stack' || column === 'tools') return c.split(', ').some((t) => t === v || t.includes(v));
  return c === v;
}

/* ---------- main entry ---------- */

const SELECT_RE =
  /^select\s+(.+?)\s+from\s+(?:meghana\.)?([a-z_][\w]*)(?:\s+where\s+([a-z_]\w*)\s*(=|like)\s*'([^']*)')?(?:\s+limit\s+(\d+))?$/i;

export function runQuery(input: string): Result {
  const q = input.trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ');
  const lower = q.toLowerCase();

  if (!q) return { kind: 'error', message: 'Empty query. Even pipelines need an input.', hint: 'Try: SELECT * FROM projects;' };

  if (['help', '\\?', '?', 'man meghana'].includes(lower)) {
    return {
      kind: 'info',
      lines: [
        'Tables: ' + TABLE_NAMES.join(', '),
        "Syntax: SELECT <cols|*> FROM <table> [WHERE col = 'value'] [LIMIT n];",
        'Also: SHOW TABLES; CLEAR; and maybe one or two secrets.',
      ],
    };
  }
  if (lower === 'clear' || lower === 'cls') return { kind: 'clear' };

  if (lower === 'show tables' || lower === '\\dt') {
    return {
      kind: 'rows',
      table: 'information_schema.tables',
      columns: ['table_name', 'description'],
      rows: TABLE_NAMES.map((t) => ({ table_name: t, description: TABLES[t].description })),
      ms: fakeMs(),
    };
  }

  if (/^(drop|delete|truncate|update|alter)\b/.test(lower)) {
    return {
      kind: 'error',
      message: 'ERROR 42501: permission denied. This lakehouse is read-only.',
      hint: 'Besides, Delta Lake time travel would restore it in seconds.',
    };
  }

  if (/^insert\s+into\s+inbox\b/.test(lower) || /^hire\b/.test(lower)) {
    return { kind: 'info', lines: ['Excellent decision. Routing you to the inbox…'], section: '/contact/' };
  }

  if (/^select\s+(coffee|chai)\b/.test(lower)) {
    return { kind: 'info', lines: ['1 row returned: filter coffee, strong. (Fun fact: she runs on chaat, not coffee. Crispy corn, ideally.)'] };
  }

  const m = q.match(SELECT_RE);
  if (!m) {
    const first = q.split(' ')[0];
    return {
      kind: 'error',
      message: `Syntax error at or near "${first}".`,
      hint: "This console speaks a small dialect. Try: SELECT * FROM projects WHERE cloud = 'Azure';",
    };
  }

  const [, colPart, rawTable, whereCol, whereOp, whereVal, limit] = m;
  const tableName = rawTable.toLowerCase();
  const table = TABLES[tableName];

  if (!table) {
    const guess = closest(tableName, TABLE_NAMES);
    return {
      kind: 'error',
      message: `Table "${rawTable}" not found in schema meghana.`,
      hint: guess ? `Did you mean "${guess}"?` : 'Run SHOW TABLES; to see what exists.',
    };
  }

  const allCols = Object.keys(table.rows[0] ?? {});
  const columns =
    colPart.trim() === '*' ? allCols : colPart.split(',').map((c) => c.trim().toLowerCase()).filter(Boolean);

  for (const c of columns) {
    if (!allCols.includes(c)) {
      const guess = closest(c, allCols);
      return {
        kind: 'error',
        message: `Column "${c}" does not exist in ${tableName}.`,
        hint: guess ? `Did you mean "${guess}"? Columns: ${allCols.join(', ')}` : `Columns: ${allCols.join(', ')}`,
      };
    }
  }

  let rows = table.rows;
  let filter: { column: string; value: string; op: '=' | 'like' } | undefined;
  if (whereCol) {
    const col = whereCol.toLowerCase();
    if (!allCols.includes(col)) {
      return { kind: 'error', message: `Column "${whereCol}" does not exist in ${tableName}.`, hint: `Columns: ${allCols.join(', ')}` };
    }
    const op = whereOp.toLowerCase() as '=' | 'like';
    filter = { column: col, value: whereVal, op };
    rows = rows.filter((r) => matches(r[col], whereVal, op, col));
  }
  if (limit) rows = rows.slice(0, Number(limit));

  return {
    kind: 'rows',
    table: tableName,
    columns,
    rows: rows.map((r) => Object.fromEntries(columns.map((c) => [c, r[c]]))),
    ms: fakeMs(),
    section: table.section,
    filter,
  };
}

/* ---------- syntax highlighting (returns safe HTML) ---------- */

const KEYWORDS = new Set([
  'select', 'from', 'where', 'like', 'and', 'or', 'limit', 'show', 'tables',
  'insert', 'into', 'values', 'drop', 'table', 'delete', 'update', 'order', 'by',
]);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlight(sql: string): string {
  return sql.replace(
    /('[^']*'?)|(\b\d+(?:\.\d+)?\b)|(\b[a-z_]+\b)|(--.*$)|([^'\w]+)/gi,
    (tok, str, num, word, comment, other) => {
      if (str) return `<span class="t-str">${esc(str)}</span>`;
      if (num) return `<span class="t-num">${num}</span>`;
      if (comment) return `<span class="t-com">${esc(comment)}</span>`;
      if (word) return KEYWORDS.has(word.toLowerCase()) ? `<span class="t-kw">${word}</span>` : esc(word);
      return esc(other ?? tok);
    },
  );
}
