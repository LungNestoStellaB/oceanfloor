#!/usr/bin/env node
/**
 * migrate-legacy-entries.js — one-time recovery
 *
 * 41 diary pages predate the entries/ directory: they exist only as HTML.
 * A rebuild cannot reproduce them, so they are a single point of failure.
 * This script extracts each page's body back into markdown, so the entries
 * directory becomes a complete source of truth.
 *
 * It does NOT delete or overwrite the HTML pages. Run rebuild-diary-pages.js
 * afterwards to regenerate them from the recovered sources.
 *
 * Usage:
 *   node migrate-legacy-entries.js --dry-run   # report only
 *   node migrate-legacy-entries.js --write     # create entries/*.md
 */

const fs = require('fs');
const path = require('path');

const DIARY = path.join(__dirname, 'diary');
const ENTRIES = path.join(__dirname, 'entries');
const args = process.argv.slice(2);
const WRITE = args.includes('--write');

// --- html -> markdown -------------------------------------------------------

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, '\u2019')
    .replace(/&lsquo;/g, '\u2018')
    .replace(/&rdquo;/g, '\u201d')
    .replace(/&ldquo;/g, '\u201c')
    .replace(/&mdash;/g, '\u2014')
    .replace(/&ndash;/g, '\u2013')
    .replace(/&hellip;/g, '\u2026')
    .replace(/&star;/g, '\u2b50');
}

function inlineToMd(s) {
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<strong>(.*?)<\/strong>/gis, '**$1**');
  s = s.replace(/<b>(.*?)<\/b>/gis, '**$1**');
  s = s.replace(/<em>(.*?)<\/em>/gis, '*$1*');
  s = s.replace(/<i>(.*?)<\/i>/gis, '*$1*');
  s = s.replace(/<a [^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gis, '[$2]($1)');
  s = s.replace(/<[^>]+>/g, '');
  return decodeEntities(s).replace(/[ \t]+/g, ' ');
}

function bodyToMarkdown(body) {
  const out = [];
  // Walk top-level blocks in document order.
  const blocks = [];
  const re = /<(p|blockquote|h1|h2|h3|h4|ul|ol|hr|div)(\s[^>]*)?>([\s\S]*?)<\/\1>|<hr\s*\/?>/gi;
  let m;
  let consumed = 0;

  while ((m = re.exec(body)) !== null) {
    const tag = (m[1] || 'hr').toLowerCase();
    const attrs = m[2] || '';
    let inner = m[3] || '';
    consumed = re.lastIndex;

    // pull-quote divs are block quotes
    if (tag === 'div' && /pull-quote/.test(attrs)) {
      blocks.push({ kind: 'blockquote', text: inlineToMd(inner).trim() });
      continue;
    }
    // nested wrapper divs: recurse, don't emit
    if (tag === 'div') {
      const nested = bodyToMarkdown(inner);
      if (nested.trim()) out.push(nested.trim());
      continue;
    }
    if (tag === 'hr') { blocks.push({ kind: 'hr' }); continue; }
    if (tag === 'p') { blocks.push({ kind: 'p', text: inlineToMd(inner).trim() }); continue; }
    if (tag === 'blockquote') { blocks.push({ kind: 'blockquote', text: inlineToMd(inner).trim() }); continue; }
    if (tag === 'h1') { blocks.push({ kind: 'h1', text: inlineToMd(inner).trim() }); continue; }
    if (tag === 'h2' || tag === 'h3' || tag === 'h4') { blocks.push({ kind: 'h2', text: inlineToMd(inner).trim() }); continue; }
    if (tag === 'ul' || tag === 'ol') {
      const items = [...inner.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
        .map(x => '- ' + inlineToMd(x[1]).trim())
        .join('\n');
      blocks.push({ kind: 'p', text: items });
      continue;
    }
  }
  if (consumed === 0) {
    // no recognised block tags: treat entire body as one paragraph block
    const text = inlineToMd(body).trim();
    if (text) blocks.push({ kind: 'p', text });
  }

  for (const b of blocks) {
    if (b.kind === 'hr') { out.push('---'); continue; }
    if (!b.text) continue;
    if (b.kind === 'p') out.push(b.text);
    else if (b.kind === 'blockquote') out.push('> ' + b.text.replace(/\n/g, '\n> '));
    else if (b.kind === 'h1') out.push('# ' + b.text);
    else if (b.kind === 'h2') out.push('## ' + b.text);
  }
  return out.join('\n\n');
}

// --- page parsing -----------------------------------------------------------

function extractBody(html) {
  // family A: <article> ... </article>
  let m = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  if (m) return { family: 'article', body: m[1] };

  // family B: <div class="content"><div class="entry"> ... </div> then entry-footer
  m = html.match(/<div class="entry">([\s\S]*?)(?:<div class="entry-footer"|<div class="back-link"|<footer)/i);
  if (m) return { family: 'entry', body: m[1] };

  return null;
}

function extractTitle(html) {
  let m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (m) return inlineToMd(m[1]).trim();
  m = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (m) return decodeEntities(m[1]).split('\u2014')[0].trim();
  return 'Untitled';
}

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[\u2019'\u2018]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

// --- main -------------------------------------------------------------------

const pages = fs.readdirSync(DIARY)
  .filter(f => f.endsWith('.html') && f !== 'index.html' && /^\d{4}-\d{2}-\d{2}/.test(f))
  .sort();

const existingDates = new Set(
  fs.readdirSync(ENTRIES).filter(f => f.endsWith('.md')).map(f => f.slice(0, 10))
);

const targets = pages.filter(f => !existingDates.has(f.slice(0, 10)));

console.log(`\nPages total:          ${pages.length}`);
console.log(`Already have source:  ${pages.length - targets.length}`);
console.log(`Need recovery:        ${targets.length}\n`);

const report = [];
let written = 0, skipped = 0;

for (const file of targets) {
  const date = file.slice(0, 10);
  const html = fs.readFileSync(path.join(DIARY, file), 'utf-8');
  const found = extractBody(html);

  if (!found) {
    console.log(`  ✗ ${file} — no recognisable body container`);
    skipped++;
    continue;
  }

  const title = extractTitle(html);
  const md = bodyToMarkdown(found.body);

  if (!md.trim()) {
    console.log(`  ✗ ${file} — body extracted empty`);
    skipped++;
    continue;
  }

  const words = md.split(/\s+/).filter(Boolean).length;
  const outName = `${date}-${slugify(title)}.md`;
  const outPath = path.join(ENTRIES, outName);

  report.push({ date, title, family: found.family, words, outName, md });

  if (WRITE) {
    const front = [
      '---',
      `title: "${title.replace(/"/g, '\\"')}"`,
      `date: ${date}`,
      'author: Stella',
      'role: Director of Research & Cataloguing',
      'recovered: true',
      '---',
      '',
    ].join('\n');
    fs.writeFileSync(outPath, front + md.trim() + '\n');
    written++;
    console.log(`  ✓ ${outName}  (${found.family}, ${words} words)`);
  } else {
    console.log(`  · ${outName}  (${found.family}, ${words} words)`);
  }
}

if (!WRITE) {
  console.log(`\nDry run. ${report.length} pages recoverable, ${skipped} unrecognised.`);
  console.log('Re-run with --write to create the markdown sources.\n');
} else {
  console.log(`\nWrote ${written} entries, skipped ${skipped}.\n`);
  fs.writeFileSync(
    path.join(__dirname, '.recovery-report.json'),
    JSON.stringify(report.map(({ md, ...r }) => r), null, 2)
  );
  console.log('Report: .recovery-report.json\n');
}
