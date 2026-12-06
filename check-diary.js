#!/usr/bin/env node
/**
 * check-diary.js — derived view of OceanFloor diary coverage.
 *
 * Deliberately NOT a second log. The entries/ directory is the single source
 * of truth; gaps are computed from it on demand. A separate state file could
 * drift from reality; a derived check cannot.
 *
 * Usage:
 *   node check-diary.js            # last 60 days
 *   node check-diary.js --all      # since the first entry
 *   node check-diary.js --days 30
 */

const fs = require('fs');
const path = require('path');

const ENTRIES = path.join(__dirname, 'entries');
const args = process.argv.slice(2);

function argValue(flag) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}

// --- collect dates present on disk -----------------------------------------
const files = fs.readdirSync(ENTRIES).filter((f) => f.endsWith('.md'));

const dates = new Set();
const multi = new Map();

for (const f of files) {
  const m = f.match(/^(\d{4}-\d{2}-\d{2})/);
  if (!m) {
    console.warn(`  ! unparseable filename: ${f}`);
    continue;
  }
  const d = m[1];
  dates.add(d);
  if (!multi.has(d)) multi.set(d, []);
  multi.get(d).push(f);
}

if (dates.size === 0) {
  console.error('No dated entries found in ' + ENTRIES);
  process.exit(1);
}

const sorted = [...dates].sort();
const first = sorted[0];
const today = new Date().toISOString().slice(0, 10);

// --- build expected range ---------------------------------------------------
let start;
if (args.includes('--all')) {
  start = first;
} else {
  const days = parseInt(argValue('--days') || '60', 10);
  const d = new Date(today + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() - (days - 1));
  const candidate = d.toISOString().slice(0, 10);
  start = candidate > first ? candidate : first;
}

const expected = [];
const cursor = new Date(start + 'T00:00:00Z');
const end = new Date(today + 'T00:00:00Z');
while (cursor <= end) {
  expected.push(cursor.toISOString().slice(0, 10));
  cursor.setUTCDate(cursor.getUTCDate() + 1);
}

const missing = expected.filter((d) => !dates.has(d) && d !== today);
const have = expected.filter((d) => dates.has(d));

// --- report -----------------------------------------------------------------
console.log('');
console.log('OceanFloor diary coverage');
console.log('  range     ' + start + '  ->  ' + today);
console.log('  entries   ' + have.length + ' / ' + (expected.length - 1) + ' days');
console.log('  files     ' + files.length + ' total on disk');
console.log('  first     ' + first);
console.log('');

if (missing.length) {
  console.log('GAPS (' + missing.length + '):');
  for (const d of missing) {
    const dow = new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', {
      weekday: 'short',
      timeZone: 'UTC',
    });
    console.log('  ' + d + '  ' + dow);
  }
  console.log('');
  console.log('  A missing day is not proof the job failed to run.');
  console.log('  It is proof no entry exists. The two are different,');
  console.log('  and lastRunStatus=ok cannot tell them apart.');
} else {
  console.log('No gaps. Every day in range has an entry.');
}

if (!dates.has(today)) {
  console.log('');
  console.log('Note: no entry for today (' + today + ') yet. Expected if the');
  console.log('morning run has not fired (02:05 UTC).');
}

// --- duplicates -------------------------------------------------------------
const dups = [...multi.entries()].filter(([, v]) => v.length > 1);
if (dups.length) {
  console.log('');
  console.log('DUPLICATES (more than one entry for a date):');
  for (const [d, v] of dups) console.log('  ' + d + ' -> ' + v.join(', '));
}

console.log('');
