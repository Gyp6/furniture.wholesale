#!/usr/bin/env node
// Lab 10 — Bus Factor per component from Git history (handover package).
//
//   knowledge share of an author = his commits to the component / all commits to the component
//   bus factor = the smallest number of authors who together made > 50 % of the commits
//   risk: BF 1 and top author >= 80 % -> HIGH, BF 1 -> MEDIUM, BF >= 2 -> LOW
//
// Usage: node tools/docs/bus-factor.mjs [--json lab10/results/bus-factor.json]
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const COMPONENTS = {
  'auth (Better Auth, CASL)': ['server/src/modules/auth', 'server/src/infrastructure/casl'],
  'identity (users, companies, OTP)': ['server/src/modules/identity', 'server/src/infrastructure/otp'],
  'catalog + price list (FX)': ['server/src/modules/catalog', 'server/src/infrastructure/fx'],
  'bundle': ['server/src/modules/bundle'],
  'order': ['server/src/modules/order'],
  'infrastructure (prisma, redis, s3, mail)': ['server/src/infrastructure/prisma', 'server/src/infrastructure/redis', 'server/src/infrastructure/s3', 'server/src/infrastructure/mail'],
  'web client (Next.js)': ['client'],
  'deployment (compose, Dockerfiles, Makefile)': ['deploy', 'Makefile', 'server/Dockerfile.api', 'client/Dockerfile.web'],
  'quality tooling (metrics, hooks, economics, docs)': ['tools', 'perf', '.github/workflows'],
  'documentation (README, docs/)': ['README.md', 'docs'],
};
// one person, several Git identities
const ALIASES = { 'Yanbellq | Max': 'Max (Yanbellq)', Yanbellq: 'Max (Yanbellq)', SSophiaStep: 'Sofiia (SSophiaStep)', unknown: 'Ivan (Vabu000)', Vabu000: 'Ivan (Vabu000)', 'mariia.hutsuliak': 'Mariia (MariiaHutsuliak)', MariiaHutsuliak: 'Mariia (MariiaHutsuliak)', Maksik: 'Maksym (Maksik)' };
const isBot = name => /\[bot\]|^claude$/i.test(name);

const rows = Object.entries(COMPONENTS).map(([name, paths]) => {
  const authors = execFileSync('git', ['log', '--no-merges', '--format=%an', '--', ...paths], { encoding: 'utf8' })
    .split('\n').filter(Boolean).filter(a => !isBot(a)).map(a => ALIASES[a] ?? a);
  const counts = Object.entries(authors.reduce((m, a) => ({ ...m, [a]: (m[a] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
  const total = authors.length;
  let acc = 0;
  let bf = 0;
  for (const [, n] of counts) { acc += n; bf++; if (acc / total > 0.5) break; }
  const top = counts[0] ?? ['—', 0];
  const share = total ? top[1] / total : 0;
  const risk = !total ? 'n/a' : bf === 1 && share >= 0.8 ? 'HIGH' : bf === 1 ? 'MEDIUM' : 'LOW';
  return { name, paths, commits: total, authors: counts.length, busFactor: bf, owner: top[0], share: Math.round(share * 100), risk, counts };
});

console.log(`${'component'.padEnd(50)}${'commits'.padStart(8)}${'authors'.padStart(9)}${'BF'.padStart(4)}  ${'top author'.padEnd(24)}${'share'.padStart(6)}  risk`);
for (const r of rows) {
  console.log(`${r.name.padEnd(50)}${String(r.commits).padStart(8)}${String(r.authors).padStart(9)}${String(r.busFactor).padStart(4)}  ${r.owner.padEnd(24)}${`${r.share}%`.padStart(6)}  ${r.risk}`);
}
const spof = rows.filter(r => r.risk === 'HIGH' || r.risk === 'MEDIUM');
console.log(`\nsingle points of knowledge: ${spof.length}/${rows.length} components (bus factor 1)`);
const args = process.argv.slice(2);
if (args.includes('--json')) writeFileSync(args[args.indexOf('--json') + 1], JSON.stringify(rows, null, 2));
