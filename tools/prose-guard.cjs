#!/usr/bin/env node
// prose-guard: prove that a chapter rewrite changed prose only.
//
//   node tools/prose-guard.cjs <ref> <file.html> [more files...]
//
// Compares each file with its version at git <ref> (e.g. main) and fails if anything a script,
// the build or the study-data generator depends on has changed:
//   - every <script> and <style> block, byte for byte
//   - every interactive panel (div.panel ... its closing tag), byte for byte
//   - the multiset of id="..." values and of data-* attributes outside the prose
//   - quiz count and each quiz's data-answer, and the generated cross-links block (callout xref)
// It also checks that the new file's tags balance and that it has no null bytes.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const [ref, ...files] = process.argv.slice(2);
if (!ref || !files.length) { console.error('usage: prose-guard.cjs <git-ref> <file.html>...'); process.exit(2); }

const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr','path','circle','rect','line','polyline','polygon','ellipse','stop','use']);

function blocks(h, re) { return [...h.matchAll(re)].map(m => m[0]); }

// Extract an element starting at index i (an opening <div ...>) through its matching </div>.
function elementAt(h, i, tag) {
  const re = new RegExp(`<${tag}\\b[^>]*>|</${tag}>`, 'g');
  re.lastIndex = i; let depth = 0, m;
  while ((m = re.exec(h))) { depth += m[0][1] === '/' ? -1 : 1; if (depth === 0) return h.slice(i, re.lastIndex); }
  return h.slice(i);
}
function panels(h) {
  const out = []; const re = /<div class="panel"[^>]*>/g; let m;
  while ((m = re.exec(h))) out.push(elementAt(h, m.index, 'div'));
  return out;
}
function xref(h) {
  const i = h.search(/<div class="callout xref"/);
  return i < 0 ? '' : elementAt(h, i, 'div');
}
function attrs(h, name) {
  const body = h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '');
  return blocks(body, new RegExp(`\\s${name}="[^"]*"`, 'g')).map(s => s.trim()).sort();
}
function dataAttrs(h) {
  const body = h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '');
  return blocks(body, /\sdata-[a-z-]+="[^"]*"/g).map(s => s.trim()).sort();
}
function quizzes(h) { return blocks(h, /<div class="quiz"[^>]*>/g); }
function balance(h) {
  const body = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|pre)\b[\s\S]*?<\/\1>/g, '');
  const stack = []; const errs = [];
  for (const m of body.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g)) {
    const tag = m[1].toLowerCase(); const closing = m[0][1] === '/';
    if (VOID.has(tag) || m[2] === '/' || tag === '!doctype') continue;
    if (!closing) { stack.push(tag); continue; }
    // HTML allows implicit </p> and </li>; tolerate those before a matching parent close.
    while (stack.length && stack[stack.length - 1] !== tag && ['p','li','td','th','tr','option'].includes(stack[stack.length - 1])) stack.pop();
    if (stack[stack.length - 1] === tag) stack.pop();
    else { const at = body.slice(0, m.index).split('\n').length; errs.push(`unexpected </${tag}> near line ${at} (open: ${stack.slice(-3).join('>')})`); if (errs.length > 5) break; }
  }
  const left = stack.filter(t => !['p','li','td','th','tr','html','body','head','tbody','option'].includes(t));
  if (left.length) errs.push(`unclosed: ${left.slice(-5).join(', ')}`);
  return errs;
}
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

let failed = 0;
for (const f of files) {
  const rel = path.relative(execFileSync('git', ['rev-parse', '--show-toplevel']).toString().trim(), path.resolve(f)).replace(/\\/g, '/');
  let old;
  try { old = execFileSync('git', ['show', `${ref}:${rel}`], { maxBuffer: 1 << 28 }).toString(); }
  catch { console.log(`SKIP ${rel}: not in ${ref}`); continue; }
  const raw = fs.readFileSync(f); const neu = raw.toString();
  const norm = s => s.replace(/\r\n/g, '\n');
  const o = norm(old), n = norm(neu);
  const errs = [];
  if (raw.includes(0)) errs.push('null byte in file');
  if (!same(blocks(o, /<script\b[\s\S]*?<\/script>/g), blocks(n, /<script\b[\s\S]*?<\/script>/g))) errs.push('a <script> block changed');
  if (!same(blocks(o, /<style\b[\s\S]*?<\/style>/g), blocks(n, /<style\b[\s\S]*?<\/style>/g))) errs.push('a <style> block changed');
  if (!same(panels(o), panels(n))) errs.push('an interactive panel (div.panel) changed');
  if (xref(o) !== xref(n)) errs.push('the generated cross-links block (callout xref) changed');
  if (!same(attrs(o, 'id'), attrs(n, 'id'))) errs.push('the set of id="..." attributes changed');
  if (!same(dataAttrs(o), dataAttrs(n))) errs.push('the set of data-* attributes changed');
  if (!same(quizzes(o), quizzes(n))) errs.push('quiz count or a data-answer changed');
  if ((o.match(/<body[^>]*>/) || [''])[0] !== (n.match(/<body[^>]*>/) || [''])[0]) errs.push('<body> tag changed');
  errs.push(...balance(n));
  if (errs.length) { failed++; console.log(`FAIL ${rel}\n  - ${errs.join('\n  - ')}`); }
  else console.log(`ok   ${rel}`);
}
process.exit(failed ? 1 : 0);
