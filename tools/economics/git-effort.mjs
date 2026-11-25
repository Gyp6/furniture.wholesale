#!/usr/bin/env node
// Lab 9, task 3 — retrospective effort of a sub-module from its Git history (session model of `git-hours`).
//
// Commits of one author closer than MAX_GAP hours belong to one working session.
// session hours = last commit − first commit + FIRST_COMMIT_HOURS (work done before the first commit).
// Effort = sum of all sessions of all human authors. Bot / AI-agent commits are not human effort and are skipped.
//
// Usage:
//   node tools/economics/git-effort.mjs --repo lab9/gauzy \
//        --path packages/core/src/lib/payment --path packages/core/src/payment --path apps/api/src/app/payment \
//        [--rev 5d4107183b] [--max-gap 2] [--first-commit 2] [--json reports/economics/payment-effort.json]
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const all = name => args.flatMap((a, i) => (a === name ? [args[i + 1]] : []));
const one = (name, fallback) => all(name)[0] ?? fallback;

const repo = one('--repo', '.');
const rev = one('--rev', 'HEAD');
const paths = all('--path');
const MAX_GAP = Number(one('--max-gap', 2)) * 3600;
const FIRST_COMMIT_HOURS = Number(one('--first-commit', 2));
if (!paths.length) throw new Error('at least one --path is required');

// One person, several spellings in the history (git .mailmap equivalent).
const ALIASES = Object.freeze({
  'RAHUL RATHORE': 'Rahul Rathore',
  'Rahul R.': 'Rahul Rathore',
  'Rahul R': 'Rahul Rathore',
  'Ruslan K': 'Ruslan Konviser',
  pooja: 'Pooja',
});
const isMachine = name => /\[bot\]|^claude$|ever works ai|dependabot|renovate/i.test(name);

const log = execFileSync('git', ['-C', repo, 'log', '--no-merges', '--format=%h|%at|%an', rev, '--', ...paths], {
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
});

const byAuthor = new Map();
let machine = 0;
const commits = log.trim().split('\n').filter(Boolean).map(line => {
  const [hash, at, rawName] = line.split('|');
  return { hash, at: Number(at), author: ALIASES[rawName] ?? rawName };
});
for (const c of commits) {
  if (isMachine(c.author)) { machine++; continue; }
  if (!byAuthor.has(c.author)) byAuthor.set(c.author, []);
  byAuthor.get(c.author).push(c.at);
}

const authors = [...byAuthor].map(([author, stamps]) => {
  stamps.sort((a, b) => a - b);
  let hours = 0;
  let sessions = 0;
  let start = stamps[0];
  let prev = stamps[0];
  for (const t of stamps.slice(1)) {
    if (t - prev <= MAX_GAP) { prev = t; continue; }
    hours += (prev - start) / 3600 + FIRST_COMMIT_HOURS;
    sessions++;
    start = prev = t;
  }
  hours += (prev - start) / 3600 + FIRST_COMMIT_HOURS;
  sessions++;
  return { author, commits: stamps.length, sessions, hours: Math.round(hours * 10) / 10 };
}).sort((a, b) => b.hours - a.hours);

const total = Math.round(authors.reduce((s, a) => s + a.hours, 0) * 10) / 10;
const dates = commits.map(c => c.at).sort((a, b) => a - b);
const day = t => new Date(t * 1000).toISOString().slice(0, 10);

console.log(`git effort — ${repo}@${rev}  paths: ${paths.join(', ')}`);
console.log(`model: session gap <= ${MAX_GAP / 3600} h, +${FIRST_COMMIT_HOURS} h per session start`);
console.log('author'.padEnd(22) + 'commits'.padStart(8) + 'sessions'.padStart(10) + 'hours'.padStart(9));
for (const a of authors) console.log(a.author.padEnd(22) + String(a.commits).padStart(8) + String(a.sessions).padStart(10) + a.hours.toFixed(1).padStart(9));
console.log('-'.repeat(49));
console.log(`human commits ${commits.length - machine} | bot/AI commits skipped ${machine} | authors ${authors.length}`);
console.log(`history ${day(dates[0])} .. ${day(dates.at(-1))}`);
console.log(`EFFORT = ${total} person-hours`);

const out = one('--json');
if (out) {
  writeFileSync(out, JSON.stringify({ repo, rev, paths, model: { maxGapHours: MAX_GAP / 3600, firstCommitHours: FIRST_COMMIT_HOURS },
    commits: commits.length, skippedMachineCommits: machine, from: day(dates[0]), to: day(dates.at(-1)), authors, totalHours: total }, null, 2));
  console.log(`json -> ${out}`);
}
