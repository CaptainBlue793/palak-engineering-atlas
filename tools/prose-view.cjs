#!/usr/bin/env node
// prose-view: print a chapter's readable text (no scripts, styles, SVG or code) with the source line of each
// heading, so a rewrite can read the prose of a large chapter quickly.   node tools/prose-view.cjs <file.html>
'use strict';
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
let h = src.replace(/<(script|style|svg|pre)\b[\s\S]*?<\/\1>/g, m => '\n'.repeat((m.match(/\n/g) || []).length));
h = h.split('\n').map((line, i) => line.replace(/<(h[1-4])\b[^>]*>/g, `\n\n[L${i + 1}] ## `)).join('\n');
h = h.replace(/<\/h[1-4]>/g, '\n').replace(/<li[^>]*>/g, '\n  • ').replace(/<p\b[^>]*>/g, '\n\n')
  .replace(/<tr[^>]*>/g, '\n  | ').replace(/<t[dh][^>]*>/g, ' | ').replace(/<div class="(callout [a-z ]+|quiz|panel)"[^>]*>/g, '\n\n[$1] ')
  .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*\n+/g, '\n\n');
console.log(h.trim());
