#!/usr/bin/env node
// Lab 10 — Documentation Decay Audit (Lecture 8).
//
// For every artifact of docs/audit/registry.json the script takes three currency indicators from Git CLI:
//   Last Updated Age      git log -1 --format=%cs -- <doc>                    > 90 days suspicious, > 180 stale
//   Code-Doc Change Ratio git log --oneline <last-doc-commit>..HEAD -- <code>  > 20 code commits w/o doc update = drift
//   Access Evidence       git grep -l <doc> (inbound links) + git log --since="30 days ago" --grep=<doc>
// and three structure-drift checks of the architecture passport:
//   API     every API route found in the controllers is listed in docs/api/index.md (public ones marked Public)
//   ISD     every docker compose service is described in docs/architecture/isd.md and the production start order matches
//   OPENAPI every operation of the API-first contract docs/api/openapi.yaml exists in the controllers (lab 11)
// plus the page passports (front matter owner / status / review_date, lab 11).
//
// Usage: node tools/docs/doc-audit.mjs [--out docs/audit/DOC_AUDIT.md] [--json lab10/results/x.json] [--today YYYY-MM-DD]
// Exit code 0 = documentation is current (PASS), 1 = decay / drift found (FAIL).
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

import { cliLog, composeServices, days, docPages, documentedIn, extractRoutes, frontMatter, git, lines, PAGE_STATUSES, read, startupOrder, walk } from './lib.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const TODAY = opt('--today', new Date().toISOString().slice(0, 10));
const OUT = opt('--out', 'docs/audit/DOC_AUDIT.md');
const JSON_OUT = opt('--json');
const SUSPICIOUS = 90;
const STALE = 180;
const DRIFT = 20;
const PROD_COMPOSE = 'deploy/docker-compose.prod.yaml';
const COMPOSE_FILES = [PROD_COMPOSE, 'deploy/docker-compose.yaml', 'deploy/lab2/docker-compose.yaml'];

const registry = JSON.parse(read('docs/audit/registry.json'));
const head = git(['rev-parse', '--short', 'HEAD']);

const ageClass = age => (age === null ? 'n/a' : age > STALE ? 'stale' : age > SUSPICIOUS ? 'suspicious' : 'fresh');
// a file is deprecated by a banner in its first lines, a directory by a DEPRECATED.md inside it
const isDeprecated = p => existsSync(p) && (statSync(p).isDirectory() ? existsSync(`${p}/DEPRECATED.md`) : /DEPRECATED/i.test(read(p).split('\n').slice(0, 12).join('\n')));

