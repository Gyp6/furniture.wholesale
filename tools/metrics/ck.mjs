#!/usr/bin/env node
/**
 * Lab 8 — CK (Chidamber & Kemerer), Lorenz-Kidd and MOOD (Abreu) metrics for TypeScript.
 *
 * SonarQube's TypeScript analyzer does not compute CK metrics
 * (api/metrics/search has no coupling_between_objects / lcom4 / dit), so this
 * script derives them from the TypeScript AST (the compiler that ships with
 * the server) and writes JSON in the same shape as api/measures/component.
 *
 *   node tools/metrics/ck.mjs                                  # all classes of server/src
 *   node tools/metrics/ck.mjs --class OrderService             # one class
 *   node tools/metrics/ck.mjs --json lab8/results/ck.json --graph OrderService
 *
 * Definitions (per class):
 *   WMC   Σ cyclomatic complexity of its methods (1 + if/?:/case/loops/catch/&&/||/??)
 *   CBO   distinct OTHER components the class uses: imported symbols (a namespace import
 *         counts once) and same-file classes/interfaces/enums referenced in the class body,
 *         signatures and heritage (decorator-only references are not counted)
 *   RFC   methods + distinct methods/functions it calls
 *   LCOM4 connected components of the method graph (edge = shared field or this.call)
 *   LCOM  Henderson-Sellers, normalised 0..1: (avg μ(A) − m) / (1 − m)
 *   DIT   1 + number of `extends` levels (a class with no base class has DIT 1)
 *   NOC   direct subclasses;  PIM public methods incl. inherited;  NOO overridden methods
 * Project (MOOD):  MHF/AHF = hidden methods/attributes ÷ all;  COF = coupled class pairs ÷ (TC² − TC)
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(path.resolve('server/package.json'));
const ts = require('typescript');

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
};
const ROOTS = (opt('--roots', 'server/src')).split(',');
const ONLY = opt('--class', null);
const FILES = opt('--files', null)?.split(',');
const JSON_OUT = opt('--json', null);
const GRAPH = opt('--graph', null);

const SKIP = /(\.spec|\.test|\.d|\.e2e-spec|\.goodhart)\.ts$|\/generated\/|node_modules/;
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name).split(path.sep).join('/');
    if (e.isDirectory()) walk(p, out);
    else if (p.endsWith('.ts') && !SKIP.test(p)) out.push(p);
  }
  return out;
}

const isHidden = mods =>
  !!mods?.some(m => m.kind === ts.SyntaxKind.PrivateKeyword || m.kind === ts.SyntaxKind.ProtectedKeyword);
const hasMod = (node, kind) => !!ts.getModifiers?.(node)?.some(m => m.kind === kind);
const nameOf = n => (n?.name && (ts.isIdentifier(n.name) || ts.isPrivateIdentifier(n.name) || ts.isStringLiteral(n.name)) ? n.name.text : undefined);

function cyclomatic(node) {
  let cc = 1;
  const visit = n => {
    switch (n.kind) {
      case ts.SyntaxKind.IfStatement:
      case ts.SyntaxKind.ConditionalExpression:
      case ts.SyntaxKind.CaseClause:
      case ts.SyntaxKind.ForStatement:
      case ts.SyntaxKind.ForInStatement:
      case ts.SyntaxKind.ForOfStatement:
      case ts.SyntaxKind.WhileStatement:
      case ts.SyntaxKind.DoStatement:
      case ts.SyntaxKind.CatchClause:
        cc++;
        break;
      case ts.SyntaxKind.BinaryExpression: {
        const k = n.operatorToken.kind;
        if (k === ts.SyntaxKind.AmpersandAmpersandToken || k === ts.SyntaxKind.BarBarToken || k === ts.SyntaxKind.QuestionQuestionToken) cc++;
        break;
      }
    }
    ts.forEachChild(n, visit);
  };
  ts.forEachChild(node, visit);
  return cc;
}

/** this.x usages and this.m() calls inside a member. */
function thisUsage(node) {
  const fields = new Set();
  const calls = new Set();
  const visit = n => {
    if (ts.isPropertyAccessExpression(n) && n.expression.kind === ts.SyntaxKind.ThisKeyword) {
      const name = n.name.text;
      if (ts.isCallExpression(n.parent) && n.parent.expression === n) calls.add(name);
      else fields.add(name);
    }
    ts.forEachChild(n, visit);
  };
  ts.forEachChild(node, visit);
  return { fields, calls };
}

/** names of calls made (receiver.method or fn) — for RFC. */
function calledNames(node) {
  const out = new Set();
  const visit = n => {
    if (ts.isCallExpression(n)) out.add(n.expression.getText().replace(/\s+/g, '').replace(/^this\./, 'this.').slice(0, 80));
    ts.forEachChild(n, visit);
  };
  ts.forEachChild(node, visit);
  return out;
}

