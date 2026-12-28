#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';
const HELP_TEXT = '用法: node data-platform-select --input <csv> [--json] [--out <md>]';
function gradeCn(g) { return g === 'green' ? '绿' : g === 'yellow' ? '黄' : g === 'unknown' ? '未知' : '红'; }
function parseCsvText(text) {
  const lines = String(text == null ? '' : text).replace(/^\uFEFF/, '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return [];
  const header = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cells = line.split(',').map((c) => c.trim());
    const row = {};
    header.forEach((h, i) => { row[h] = cells[i] === undefined ? '' : cells[i]; });
    return row;
  });
}
function pick(row, names) {
  for (const name of names) {
    if (row[name] !== undefined && String(row[name]).trim() !== '') return String(row[name]).trim();
  }
  return '';
}
function toNum(v, field) {
  const n = Number(String(v == null ? '' : v).trim());
  if (!Number.isFinite(n)) throw new Error('字段「' + field + '」不是数字：' + v);
  return n;
}
function pct(x) { return Math.round(x * 1000) / 10; }
function rateOf(num, den) { return den > 0 ? num / den : null; }
function levelOf(x, hi, lo) { if (x === null) return 'unknown'; return x >= hi ? 'green' : x >= lo ? 'yellow' : 'red'; }
function worst(levels) {
  if (levels.indexOf('red') >= 0) return 'red';
  if (levels.indexOf('yellow') >= 0) return 'yellow';
  if (levels.indexOf('unknown') >= 0) return 'unknown';
  return 'green';
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  return rows;
}
function parseCsv(text) { return parseRows(parseCsvText(text)); }const NAME_ALIASES = ["platform","平台","候选平台"];
const SCORE_COLS = [{"aliases":["price","价格得分"],"weight":0.4,"label":"价格"},{"aliases":["feature","功能得分"],"weight":0.6,"label":"功能"}];
const CUTS = [80,60,40];
function normalizeRow(row) {
  const name = pick(row, NAME_ALIASES);
  if (name === '') throw new Error('缺少名称列（platform）');
  const scores = SCORE_COLS.map((col) => {
    const raw = pick(row, col.aliases);
    if (raw === '') throw new Error('缺少评分列（' + col.label + '）');
    const v = toNum(raw, col.label);
    if (v < 0) throw new Error('评分不能为负');
    return v;
  });
  return { name, scores };
}
function parseDataPlatformSelectJson(text) { return parseRows(JSON.parse(text)); }
function analyze(rows) {
  const maxima = SCORE_COLS.map((col, i) => rows.reduce((m, r) => Math.max(m, r.scores[i]), 0));
  const details = rows.map((row) => {
    let score = 0;
    SCORE_COLS.forEach((col, i) => { score += col.weight * (maxima[i] > 0 ? (row.scores[i] / maxima[i]) * 100 : 0); });
    score = Math.round(score * 10) / 10;
    const tier = score >= CUTS[0] ? 'S' : score >= CUTS[1] ? 'A' : score >= CUTS[2] ? 'B' : 'C';
    const level = tier === 'S' || tier === 'A' ? 'green' : tier === 'B' ? 'yellow' : 'red';
    return { name: row.name, score, tier, level };
  });
  const grade = worst(details.map((d) => d.level));
  const best = details.slice().sort((a, b) => b.score - a.score)[0];
  const actions = [];
  details.filter((d) => d.tier === 'C').forEach((d) => actions.push('【' + d.name + '】综合得分 ' + d.score + ' 分（C 档）：本轮暂缓或替换'));
  if (best && best.tier === 'S') actions.push('综合最高「' + best.name + '」' + best.score + ' 分（S 档）：作为优先跟进对象并复用其做法');
  if (!actions.length) actions.push('全部 B 档及以上：按分数从高到低逐个推进');
  return { total: rows.length, grade, cuts: { s: CUTS[0], a: CUTS[1], b: CUTS[2] },
    best: { name: best.name, score: best.score, tier: best.tier }, actions, details };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 小红书数据平台选型与预算顾问分层评估报告');
  lines.push('');
  lines.push('- 覆盖 ' + r.total + ' 个对象（分级：' + gradeCn(r.grade) + '）');
  lines.push('- 综合最高：「' + r.best.name + '」' + r.best.score + ' 分（' + r.best.tier + ' 档）');
  lines.push('- 档位口径：S ≥ ' + r.cuts.s + '，A ≥ ' + r.cuts.a + '，B ≥ ' + r.cuts.b + '，其余为 C');
  lines.push('');
  lines.push('## 明细');
  r.details.forEach((d) => lines.push('- 「' + d.name + '」综合 ' + d.score + ' 分（' + d.tier + ' 档，' + gradeCn(d.level) + '）'));
  lines.push('');
  lines.push('## 动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 阈值为启发式自查口径，不是小红书官方标准；选型得分为启发式口径，第三方数据与官方后台有差异。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write(HELP_TEXT); return; }
  if (!flags.input) fail('缺少 --input 参数（CSV 文件路径）');
  let rows;
  try { rows = parseCsv(fs.readFileSync(flags.input, 'utf8')); } catch (error) { fail('读取或解析输入失败：' + error.message); }
  const result = analyze(rows);
  if (flags.json) { printJson(Object.assign({ ok: true, input: flags.input }, result)); return; }
  const md = toMarkdown(result);
  if (flags.out) { fs.writeFileSync(flags.out, md, 'utf8'); printJson({ ok: true, out: flags.out, grade: result.grade }); return; }
  process.stdout.write(md + '\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();

export { parseDataPlatformSelectJson, analyze as analyzeDataPlatformSelect };