// ---------------------------------------------------------------- 1. currency metrics per artifact
const rows = registry.documents.map(d => {
  const r = { ...d, exists: d.path ? existsSync(d.path) : null, age: null, lastUpdated: null, docCommits: null, codeTotal: null, codeSince: null, inbound: null, mentions30: null };
  if (d.kind === 'git-log') {
    const all = lines(git(['log', '--oneline']));
    const conv = all.filter(l => /^\w+ (feat|fix|docs|refactor|test|chore|ci|perf|arch|style|build)(\(|!|:)/.test(l));
    r.lastUpdated = git(['log', '-1', '--format=%cs']);
    r.docCommits = all.length;
    r.note = `${conv.length}/${all.length} комітів у форматі Conventional Commits`;
    r.mentions30 = lines(git(['log', '--oneline', '--since=30 days ago'])).length;
  } else if (d.kind === 'issue-refs') {
    const refs = lines(git(['log', '--oneline', '--grep=#[0-9]']));
    r.lastUpdated = git(['log', '-1', '--format=%cs', '--grep=#[0-9]']);
    r.docCommits = refs.length;
    r.note = `${refs.length} комітів з посиланням #N на PR / issue`;
    r.mentions30 = lines(git(['log', '--oneline', '--since=30 days ago', '--grep=#[0-9]'])).length;
  } else if (d.kind === 'comments') {
    const files = walk(d.path, p => p.endsWith('.ts') && !p.endsWith('.spec.ts'));
    const comment = files.reduce((n, f) => n + read(f).split('\n').filter(l => /^\s*(\/\/|\/\*\*?|\*)/.test(l)).length, 0);
    r.note = `${comment} рядків коментарів у ${files.length} файлах ${d.path}`;
    r.lastUpdated = git(['log', '-1', '--format=%cs', '--', d.path]);
  } else if (d.kind === 'local') {
    r.note = 'поза Git — метрики не знімаються';
  }
  if (d.path && !d.kind) {
    if (r.exists) {
      r.lastUpdated = git(['log', '-1', '--format=%cs', '--', d.path]);
      r.docCommits = lines(git(['log', '--oneline', '--', d.path])).length;
      const lastDoc = git(['log', '-1', '--format=%h', '--', d.path]);
      if (d.component?.length) {
        r.codeTotal = lines(git(['log', '--oneline', '--', ...d.component])).length;
        r.codeSince = lastDoc ? lines(git(['log', '--oneline', `${lastDoc}..HEAD`, '--', ...d.component])).length : r.codeTotal;
      }
      r.inbound = lines(git(['grep', '-l', '-F', d.path, '--', ':!docs/audit', ':!tools/docs', `:!${d.path}`])).length;
      r.mentions30 = lines(git(['log', '--oneline', '--since=30 days ago', '--fixed-strings', `--grep=${d.path}`])).length;
    } else {
      r.deleted = true;
    }
  }
  if (r.lastUpdated) r.age = days(r.lastUpdated, TODAY);
  r.ageClass = ageClass(r.age);
  // Access Evidence: inbound links + commit mentions (Git) + manual evidence of use from the auditor (registry `used`)
  r.consumer = Boolean(r.inbound || r.mentions30 || d.used);
  r.state = r.deleted ? 'deleted' : d.path && isDeprecated(d.path) ? 'deprecated' : 'active';
  const product = d.type === 'product';
  r.decay = r.state === 'active' && product && (r.ageClass === 'stale' || (r.codeSince ?? 0) > DRIFT);
  r.dead = r.state === 'active' && d.kind !== 'local' && !r.consumer;
  // «оновити» is done when the document changed on/after the audit date and no longer decays
  const updated = r.state === 'active' && !r.decay && (r.lastUpdated ?? '') >= registry.auditDate;
  const applied = { delete: r.state === 'deleted', deprecated: r.state === 'deprecated', update: updated, keep: true }[d.verdict];
  r.verdictApplied = applied;
  return r;
});

// ---------------------------------------------------------------- 2. structure drift of the passport
const routes = extractRoutes();
const checks = [];
const apiDoc = read('docs/api/index.md');
const isd = read('docs/architecture/isd.md');
{
  const missing = routes.filter(r => !documentedIn(apiDoc, r));
  checks.push({ id: 'API-ROUTES', audience: 'розробники, QA', doc: 'docs/api/index.md', ok: Boolean(apiDoc) && !missing.length,
    detail: apiDoc ? `${routes.length - missing.length}/${routes.length} маршрутів у каталозі` : 'документа немає — прогалина', missing: missing.map(r => `${r.method} ${r.path}`) });
  const pub = routes.filter(r => r.public);
  const lines_ = apiDoc.split('\n');
  const pubMissing = pub.filter(r => !lines_.some(l => documentedIn(l, r) && /Public/.test(l)));
  checks.push({ id: 'API-PUBLIC', audience: 'новачок, бізнес', doc: 'docs/api/index.md', ok: Boolean(apiDoc) && !pubMissing.length,
    detail: `${pub.length - pubMissing.length}/${pub.length} публічних маршрутів позначено Public`, missing: pubMissing.map(r => `${r.method} ${r.path}`) });
}
{
  // API-first contract (lab 11): every operation of docs/api/openapi.yaml must exist in the controllers.
  // Reads only path keys (2 spaces) and HTTP methods (4 spaces) — no YAML dependency needed.
  const spec = read('docs/api/openapi.yaml');
  const ops = [];
  let path = null;
  for (const l of spec.split(/\r?\n/)) {
    const pm = l.match(/^ {2}(\/\S*):\s*$/);
    if (pm) { path = pm[1]; continue; }
    if (/^\S/.test(l)) path = null;
    const mm = path && l.match(/^ {4}(get|post|put|patch|delete):\s*$/);
    if (mm) ops.push({ method: mm[1].toUpperCase(), path });
  }
  const missing = ops.filter(o => !routes.some(r => r.method === o.method && r.path === o.path));
  checks.push({ id: 'OPENAPI-ROUTES', audience: 'розробники, інтегратори', doc: 'docs/api/openapi.yaml', ok: Boolean(spec) && ops.length > 0 && !missing.length,
    detail: spec ? `${ops.length - missing.length}/${ops.length} операцій контракту реалізовано в контролерах` : 'контракту немає — прогалина', missing: missing.map(o => `${o.method} ${o.path}`) });
}
if (isd) {
  const services = [...new Set(COMPOSE_FILES.flatMap(f => Object.keys(composeServices(f))))];
  const missing = services.filter(s => !isd.includes(`\`${s}\``));
  // production services must be rows of the ISD §2.1 table, not just mentioned somewhere
  const prodSection = (isd.split(/^### 2\.1/m)[1] ?? '').split(/^### /m)[0];
  const prodMissing = Object.keys(composeServices(PROD_COMPOSE)).filter(s => !prodSection.includes(`| \`${s}\` |`));
  checks.push({ id: 'ISD-PROD', audience: 'DevOps', doc: 'docs/architecture/isd.md', ok: !prodMissing.length,
    detail: `${Object.keys(composeServices(PROD_COMPOSE)).length - prodMissing.length}/${Object.keys(composeServices(PROD_COMPOSE)).length} production-сервісів у таблиці §2.1`, missing: prodMissing });
  const order = startupOrder(composeServices(PROD_COMPOSE)).join(' → ');
  const declared = (isd.match(/startup-order \(prod\):\s*(.+)/) ?? [])[1]?.replace(/`/g, '').trim();
  checks.push({ id: 'ISD-SERVICES', audience: 'DevOps', doc: 'docs/architecture/isd.md', ok: !missing.length,
    detail: `${services.length - missing.length}/${services.length} сервісів compose описано`, missing });
  checks.push({ id: 'ISD-ORDER', audience: 'DevOps', doc: 'docs/architecture/isd.md', ok: declared === order,
    detail: `фактичний порядок: ${order}; в ISD: ${declared ?? '—'}`, missing: declared === order ? [] : [order] });
} else checks.push({ id: 'ISD-SERVICES', audience: 'DevOps', doc: 'docs/architecture/isd.md', ok: false, detail: 'документа немає — прогалина', missing: [] });

// ---------------------------------------------------------------- 3. page passports (front matter, lab 11)
const GENERATED = new Set([OUT, 'docs/audit/DOC_AUDIT.md']);
const regime = docPages().filter(p => !GENERATED.has(p)).map(doc => {
  const meta = frontMatter(read(doc));
  const problems = [];
  if (!meta) problems.push('немає front matter');
  else {
    for (const key of ['owner', 'status', 'review_date']) if (!meta[key]) problems.push(`немає ${key}`);
    if (meta.status && !PAGE_STATUSES.includes(meta.status)) problems.push(`status ${meta.status}?`);
    if (meta.status === 'deprecated' && !meta.replaced_by) problems.push('deprecated без replaced_by');
  }
  const overdue = Boolean(meta?.review_date) && meta.status !== 'deprecated' && meta.review_date < TODAY;
  if (overdue) problems.push(`review_date ${meta.review_date} прострочено`);
  return { doc, owner: meta?.owner ?? '—', status: meta?.status ?? '—', review: meta?.review_date ?? '—', overdue, problems, ok: !problems.length };
});
checks.push({ id: 'PASSPORT', audience: 'усі', doc: 'docs/**/*.md', ok: regime.every(r => r.ok),
  detail: `${regime.filter(r => r.ok).length}/${regime.length} сторінок з валідним паспортом і review_date у майбутньому`, missing: regime.filter(r => !r.ok).map(r => `${r.doc}: ${r.problems.join(', ')}`) });

// ---------------------------------------------------------------- verdict
const decay = rows.filter(r => r.decay);
const dead = rows.filter(r => r.dead);
const pending = rows.filter(r => !r.verdictApplied);
const drift = checks.filter(c => !c.ok);
const pass = !decay.length && !dead.length && !pending.length && !drift.length;

// ---------------------------------------------------------------- report
const AUD = { newcomer: 'новачок', developer: 'розробники', qa: 'QA', devops: 'DevOps', business: 'бізнес' };
const CAT = { technical: 'технічна', architectural: 'архітектурна', operational: 'експлуатаційна' };
const VERD = { update: 'оновити', delete: 'видалити', deprecated: 'deprecated', keep: 'залишити' };
const where = r => (r.path ? `\`${r.path}\`` : r.kind === 'git-log' ? 'git log' : r.kind === 'issue-refs' ? 'GitHub PR / #N' : 'поза репозиторієм');
const v = x => (x === null || x === undefined ? '—' : x);

const md = [];
const nextReview = new Date(Date.parse(TODAY) + 90 * 864e5).toISOString().slice(0, 10);
md.push('---', 'title: Аудит актуальності документації', 'owner: Sofiia', 'status: published', `review_date: ${nextReview}`, 'tags: [architecture, ops]', 'generated: tools/docs/doc-audit.mjs', '---', '');
md.push(`# Documentation Decay Audit — Furniture.Wholesale`, '',
  `> Згенеровано: \`node tools/docs/doc-audit.mjs\` · HEAD \`${head}\` · дата аудиту ${TODAY} · пороги: > ${SUSPICIOUS} днів підозрілий, > ${STALE} днів застарілий, > ${DRIFT} комітів коду без оновлення документа = дрейф`, '',
  `**Статус: ${pass ? '✅ PASS — документація актуальна' : '❌ FAIL — Documentation Decay'}** · decay ${decay.length} · dead ${dead.length} · вердиктів не виконано ${pending.length} · дрейф ${drift.length}`, '');

md.push('## 1. Інвентаризаційний реєстр', '', '| # | Документ | Розташування | Тип | Категорія | Аудиторія | Не покриває | Власник |', '|---:|---|---|---|---|---|---|---|');
rows.forEach((r, i) => md.push(`| ${i + 1} | ${r.title} | ${where(r)} | ${r.type === 'product' ? 'продукт' : 'процес'} | ${r.category.map(c => CAT[c]).join(', ')} | ${r.audience.map(a => AUD[a]).join(', ')} | ${r.gap.map(a => AUD[a]).join(', ')} | ${r.owner} |`));

md.push('', '## 2. Метрики актуальності (Git CLI)', '', '| # | Документ | Останнє оновлення | Вік, днів | Клас | Комітів документа | Комітів коду (усього) | Комітів коду після оновлення | Вхідні посилання | Згадки за 30 днів | Свідчення використання | Споживач |', '|---:|---|---|---:|---|---:|---:|---:|---:|---:|---|---|');
rows.forEach((r, i) => md.push(`| ${i + 1} | ${r.title}${r.note ? ` — ${r.note}` : ''} | ${v(r.lastUpdated)} | ${v(r.age)} | ${r.state === 'deleted' ? 'видалено' : r.ageClass} | ${v(r.docCommits)} | ${v(r.codeTotal)} | ${(r.codeSince ?? 0) > DRIFT ? `**${r.codeSince}**` : v(r.codeSince)} | ${v(r.inbound)} | ${v(r.mentions30)} | ${r.access} | ${r.consumer ? 'так' : '**ні**'} |`));

md.push('', '## 3. Діагноз антипатернів', '');
md.push(`**Documentation Decay** (документ продукту описує вже іншу систему: вік > ${STALE} днів або > ${DRIFT} комітів коду без оновлення): ${decay.length ? decay.map(r => `\`${r.path}\``).join(', ') : 'немає'}.`, '');
md.push(`**Dead Documentation** (документ без споживача): ${dead.length ? dead.map(r => `\`${r.path}\``).join(', ') : 'немає'}.`, '');

md.push('## 4. Структурний дрейф паспорта', '', '| Перевірка | Аудиторія | Документ | Результат | Деталі |', '|---|---|---|---|---|');
checks.forEach(c => md.push(`| ${c.id} | ${c.audience} | \`${c.doc}\` | ${c.ok ? '✅' : '❌'} | ${c.detail}${c.missing.length ? `; бракує: ${c.missing.slice(0, 8).map(m => `\`${m}\``).join(', ')}${c.missing.length > 8 ? ` … ще ${c.missing.length - 8}` : ''}` : ''} |`));

md.push('', '## 5. Паспорти сторінок (front matter)', '', '| Сторінка | Власник | Статус | review_date | Стан |', '|---|---|---|---|---|');
regime.forEach(r => md.push(`| \`${r.doc}\` | ${r.owner} | ${r.status} | ${r.review} | ${r.ok ? '✅' : `❌ ${r.problems.join(', ')}`} |`));
md.push('', '## 6. Матриця вердиктів', '', '| # | Документ | Вердикт | Обґрунтування | Виконано |', '|---:|---|---|---|---|');
rows.forEach((r, i) => md.push(`| ${i + 1} | ${r.title} | **${VERD[r.verdict]}** | ${r.reason} | ${r.verdictApplied ? '✅' : '⏳'} |`));

md.push('', '## 7. Лог команд Git CLI (перші рядки виводу)', '', '```text');
const shown = new Set();
for (const { cmd, out } of cliLog) {
  if (shown.has(cmd)) continue;
  shown.add(cmd);
  const o = lines(out);
  md.push(`$ ${cmd}`, ...(o.length ? o.slice(0, 2).map(x => `  ${x}`).concat(o.length > 2 ? [`  … (${o.length} рядків)`] : []) : ['  (порожньо)']));
}
md.push('```', '');

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, md.join('\n'), 'utf8');
if (JSON_OUT) {
  mkdirSync(dirname(JSON_OUT), { recursive: true });
  writeFileSync(JSON_OUT, JSON.stringify({ head, today: TODAY, pass, rows, checks, regime, routes: routes.length }, null, 2));
}

