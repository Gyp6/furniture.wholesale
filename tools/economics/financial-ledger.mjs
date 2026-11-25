#!/usr/bin/env node
// Lab 9, task 2 — Software Economics simulator: debt principal, Cost of Delay, discounted NPV.
//
// Input : SonarQube Cloud api/measures/component response (sqale_index, ncloc)
//         + environment variables HOURLY_RATE ($35–50), OVERLOAD_COEFF (1.3), DISCOUNT_RATE (0.01 / month)
// Output: FINANCIAL_LEDGER.md in the repository root (or --out <file>)
//
//   Principal      = sqale_index / 60 * HOURLY_RATE * OVERLOAD_COEFF        (FAIL state: fix everything now)
//   Cost of Delay  = ncloc / 100 * HOURLY_RATE                              (1 h lost per 100 LOC per month)
//   NPV_t          = sum_{k=1..t} CoD / (1 + DISCOUNT_RATE)^k - Principal   (PASS state: 6 months after refactoring)
//   Payback        = first month t with NPV_t > 0;  Quality Gate PASS if it happens within the horizon
//
// Usage:
//   $env:HOURLY_RATE=40; $env:OVERLOAD_COEFF=1.3; $env:DISCOUNT_RATE=0.01
//   node tools/economics/financial-ledger.mjs reports/economics/report.json [--out FINANCIAL_LEDGER.md] [--months 6]
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { audit, readMeasures } from './sqale-audit.mjs';

const MINUTES_PER_HOUR = 60;
const LOC_PER_LOST_HOUR = 100;

function envNumber(name, { min, max }) {
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === '') throw new Error(`environment variable ${name} is not set`);
  const value = Number(raw.replace(',', '.'));
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new Error(`${name}=${raw} is out of range [${min}; ${max}]`);
  }
  return value;
}

export function readConfig() {
  return {
    hourlyRate: envNumber('HOURLY_RATE', { min: 35, max: 50 }),
    overloadCoeff: envNumber('OVERLOAD_COEFF', { min: 1, max: 3 }),
    discountRate: envNumber('DISCOUNT_RATE', { min: 0, max: 1 }),
  };
}

export function simulate({ ncloc, sqaleIndex }, { hourlyRate, overloadCoeff, discountRate }, months = 6) {
  const principal = (sqaleIndex / MINUTES_PER_HOUR) * hourlyRate * overloadCoeff;
  const costOfDelay = (ncloc / LOC_PER_LOST_HOUR) * hourlyRate;

  const flows = [];
  let discountedSum = 0;
  let paybackMonth = null;
  for (let t = 1; t <= months; t++) {
    const factor = 1 / (1 + discountRate) ** t;
    const presentValue = costOfDelay * factor;
    discountedSum += presentValue;
    const npv = discountedSum - principal;
    if (npv > 0 && paybackMonth === null) paybackMonth = t;
    flows.push({ month: t, factor, presentValue, npv });
  }
  return { principal, costOfDelay, flows, paybackMonth, gate: paybackMonth === null ? 'FAIL' : 'PASS' };
}

export function exactPayback({ principal, flows }) {
  let before = -principal;
  for (const f of flows) {
    if (f.npv > 0) return f.month - 1 + -before / f.presentValue;
    before = f.npv;
  }
  return null;
}

const usd = x => `${x < 0 ? '−' : ''}$${Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function renderLedger(project, sqale, config, result, source) {
  const rows = result.flows
    .map(f => `| ${f.month} | ${f.factor.toFixed(4)} | ${usd(f.presentValue)} | ${usd(f.npv)} | ${f.npv > 0 ? '✅ у плюсі' : '⏳ окупається'} |`)
    .join('\n');
  const verdict = result.paybackMonth
    ? `Точка виходу в нуль: інвестиції в рефакторинг окупаються на **${result.paybackMonth}-му місяці** розробки ` +
      `(NPV₆ = ${usd(result.flows.at(-1).npv)}). Точніше, з лінійною інтерполяцією всередині місяця — через ` +
      `${exactPayback(result).toFixed(2)} міс.`
    : `Окупність на горизонті ${result.flows.length} міс. **не досягнута** (NPV₆ = ${usd(result.flows.at(-1).npv)}).`;
  const gate = result.gate === 'PASS'
    ? '## 5. СТАТУС ВОРІТ ЯКОСТІ (Quality Gate): ✅ PASS\n\nNPV вийшов у плюс на дистанції 6 місяців — рефакторинг економічно виправданий.'
    : '## 5. СТАТУС ВОРІТ ЯКОСТІ (Quality Gate): ❌ FAIL\n\n> ⚠️ **Архітектурне попередження:** тіло боргу перевищує дисконтовані збитки від бездіяльності за 6 місяців. ' +
      'Повний рефакторинг не окупиться — потрібне поетапне погашення боргу (спершу hotspot-модулі) або перегляд архітектури.';

  return `# SOFTWARE ECONOMICS & FINANCIAL QUALITY LEDGER

