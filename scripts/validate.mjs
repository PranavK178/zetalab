import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const executable = scripts.filter(s => !/application\/json/i.test(s[1]));
assert.ok(executable.length > 0, 'Expected executable JavaScript');
for (const s of executable) new vm.Script(s[2], { filename: 'index.html' });
const seeds = scripts.filter(s => /\bid=["']seed["']/.test(s[1]));
assert.equal(seeds.length, 1, 'Expected one bundled data seed');
assert.deepEqual(JSON.parse(seeds[0][2]), { events: [], runs: [] });
for (const marker of ['zetalab-v4-mastery', 'function make(', 'function chooseFamilies(', 'function lessonRespond(', 'function analytics(', 'function exportData(']) {
  assert.ok(html.includes(marker), 'Missing: ' + marker);
}
console.log('PASS: executable JavaScript parses, bundled seed is empty, core app entry points present.');
