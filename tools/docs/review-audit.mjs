#!/usr/bin/env node
// Lab 11 — review cycle audit: lists knowledge-base pages whose front matter review_date has passed
// (or comes up within --soon days). Deprecated pages are frozen and skipped.
//
// Usage: node tools/docs/review-audit.mjs [--today YYYY-MM-DD] [--soon 30] [--md out.md]
// Exit code 0 = no overdue pages, 1 = at least one page is overdue (CI fails, owner must review).
import { writeFileSync } from 'node:fs';

import { DAY, docPages, frontMatter, read } from './lib.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const TODAY = opt('--today', new Date().toISOString().slice(0, 10));
const SOON = Number(opt('--soon', 30));
const MD = opt('--md');

const pages = docPages()
  .filter(p => !p.startsWith('docs/developer/reference/'))
  .map(path => ({ path, meta: frontMatter(read(path)) ?? {} }))
  .filter(p => p.meta.status !== 'deprecated')
  .map(p => {
    const left = p.meta.review_date ? Math.round((Date.parse(p.meta.review_date) - Date.parse(TODAY)) / DAY) : null;
    const state = left === null ? 'no-date' : left < 0 ? 'overdue' : left <= SOON ? 'soon' : 'ok';
    return { ...p, left, state };
  })
  .sort((a, b) => (a.left ?? -1e9) - (b.left ?? -1e9));

const bad = pages.filter(p => p.state === 'overdue' || p.state === 'no-date');
const soon = pages.filter(p => p.state === 'soon');
const ICON = { overdue: '❌ прострочено', 'no-date': '❌ немає review_date', soon: '⚠️ скоро', ok: '✅' };

const out = [`## Review cycle audit — ${TODAY}`, '', `Сторінок: ${pages.length} · прострочено: ${bad.length} · до перегляду ≤ ${SOON} дн.: ${soon.length}`, ''];
const listed = [...bad, ...soon];
if (listed.length) {
  out.push('| Сторінка | Власник | review_date | Днів | Стан |', '|---|---|---|---:|---|');
  for (const p of listed) out.push(`| \`${p.path}\` | ${p.meta.owner ?? '—'} | ${p.meta.review_date ?? '—'} | ${p.left ?? '—'} | ${ICON[p.state]} |`);
} else out.push(`Усі сторінки переглянуто вчасно; найближчий перегляд — \`${pages[0]?.path}\` (${pages[0]?.meta.review_date}).`);
out.push('', `**REVIEW AUDIT: ${bad.length ? 'FAIL — є прострочені сторінки, власник має переглянути і оновити review_date' : 'PASS'}**`);

console.log(out.join('\n'));
if (MD) writeFileSync(MD, `${out.join('\n')}\n`);
process.exit(bad.length ? 1 : 0);