> Згенеровано автоматично: \`node tools/economics/financial-ledger.mjs ${source}\` · ${new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC

## 1. Вхідні параметри аудиту (System Baseline)

| Параметр | Значення |
|---|---|
| Проєкт (SonarQube Cloud key) | \`${project.key}\` |
| Масштаб системи (ncloc) | ${project.ncloc.toLocaleString('en-US')} |
| Початковий технічний борг (sqale_index) | ${project.sqaleIndex.toLocaleString('en-US')} хв = ${sqale.debtHours.toFixed(2)} люд.-год = ${sqale.debtDays.toFixed(2)} люд.-днів |
| TDD / рейтинг | ${sqale.tdd.toFixed(3)} % / ${sqale.computed} (хмара: ${sqale.cloud}) |
| HOURLY_RATE | $${config.hourlyRate}/год |
| OVERLOAD_COEFF | ${config.overloadCoeff} |
| DISCOUNT_RATE | ${config.discountRate} / міс. |

## 2. Капіталізація інвестиційних маркерів

| Маркер | Формула | Значення |
|---|---|---:|
| Тіло боргу (вартість рефакторингу) | sqale_index / 60 × HOURLY_RATE × OVERLOAD_COEFF | **${usd(result.principal)}** |
| Щомісячні збитки від бездіяльності (Cost of Delay) | ncloc / 100 × HOURLY_RATE | **${usd(result.costOfDelay)}** /міс. |

## 3. Динаміка окупності інвестицій у часі (${result.flows.length} ітерацій розробки)

| Місяць t | Коефіцієнт дисконтування 1/(1+r)^t | Щомісячний прибуток (PV of CoD) | Кумулятивний NPV_t | Стан |
|---:|---:|---:|---:|---|
${rows}

## 4. Фінальний інженерно-економічний вердикт

${verdict}

${gate}
`;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  try {
    const args = process.argv.slice(2);
    const opt = name => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
    const source = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--')) ?? 'reports/economics/report.json';
    const out = resolve(opt('--out') ?? 'FINANCIAL_LEDGER.md');
    const months = Number(opt('--months') ?? 6);

    const project = readMeasures(source);
    const config = readConfig();
    const sqale = audit(project);
    const result = simulate(project, config, months);

    console.log(`[ledger] ${project.key}: ncloc ${project.ncloc.toLocaleString('en-US')}, sqale_index ${project.sqaleIndex.toLocaleString('en-US')} min`);
    console.log(`[ledger] HOURLY_RATE=$${config.hourlyRate}  OVERLOAD_COEFF=${config.overloadCoeff}  DISCOUNT_RATE=${config.discountRate}`);
    console.log(`[ledger] Principal ${usd(result.principal)} | Cost of Delay ${usd(result.costOfDelay)}/month`);
    console.log(' month  discount   PV of CoD           NPV');
    for (const f of result.flows) {
      console.log(`${String(f.month).padStart(6)}  ${f.factor.toFixed(4)}  ${usd(f.presentValue).padStart(14)}  ${usd(f.npv).padStart(14)}${f.month === result.paybackMonth ? '  <- payback' : ''}`);
    }
    writeFileSync(out, renderLedger(project, sqale, config, result, source), 'utf8');
    console.log(`[ledger] Quality Gate: ${result.gate}${result.paybackMonth ? ` (payback month ${result.paybackMonth})` : ' — debt too large for a 6-month horizon'}`);
    console.log(`[ledger] ✔ Financial ledger created: ${out}`);
    process.exit(result.gate === 'PASS' ? 0 : 2);
  } catch (error) {
    console.error(`[ledger] ✖ ${error.message}`);
    process.exit(1);
  }
}