// ---------------------------------------------------------------- console
const pad = (s, n) => String(s).padEnd(n).slice(0, n);
console.log(`DOC AUDIT @ ${head} (${TODAY}) — ${rows.length} artifacts, ${routes.length} API routes in code`);
console.log(`${pad('document', 46)}${pad('updated', 11)}${pad('age', 5)}${pad('class', 11)}${pad('code>doc', 9)}${pad('links', 6)}${pad('state', 11)}verdict`);
for (const r of rows) {
  console.log(`${pad(r.path ?? r.title, 46)}${pad(v(r.lastUpdated), 11)}${pad(v(r.age), 5)}${pad(r.state === 'deleted' ? '-' : r.ageClass, 11)}${pad(v(r.codeSince), 9)}${pad(v(r.inbound), 6)}${pad(r.state, 11)}${VERD[r.verdict]}${r.decay ? '  DECAY' : ''}${r.dead ? '  DEAD' : ''}${r.verdictApplied ? '' : '  (pending)'}`);
}
console.log('');
for (const c of checks) console.log(`${c.ok ? 'OK  ' : 'FAIL'} ${pad(c.id, 13)} ${pad(c.audience, 16)} ${c.detail}${c.missing.length ? `\n       missing: ${c.missing.slice(0, 6).join(', ')}${c.missing.length > 6 ? ' …' : ''}` : ''}`);
console.log(`\nDocumentation Decay: ${decay.length} | Dead: ${dead.length} | verdicts pending: ${pending.length} | drift checks failed: ${drift.length}`);
console.log(`STATUS: ${pass ? 'PASS — documentation is current' : 'FAIL — documentation decay'}   report -> ${OUT}`);
process.exit(pass ? 0 : 1);
