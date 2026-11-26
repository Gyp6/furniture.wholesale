// Lab 10 — shared helpers for the documentation audit (Git CLI metrics + structure drift).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const DAY = 86_400_000;

/** Every git call is recorded, so the report can show the exact CLI commands behind each number. */
export const cliLog = [];
export function git(args, { log = true } = {}) {
  let out = '';
  try {
    out = execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
  } catch (e) {
    out = (e.stdout ?? '').toString().trim();
  }
  if (log) cliLog.push({ cmd: `git ${args.map(a => (/[\s|*]/.test(a) ? `"${a}"` : a)).join(' ')}`, out });
  return out;
}
export function isAncestor(a, b) {
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', a, b]);
    return true;
  } catch {
    return false;
  }
}
export const lines = s => (s ? s.split('\n').filter(Boolean) : []);
export const days = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / DAY);
export const read = p => (existsSync(p) ? readFileSync(p, 'utf8') : '');

export function walk(dir, filter) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap(name => {
    const p = join(dir, name).replace(/\\/g, '/');
    if (name === 'node_modules' || name === 'dist') return [];
    return statSync(p).isDirectory() ? walk(p, filter) : filter(p) ? [p] : [];
  });
}

// ---------------------------------------------------------------- API routes from NestJS controllers
const METHOD = /@(Get|Post|Patch|Put|Delete)\(\s*(?:'([^']*)')?\s*\)/;
const CONTROLLER = /@Controller\(\s*(?:'([^']*)')?\s*\)/;

/** Returns [{ method, path, public, file }], path like /api/v1/products/{id}. */
export function extractRoutes(root = 'server/src') {
  const routes = [];
  for (const file of walk(root, p => p.endsWith('.controller.ts'))) {
    const src = readFileSync(file, 'utf8').split('\n');
    let base = '';
    let pending = null;
    let isPublic = false;
    let classPublic = false;
    let inClass = false;
    for (const line of src) {
      if (/export class /.test(line)) inClass = true;
      if (!inClass && /@AllowAnonymous\(\)/.test(line)) classPublic = true;
      const c = line.match(CONTROLLER);
      if (c) { base = c[1] ?? ''; continue; }
      const m = line.match(METHOD);
      if (m) { pending = { method: m[1].toUpperCase(), sub: m[2] ?? '' }; isPublic = false; continue; }
      if (pending && /@AllowAnonymous\(\)/.test(line)) isPublic = true;
      if (pending && /^\s*(async\s+)?\w+\s*\(/.test(line) && !/^\s*@/.test(line)) {
        const path = ['/api/v1', base, pending.sub].filter(Boolean).join('/').replace(/\/+/g, '/').replace(/:(\w+)/g, '{$1}');
        routes.push({ method: pending.method, path: path.replace(/\/$/, '') || '/api/v1', public: isPublic || classPublic, file });
        pending = null;
      }
    }
  }
  return routes.sort((a, b) => a.path.localeCompare(b.path) || a.method.localeCompare(b.method));
}

/** A route counts as documented when "METHOD" and its path (with :id or {id}) appear on one line. */
export function documentedIn(text, route) {
  const variants = [route.path, route.path.replace(/\{(\w+)\}/g, ':$1')];
  return text.split('\n').some(l => l.includes(route.method) && variants.some(v => l.includes(`\`${v}\``) || l.includes(` ${v} `) || l.endsWith(v)));
}

// ---------------------------------------------------------------- docker compose: services + depends_on
export function composeServices(file) {
  const src = read(file).split('\n');
  const services = {};
  let inServices = false;
  let current = null;
  let inDeps = false;
  for (const raw of src) {
    const line = raw.replace(/\s+#.*$/, '');
    if (/^services:\s*$/.test(line)) { inServices = true; continue; }
    if (/^\S/.test(line)) { inServices = false; continue; }
    if (!inServices) continue;
    const svc = line.match(/^ {2}([\w-]+):\s*$/);
    if (svc) { current = svc[1]; services[current] = []; inDeps = false; continue; }
    if (!current) continue;
    if (/^ {4}depends_on:\s*$/.test(line)) { inDeps = true; continue; }
    if (/^ {4}\S/.test(line)) { inDeps = false; continue; }
    if (inDeps) {
      const item = line.match(/^ {6}-\s*([\w-]+)\s*$/) ?? line.match(/^ {6}([\w-]+):\s*$/);
      if (item) services[current].push(item[1]);
    }
  }
  return services;
}

/** Topological start order (dependencies first; ties in file order). */
export function startupOrder(services) {
  const order = [];
  const seen = new Set();
  const visit = s => {
    if (seen.has(s)) return;
    seen.add(s);
    (services[s] ?? []).forEach(visit);
    order.push(s);
  };
  Object.keys(services).forEach(visit);
  return order;
}

// ---------------------------------------------------------------- front matter passport (lab 11)
/** Minimal YAML front matter reader: `key: value` and `key: [a, b]` (enough for page passports). */
export function frontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([\w-]+):\s*(.*?)\s*(#.*)?$/);
    if (!kv) continue;
    let value = kv[2].replace(/^"(.*)"$/, '$1');
    if (/^\[.*\]$/.test(value)) value = value.slice(1, -1).split(',').map(x => x.trim()).filter(Boolean);
    meta[kv[1]] = value;
  }
  return meta;
}
export const PAGE_STATUSES = Object.freeze(['draft', 'in-review', 'published', 'deprecated']);
export const docPages = () => walk('docs', p => p.endsWith('.md')).sort();