/** identifiers referenced in node, ignoring decorators. */
function referencedNames(node) {
  const out = new Set();
  const visit = n => {
    if (ts.isDecorator(n)) return;
    if (ts.isIdentifier(n)) out.add(n.text);
    ts.forEachChild(n, visit);
  };
  visit(node);
  return out;
}

const classes = [];
const index = new Map(); // class name -> record
const files = FILES ?? ROOTS.flatMap(r => walk(r));

for (const file of files) {
  const src = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const imported = new Set();
  const localTypes = new Set();
  for (const st of src.statements) {
    if (ts.isImportDeclaration(st) && st.importClause) {
      const c = st.importClause;
      if (c.name) imported.add(c.name.text);
      if (c.namedBindings && ts.isNamedImports(c.namedBindings)) c.namedBindings.elements.forEach(e => imported.add(e.name.text));
      if (c.namedBindings && ts.isNamespaceImport(c.namedBindings)) imported.add(c.namedBindings.name.text);
    }
    // type aliases are names for existing types, not components: their parts are counted via imports
    if ((ts.isClassDeclaration(st) || ts.isInterfaceDeclaration(st) || ts.isEnumDeclaration(st)) && st.name) localTypes.add(st.name.text);
  }

  const visitClasses = n => {
    if (ts.isClassDeclaration(n) && n.name) {
      const cls = { name: n.name.text, file, line: src.getLineAndCharacterOfPosition(n.getStart()).line + 1 };
      const ext = n.heritageClauses?.find(h => h.token === ts.SyntaxKind.ExtendsKeyword)?.types[0];
      cls.base = ext ? ext.expression.getText() : null;
      cls.implements = (n.heritageClauses?.find(h => h.token === ts.SyntaxKind.ImplementsKeyword)?.types ?? []).map(t => t.expression.getText());
      const methods = [];
      const attrs = [];
      for (const m of n.members) {
        const mods = ts.getModifiers?.(m);
        const hidden = isHidden(mods) || (m.name && ts.isPrivateIdentifier(m.name));
        if (ts.isConstructorDeclaration(m)) {
          methods.push({ name: 'constructor', node: m, hidden: false, ctor: true });
          for (const p of m.parameters) if (ts.getModifiers?.(p)?.length && ts.isIdentifier(p.name)) attrs.push({ name: p.name.text, hidden: isHidden(ts.getModifiers(p)) });
        } else if (ts.isMethodDeclaration(m) || ts.isGetAccessor(m) || ts.isSetAccessor(m)) {
          methods.push({ name: nameOf(m), node: m, hidden, static: hasMod(m, ts.SyntaxKind.StaticKeyword) });
        } else if (ts.isPropertyDeclaration(m)) {
          const fn = m.initializer && (ts.isArrowFunction(m.initializer) || ts.isFunctionExpression(m.initializer));
          if (fn) methods.push({ name: nameOf(m), node: m.initializer, hidden, static: hasMod(m, ts.SyntaxKind.StaticKeyword) });
          else attrs.push({ name: nameOf(m), hidden });
        }
      }
      const attrNames = new Set(attrs.map(a => a.name));
      const methodNames = new Set(methods.map(m => m.name));
      for (const m of methods) {
        m.cc = cyclomatic(m.node);
        const u = thisUsage(m.node);
        m.fields = [...u.fields].filter(f => attrNames.has(f));
        m.calls = [...u.calls].filter(c => methodNames.has(c));
      }
      // coupling: imported or same-file type names used anywhere in the class (no decorators)
      const refs = referencedNames(n);
      cls.coupledTo = [...refs].filter(r => r !== cls.name && (imported.has(r) || localTypes.has(r))).sort();
      cls.methods = methods;
      cls.attrs = attrs;
      const calls = new Set();
      methods.forEach(m => calledNames(m.node).forEach(c => calls.add(c)));
      cls.rfc = methods.length + calls.size;
      classes.push(cls);
      index.set(cls.name, cls);
    }
    ts.forEachChild(n, visitClasses);
  };
  visitClasses(src);
}

function lcom(cls) {
  const ms = cls.methods.filter(m => !m.ctor && !m.static);
  // LCOM4
  const parent = new Map(ms.map(m => [m.name, m.name]));
  const find = x => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x)));
  const union = (a, b) => parent.set(find(a), find(b));
  for (let i = 0; i < ms.length; i++)
    for (let j = i + 1; j < ms.length; j++)
      if (ms[i].fields.some(f => ms[j].fields.includes(f)) || ms[i].calls.includes(ms[j].name) || ms[j].calls.includes(ms[i].name)) union(ms[i].name, ms[j].name);
  const lcom4 = new Set(ms.map(m => find(m.name))).size;
  // Henderson-Sellers
  const attrs = cls.attrs.map(a => a.name);
  const m = ms.length;
  let hs = 0;
  if (m > 1 && attrs.length) {
    const avg = attrs.reduce((s, a) => s + ms.filter(x => x.fields.includes(a)).length, 0) / attrs.length;
    hs = (avg - m) / (1 - m);
  }
  return { lcom4, lcomHS: Math.round(hs * 100) / 100 };
}

