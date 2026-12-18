#!/usr/bin/env node
// Mechanical copy lock for mockups (padroes/analise.md section 12 and padroes/copy.md).
// Scans the visible text of static/mockups/truck/**/index.html and *.js (outside _kit):
// HTML text nodes and visible attributes, and the literal parts of JS strings and templates.
//
// Usage:
//   node scripts/check-mockup-copy.mjs                 scan the working tree
//   node scripts/check-mockup-copy.mjs --ref <commit>  scan the files as committed (used by pre-push)
//   node scripts/check-mockup-copy.mjs --write-baseline
//
// Known violations in older mockups live in scripts/mockup-copy-baseline.json, so only new ones fail.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const BASE = 'static/mockups/truck';
const BASELINE = join(ROOT, 'scripts/mockup-copy-baseline.json');
const args = process.argv.slice(2);
const ref = args.includes('--ref') ? args[args.indexOf('--ref') + 1] : null;
const writeBaseline = args.includes('--write-baseline');

const GENERIC_LINKS = ['ver mais', 'ver a análise completa', 'clique aqui', 'saiba mais', 'ver detalhes'];
const SYSTEM_WORDS = ['registros', 'poucos dados', 'alta confiança'];
// Analytics shows fact and reference; the decision is the manager's (padroes/copy.md, "Analytics indica, não decide").
const VERDICT_WORDS = ['cabem', 'cabe no', 'deveria', 'deve trocar', 'precisa trocar', 'recomendamos', 'vale a pena', 'o ideal é'];
// Page title is the simple name of the indicator (padroes/analise.md, the "título de verdade" rule).
const TITLE_OPENERS = /^(o que|quem|quanto|quanta|quantos|quantas|para onde|por que|como|qual|quais|onde|quando)\b/i;
const FIRST_PERSON = /(^|[^a-zà-ú])(eu|meu|minha|meus|minhas|nós|nosso|nossa)([^a-zà-ú]|$)/i;
const PERIOD = '(?:em\\s+)?(?:janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|este mês|esse mês|o mês|este ano|o ano|esta semana|a semana|o trimestre|este trimestre|hoje|ontem)';
const VERBS = '(?:deve fechar|fechou|fecha|subiu|caiu|sobe|cai)';
const INDICATORS = ['custo', 'gasto', 'disponibilidade', 'retrabalho', 'mtbf', 'mttr', 'consumo', 'km', 'falha', 'falhas', 'parada', 'paradas', 'os', 'estoque', 'pneu', 'pneus', 'peça', 'peças', 'socorro', 'chamados', 'mão de obra', 'orçamento', 'frota', 'preventiva', 'manutenção', 'espera', 'giro', 'cobertura', 'conformidade', 'produtividade', 'horas', 'tempo', 'conciliação'];

function listFiles() {
  const rel = (p) => relative(ROOT, p);
  if (ref) {
    return execFileSync('git', ['ls-tree', '-r', '--name-only', ref, '--', BASE], { cwd: ROOT, encoding: 'utf8' })
      .split('\n').filter(isTarget);
  }
  const out = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (isTarget(rel(p))) out.push(rel(p));
    }
  };
  walk(join(ROOT, BASE));
  return out;
}
function isTarget(p) {
  return p.startsWith(BASE + '/') && !p.includes('/_kit/') && (p.endsWith('/index.html') || p.endsWith('.js'));
}
function read(p) {
  return ref ? execFileSync('git', ['show', `${ref}:${p}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }) : readFileSync(join(ROOT, p), 'utf8');
}

const lineAt = (src, i) => src.slice(0, i).split('\n').length;

// The literal chunks of every JS string and template (expressions inside ${} are walked as code).
function jsLiterals(src) {
  const out = [];
  let i = 0;
  const code = (stopAtBrace) => {
    let depth = 0;
    while (i < src.length) {
      const c = src[i];
      if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? src.length : e + 2; continue; }
      if (c === "'" || c === '"') { quoted(c); continue; }
      if (c === '`') { template(); continue; }
      if (c === '/' && isRegexStart()) { regex(); continue; }
      if (c === '{') depth++;
      if (c === '}') { if (stopAtBrace && depth === 0) { i++; return; } depth--; }
      i++;
    }
  };
  const isRegexStart = () => {
    let j = i - 1;
    while (j >= 0 && /\s/.test(src[j])) j--;
    return j < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(src[j]) || /\b(return|typeof|case)$/.test(src.slice(Math.max(0, j - 6), j + 1));
  };
  const regex = () => {
    i++;
    let cls = false;
    while (i < src.length && src[i] !== '\n') {
      const c = src[i];
      if (c === '\\') { i += 2; continue; }
      if (c === '[') cls = true; else if (c === ']') cls = false; else if (c === '/' && !cls) { i++; break; }
      i++;
    }
    while (/[a-z]/i.test(src[i] || '')) i++;
  };
  const quoted = (q) => {
    const start = ++i;
    while (i < src.length && src[i] !== q) { if (src[i] === '\\') i++; if (src[i] === '\n') break; i++; }
    out.push({ text: src.slice(start, i), at: start });
    i++;
  };
  const template = () => {
    let start = ++i;
    while (i < src.length) {
      if (src[i] === '\\') { i += 2; continue; }
      if (src[i] === '`') { out.push({ text: src.slice(start, i), at: start }); i++; return; }
      if (src[i] === '$' && src[i + 1] === '{') {
        out.push({ text: src.slice(start, i), at: start, cut: true });
        i += 2; code(true); start = i; continue;
      }
      i++;
    }
  };
  code(false);
  return out;
}

