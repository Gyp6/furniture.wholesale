#!/usr/bin/env node
// Lab 9, task 1 — independent SQALE audit of a SonarQube Cloud measures response.
//
//   debt, h      = sqale_index / 60
//   debt, days   = sqale_index / 60 / 8
//   rebuild, h   = ncloc * 30 min / 60 = ncloc * 0.5        (SQALE development cost)
//   TDD, %       = debt h / rebuild h * 100
//   rating       = A <= 5 %, B <= 10 %, C <= 20 %, D <= 50 %, E > 50 %
//
// Usage: node tools/economics/sqale-audit.mjs [reports/economics/report.json] [--json out.json]
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 8;
const MINUTES_PER_LOC = 30;
const RATING_SCALE = Object.freeze([
  { letter: 'A', upTo: 5 },
  { letter: 'B', upTo: 10 },
  { letter: 'C', upTo: 20 },
  { letter: 'D', upTo: 50 },
  { letter: 'E', upTo: Infinity },
]);
const LETTER_BY_SONAR_VALUE = Object.freeze({ 1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E' });

export function readMeasures(file) {
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  const component = raw.component;
  if (!component?.measures) throw new Error(`${file}: no component.measures — not an api/measures/component response`);
  const value = key => {
    const m = component.measures.find(x => x.metric === key);
    if (!m) throw new Error(`${file}: metric "${key}" is missing`);
    return Number(m.value);
  };
  return { key: component.key, name: component.name, ncloc: value('ncloc'), sqaleIndex: value('sqale_index'), sqaleRating: value('sqale_rating') };
}

export const ratingFor = tddPercent => RATING_SCALE.find(r => tddPercent <= r.upTo).letter;

export function audit({ ncloc, sqaleIndex, sqaleRating }) {
  const debtHours = sqaleIndex / MINUTES_PER_HOUR;
  const debtDays = debtHours / HOURS_PER_DAY;
  const rebuildHours = (ncloc * MINUTES_PER_LOC) / MINUTES_PER_HOUR;
  const tdd = (debtHours / rebuildHours) * 100;
  const computed = ratingFor(tdd);
  const cloud = LETTER_BY_SONAR_VALUE[Math.round(sqaleRating)];
  return { debtHours, debtDays, rebuildHours, tdd, computed, cloud, match: computed === cloud };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const args = process.argv.slice(2);
  const file = args.find(a => !a.startsWith('--')) ?? 'reports/economics/report.json';
  const m = readMeasures(file);
  const r = audit(m);
  const n = (x, d = 2) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

  console.log(`SQALE AUDIT LEDGER — ${m.key}  (${file})`);
  console.log('─'.repeat(64));
  const row = (label, value, note = '') => console.log(`${label.padEnd(30)}${String(value).padStart(14)}   ${note}`);
  row('ncloc', n(m.ncloc, 0));
  row('sqale_index, min', n(m.sqaleIndex, 0));
  row('debt, person-hours', n(r.debtHours), `= ${m.sqaleIndex} / 60`);
  row('debt, person-days (8 h)', n(r.debtDays), '= hours / 8');
  row('rebuild cost, hours', n(r.rebuildHours, 1), '= ncloc * 30 / 60');
  row('TDD, %', r.tdd.toFixed(3), '= debt h / rebuild h * 100');
  row('rating by TDD', r.computed, '(A <= 5 %, B <= 10 %, C <= 20 %)');
  row('sqale_rating (cloud)', `${m.sqaleRating.toFixed(1)} -> ${r.cloud}`);
  row('verification', r.match ? 'MATCH' : 'MISMATCH');

  const out = args[args.indexOf('--json') + 1];
  if (args.includes('--json') && out) writeFileSync(out, JSON.stringify({ project: m, audit: r }, null, 2));
  process.exit(r.match ? 0 : 1);
}