function chain(cls) {
  const out = [];
  let base = cls.base;
  while (base) {
    out.push(base);
    base = index.get(base)?.base ?? null;
  }
  return out;
}

const rows = classes.map(cls => {
  const anc = chain(cls);
  const inherited = new Set(anc.flatMap(b => (index.get(b)?.methods ?? []).filter(m => !m.hidden && !m.ctor).map(m => m.name)));
  const own = cls.methods.filter(m => !m.ctor).map(m => m.name);
  const overridden = own.filter(n => inherited.has(n));
  const pim = new Set([...inherited, ...cls.methods.filter(m => !m.hidden && !m.ctor).map(m => m.name)]).size;
  const { lcom4, lcomHS } = lcom(cls);
  return {
    class: cls.name,
    file: cls.file,
    line: cls.line,
    WMC: cls.methods.reduce((s, m) => s + m.cc, 0),
    CBO: cls.coupledTo.length,
    RFC: cls.rfc,
    LCOM4: lcom4,
    LCOM: lcomHS,
    DIT: 1 + anc.length,
    NOC: classes.filter(c => c.base === cls.name).length,
    NOM: cls.methods.filter(m => !m.ctor).length,
    PIM: pim,
    NOO: overridden.length,
    NMA: own.length - overridden.length,
    ancestors: anc,
    overridden,
    coupledTo: cls.coupledTo,
    methods: cls.methods.map(m => ({ name: m.name, cc: m.cc, hidden: m.hidden, fields: m.fields })),
  };
});

// MOOD over project classes
const allM = classes.flatMap(c => c.methods.filter(m => !m.ctor));
const allA = classes.flatMap(c => c.attrs);
const names = new Set(classes.map(c => c.name));
const pairs = classes.reduce((s, c) => s + c.coupledTo.filter(t => names.has(t) && t !== c.base).length, 0);
const TC = classes.length;
const mood = {
  classes: TC,
  MHF: Math.round((allM.filter(m => m.hidden).length / allM.length) * 1000) / 10,
  AHF: Math.round((allA.filter(a => a.hidden).length / allA.length) * 1000) / 10,
  COF: Math.round((pairs / (TC * TC - TC)) * 10000) / 100,
  methods: allM.length,
  attributes: allA.length,
  coupledPairs: pairs,
};

const shown = ONLY ? rows.filter(r => ONLY.split(',').includes(r.class)) : [...rows].sort((a, b) => b.CBO - a.CBO).slice(0, 15);
const pad = (s, n) => String(s).padStart(n);
console.log(`CK metrics (TypeScript AST, ${files.length} files, ${TC} classes)`);
console.log('class'.padEnd(34) + ['WMC', 'CBO', 'RFC', 'LCOM4', 'LCOM', 'DIT', 'NOC', 'PIM', 'NOO'].map(h => pad(h, 6)).join(''));
for (const r of shown)
  console.log(r.class.padEnd(34) + [r.WMC, r.CBO, r.RFC, r.LCOM4, r.LCOM, r.DIT, r.NOC, r.PIM, r.NOO].map(v => pad(v, 6)).join(''));
console.log(`\nMOOD: MHF ${mood.MHF} %  AHF ${mood.AHF} %  COF ${mood.COF} %  (classes ${TC}, coupled pairs ${pairs})`);

if (GRAPH) {
  const r = rows.find(x => x.class === GRAPH);
  if (r) {
    const id = s => s.replace(/[^A-Za-z0-9]/g, '_');
    const lines = ['flowchart LR', `  ${id(r.class)}(["${r.class}<br/>CBO ${r.CBO} · LCOM ${r.LCOM}"])`];
    for (const t of r.coupledTo) lines.push(`  ${id(r.class)} --> ${id(t)}["${t}"]`);
    lines.push(`  classDef god fill:#ff5c8a,stroke:#b4322c,color:#fff`, `  class ${id(r.class)} god`);
    const out = (JSON_OUT ? path.dirname(JSON_OUT) : '.') + `/${GRAPH}.coupling.mmd`;
    fs.writeFileSync(out, lines.join('\n') + '\n');
    console.log(`graph -> ${out}`);
  }
}

if (JSON_OUT) {
  fs.mkdirSync(path.dirname(JSON_OUT), { recursive: true });
  const component = c => ({ key: `ck:${c.file}#${c.class}`, measures: ['WMC', 'CBO', 'RFC', 'LCOM4', 'LCOM', 'DIT', 'NOC', 'PIM', 'NOO'].map(k => ({ metric: k, value: String(c[k]) })) });
  fs.writeFileSync(JSON_OUT, JSON.stringify({ generatedBy: `tools/metrics/ck.mjs (typescript ${ts.version})`, mood, components: (ONLY ? shown : rows).map(component), classes: ONLY ? shown : rows }, null, 1));
  console.log(`json -> ${JSON_OUT}`);
}