const decode = (s) => s.replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z]+;|&#\d+;/gi, ' ');
const VISIBLE_ATTRS = /\b(?:title|placeholder|aria-label|eyebrow|search|label)="([^"]*)"/g;

// Visible text pieces of an HTML-ish chunk: text between tags plus the visible attributes.
function pieces(html, at, src) {
  const out = [];
  let m;
  VISIBLE_ATTRS.lastIndex = 0;
  while ((m = VISIBLE_ATTRS.exec(html))) out.push({ text: decode(m[1]), at: at + m.index });
  const re = /(?:^|>)([^<>]+)(?=<|$)/g;
  while ((m = re.exec(html))) out.push({ text: decode(m[1]), at: at + m.index });
  return out.map((p) => ({ text: p.text.replace(/\s+/g, ' ').trim(), line: lineAt(src, p.at) })).filter((p) => p.text);
}

// A piece is screen text when it reads as words, not as code, CSS, a class list or a path.
function isProse(t) {
  if (!/[a-zà-ú]/i.test(t)) return false;
  if (/^[\w$.\-/#:?=&%]+$/.test(t)) return /[à-úÀ-Ú]/.test(t) || /^[A-ZÀ-Ú][a-zà-ú]+$/.test(t);
  if (/[{}]|=>|\bfunction\b|\.(?:js|css|png|svg|html)\b|^[.#][\w-]+|:\s*[\w#().%-]+;/.test(t)) return false;
  if (/^[a-z0-9-]+(?:\s+[a-z0-9-]+)*$/.test(t) && !/[à-ú]/.test(t) && t.split(' ').some((w) => w.includes('-'))) return false;
  return /\s/.test(t) || /[à-úÀ-Ú]/.test(t);
}

function check(text, screen) {
  const low = text.toLowerCase();
  const hits = [];
  if (/;\s/.test(text) || /;$/.test(text)) hits.push('ponto e vírgula');
  if (text.includes('—')) hits.push('travessão');
  if (screen && !/\?\s*$/.test(text)) for (const w of VERDICT_WORDS) if (new RegExp(`(^|[^a-zà-ú])${w}([^a-zà-ú]|$)`).test(low)) hits.push(`veredito "${w}" (Analytics indica, não decide: copy.md)`);
  for (const g of GENERIC_LINKS) if (new RegExp(`(^|[^a-zà-ú])${g}([^a-zà-ú]|$)`).test(low)) hits.push(`link genérico "${g}"`);
  for (const w of SYSTEM_WORDS) if (new RegExp(`(^|[^a-zà-ú])${w}([^a-zà-ú]|$)`).test(low)) hits.push(`palavra de sistema "${w}"`);
  if (/(^|[^a-zà-ú])puxad[oa]s?\b/.test(low)) hits.push('causa sem tamanho ("puxado por")');
  if (/(^|[^a-zà-ú])ritmo([^a-zà-ú]|$)/.test(low)) hits.push('"ritmo" (dizer a média e o período)');
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    const m = new RegExp(`^${PERIOD}\\b(.*?)\\b${VERBS}\\b`, 'i').exec(sentence.trim());
    if (m && !INDICATORS.some((n) => new RegExp(`(^|[^a-zà-ú])${n}([^a-zà-ú]|$)`, 'i').test(m[1]))) hits.push('número sem sujeito (período + verbo sem o indicador)');
  }
  return hits;
}

// Title and list rules read from the markup shape, so they only look at the analytics mockups.
//  - page title: <h1>…</h1> and the phone pattern D spec (pil:'…',t:'…')
//  - card and chart titles: card('…'), gc('…'), <h3>…</h3>, class="ph3">…, the phone chart and list t:'…'
//  - repeated value suffix: a template in a .map( row that renders ${value} followed by the same word on every row
// A comma between two digits is a decimal separator, not a clause break.
const HAS_COMMA = /(?<!\d),|,(?!\d)/;
function structural(src, isJs) {
  const out = [];
  const at = (i) => lineAt(src, i);
  const plain = (t) => t.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  for (const m of (isJs ? src.matchAll(/<h1\b[^>]*>([^<$`]+)<\/h1>|pil:'[^']*',t:'([^']+)'/g) : [])) {
    const t = plain(m[1] || m[2]);
    if (!t) continue;
    const bad = [];
    if (t.includes('?')) bad.push('pergunta');
    if (FIRST_PERSON.test(t)) bad.push('primeira pessoa');
    if (TITLE_OPENERS.test(t)) bad.push('começa por pergunta ou verbo');
    if (/(^|\s)\d[\d.,]*(\s|$)/.test(t)) bad.push('contagem');
    if (HAS_COMMA.test(t)) bad.push('vírgula');
    if (bad.length) out.push({ line: at(m.index), rule: `título da página: ${bad.join(', ')} (o nome simples do indicador, analise.md)`, text: t });
  }
  const cardRe = /\b(?:H\.)?card\(\s*['`]([^'`$]+)['`$]|\bgc\(\s*'([^']+)'|<h3>([^<$]+)<\/h3>|class="ph3">([^<$]+)<|(?:chart|list):\{t:'([^']+)'/g;
  for (const m of src.matchAll(cardRe)) {
    const t = plain(m.slice(1).find(Boolean) || '');
    if (HAS_COMMA.test(t)) out.push({ line: at(m.index), rule: 'título de cartão ou gráfico com vírgula', text: t });
  }
  for (const m of src.matchAll(/\}\s+(acima|a mais|abaixo|de economia)(?=\s*<)/g)) {
    const before = src.slice(Math.max(0, m.index - 600), m.index), expr = before.slice(before.lastIndexOf('${'));
    if (before.includes('.map(') && /MIL|MONEY|BRL|R\$/.test(expr)) out.push({ line: at(m.index), rule: `sufixo repetido em cada linha ("${m[1]}"): o valor fica só com o dinheiro e a legenda da coluna aparece uma vez`, text: src.slice(Math.max(0, m.index - 60), m.index + m[0].length).replace(/\s+/g, ' ') });
  }
  return out;
}

const violations = [];
for (const file of listFiles()) {
  const src = read(file);
  let found = [];
  if (file.endsWith('.html')) {
    const blanked = src.replace(/<(script|style)\b[^]*?<\/\1>|<!--[^]*?-->/gi, (s) => s.replace(/[^\n]/g, ' '));
    found = pieces(blanked, 0, src);
  } else {
    for (const lit of jsLiterals(src)) found.push(...pieces(lit.text, lit.at, src));
  }
  for (const p of found) {
    if (!isProse(p.text)) continue;
    for (const rule of check(p.text, file.includes('/analytics-') && file.endsWith('.js'))) violations.push({ file, line: p.line, rule, text: p.text });
  }
  if (file.includes('/analytics-')) for (const v of structural(src, file.endsWith('.js'))) violations.push({ file, ...v });
}

const key = (v) => `${v.file}|${v.rule}|${v.text}`;
if (writeBaseline) {
  const keys = [...new Set(violations.map(key))].sort();
  writeFileSync(BASELINE, JSON.stringify({
    comment: 'Known copy violations in older mockups, kept so new ones still fail. Fix and remove entries; never add new ones by hand.',
    entries: keys,
  }, null, 2) + '\n');
  console.log(`baseline: ${keys.length} entries`);
  process.exit(0);
}
const baseline = new Set(existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')).entries : []);
const fresh = violations.filter((v) => !baseline.has(key(v)));
for (const v of fresh) console.log(`${v.file}:${v.line}  ${v.rule}\n    ${v.text.slice(0, 160)}`);
const known = violations.length - fresh.length;
if (fresh.length) {
  console.error(`\ncheck:mockups: ${fresh.length} problema(s) de texto${known ? ` (${known} já conhecidos na baseline)` : ''}. Ver padroes/analise.md, seção 12.`);
  process.exit(1);
}
console.log(`check:mockups ok${known ? ` (${known} conhecidos na baseline)` : ''}`);
