#!/usr/bin/env node
// Lab 10 — merge gate for the rule «зміна коду = зміна документації» (docs/developer/maintenance.md).
//
// 1. Which documents must change, judged by the files changed since --base:
//      API controllers / DTO -> docs/api/index.md;  modules, Prisma schema -> docs/architecture/sdd.md
//      docker compose, Dockerfile, CI workflows, Makefile, .env.example -> docs/architecture/isd.md
//    (page passports — front matter owner / status / review_date — are checked by doc-audit, PASSPORT).
// 2. Structure drift and review cycles: tools/docs/doc-audit.mjs (API Docs / ISD vs code, page passports).
//
// Usage: node tools/docs/docs-gate.mjs [--base <ref>]      (default HEAD~1; in CI — the PR base)
// Exit code 0 = PASS, 1 = FAIL.
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const base = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'HEAD~1';
const sh = a => execFileSync('git', a, { encoding: 'utf8' }).trim();

const changed = sh(['diff', '--name-only', `${base}...HEAD`]).split('\n').filter(Boolean);
const RULES = [
  { id: 'API → API Docs', test: f => /^server\/src\/.*\.controller\.ts$|^server\/src\/.*\/dto\//.test(f), doc: 'docs/api/index.md' },
  { id: 'Module → SDD', test: f => /^server\/src\/.*\.module\.ts$|schema\.prisma$/.test(f), doc: 'docs/architecture/sdd.md' },
  { id: 'Infra → ISD', test: f => /^deploy\/|Dockerfile|^\.github\/workflows\/|^Makefile$|\.env\.example$/.test(f), doc: 'docs/architecture/isd.md' },
];

console.log(`DOCS GATE: ${sh(['rev-parse', '--short', base])}..${sh(['rev-parse', '--short', 'HEAD'])} — ${changed.length} changed files`);
let fail = false;
for (const rule of RULES) {
  const hits = changed.filter(rule.test);
  if (!hits.length) { console.log(`  skip  ${rule.id.padEnd(15)} (no matching changes)`); continue; }
  const ok = changed.includes(rule.doc);
  fail ||= !ok;
  console.log(`  ${ok ? 'OK  ' : 'FAIL'}  ${rule.id.padEnd(15)} ${hits.length} file(s): ${hits.slice(0, 4).join(', ')}${hits.length > 4 ? ' …' : ''}`);
  console.log(`        required: ${rule.doc} — ${ok ? 'updated' : 'NOT updated'}`);
}
console.log('\n  structure drift (tools/docs/doc-audit.mjs):');
const audit = spawnSync(process.execPath, ['tools/docs/doc-audit.mjs', '--out', join(tmpdir(), 'doc-audit-gate.md')], { encoding: 'utf8' });
for (const line of audit.stdout.split('\n')) if (/^(OK|FAIL) |missing:|STATUS/.test(line)) console.log(`  ${line}`);
fail ||= audit.status !== 0;

console.log(`\nDOCS GATE: ${fail ? 'FAIL — code changed without documentation' : 'PASS — code and documentation changed together'}`);
process.exit(fail ? 1 : 0);
