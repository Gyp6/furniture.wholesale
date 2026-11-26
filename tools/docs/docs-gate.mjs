#!/usr/bin/env node
// Lab 10 — merge gate for the rule «зміна коду = зміна документації» (docs/maintenance.md).
//
// 1. Which documents must change, judged by the files changed since --base:
//      API controllers / modules / DTO, Prisma schema  -> docs/sdd.md
//      docker compose, Dockerfile, CI workflows, Makefile, .env.example -> docs/isd.md
//    and every changed passport document needs a fresh row in docs/maintenance.md.
// 2. Structure drift and review cycles: tools/docs/doc-audit.mjs (README / SDD / ISD vs code).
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
  { id: 'API → SDD', test: f => /^server\/src\/.*\.(controller|module)\.ts$|^server\/src\/.*\/dto\/|schema\.prisma$/.test(f), doc: 'docs/sdd.md' },
  { id: 'Infra → ISD', test: f => /^deploy\/|Dockerfile|^\.github\/workflows\/|^Makefile$|\.env\.example$/.test(f), doc: 'docs/isd.md' },
];
const PASSPORT = ['README.md', 'docs/sdd.md', 'docs/isd.md'];

console.log(`DOCS GATE: ${sh(['rev-parse', '--short', base])}..${sh(['rev-parse', '--short', 'HEAD'])} — ${changed.length} changed files`);
let fail = false;
for (const rule of RULES) {
  const hits = changed.filter(rule.test);
  if (!hits.length) { console.log(`  skip  ${rule.id.padEnd(12)} (no matching changes)`); continue; }
  const ok = changed.includes(rule.doc);
  fail ||= !ok;
  console.log(`  ${ok ? 'OK  ' : 'FAIL'}  ${rule.id.padEnd(12)} ${hits.length} file(s): ${hits.slice(0, 4).join(', ')}${hits.length > 4 ? ' …' : ''}`);
  console.log(`        required: ${rule.doc} — ${ok ? 'updated' : 'NOT updated'}`);
}
const docsChanged = changed.filter(f => PASSPORT.includes(f));
if (docsChanged.length) {
  const ok = changed.includes('docs/maintenance.md');
  fail ||= !ok;
  console.log(`  ${ok ? 'OK  ' : 'FAIL'}  ${'Review log'.padEnd(12)} ${docsChanged.join(', ')} changed -> docs/maintenance.md ${ok ? 'updated' : 'NOT updated'}`);
}

console.log('\n  structure drift (tools/docs/doc-audit.mjs):');
const audit = spawnSync(process.execPath, ['tools/docs/doc-audit.mjs', '--out', join(tmpdir(), 'doc-audit-gate.md')], { encoding: 'utf8' });
for (const line of audit.stdout.split('\n')) if (/^(OK|FAIL) |missing:|STATUS/.test(line)) console.log(`  ${line}`);
fail ||= audit.status !== 0;

console.log(`\nDOCS GATE: ${fail ? 'FAIL — code changed without documentation' : 'PASS — code and documentation changed together'}`);
process.exit(fail ? 1 : 0);
