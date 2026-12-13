import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const code = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].find(s => !/application\/json/i.test(s[1]))[2];
// Execute the app's actual domain logic with an isolated minimal DOM/storage harness.
// The browser presentation and event interactions are not covered by this unit harness.
const domain = code.slice(0, code.indexOf('function hideAll('));
function fresh(data = null) {
  const seed = html.match(/<script\b[^>]*id=["']seed["'][^>]*>([\s\S]*?)<\/script>/i)[1];
  const elements = new Map();
  const storage = new Map();
  if (data) storage.set('zetalab-v4-mastery', JSON.stringify(data));
  const context = vm.createContext({
    document: { getElementById(id) {
      if (!elements.has(id)) elements.set(id, {textContent: id === 'seed' ? seed : '', classList: {toggle(){}}});
      return elements.get(id);
    }},
    localStorage: {getItem: key => storage.get(key) ?? null, setItem: (key,value) => storage.set(key,value)},
    console
  });
  vm.runInContext(domain, context);
  return (expr) => vm.runInContext(expr, context);
}
const plain = x => JSON.parse(JSON.stringify(x));
test('arithmetic produces mathematically valid answers for every operation', () => {
  const run = fresh();
  for (const [op,x,y,z] of [['+',7,29,36],['-',36,29,7],['×',7,29,203],['÷',203,7,29]]) {
    const q = plain(run('make('+JSON.stringify(op)+',7,29)'));
    assert.deepEqual([q.x,q.y,q.z],[x,y,z]);
  }
  assert.ok(run('Array.from({length:1000},()=>make()).every(q=>Number.isInteger(q.z)&&q.z>=0&&q.x>=0&&q.y>0)'));
});
test('fresh data contains no personal events or runs', () => {
  const run = fresh();
  assert.equal(run('db.events.length'), 0);
  assert.equal(run('db.runs.length'), 0);
  assert.equal(run('db.settings.batch'), 3);
  assert.equal(run('db.settings.threshold'), 1);
});
test('daily plan advances in order and does not duplicate a step', () => {
  const run = fresh();
  assert.equal(run('nextStep()[0]'), 'review');
  run("mark('review'); mark('review')");
  assert.equal(run('plan().done.length'),1);
  assert.equal(run('nextStep()[0]'),'learn');
  run("mark('learn'); mark('strategy'); mark('transfer'); mark('classic')");
  assert.equal(run('nextStep()'), undefined);
});
test('review only includes learned facts due now, not active or future facts', () => {
  const run = fresh();
  run("getFact(make('×',7,25)); let a=getFact(make('×',8,25));a.stage=1;a.due=Date.now()-100;let b=getFact(make('×',9,25));b.stage=1;b.due=Date.now()+100000;");
  assert.equal(run('due().length'),1);
  assert.equal(run('due()[0].q.a'),8);
  assert.equal(run('active().length'),1);
});
test('benchmark analytics exclude incorrect, incomplete and transfer events', () => {
  const run = fresh({
    runs:[{id:'a',mode:'classic',complete:true,score:2},{id:'b',mode:'classic',complete:false,score:1},{id:'c',mode:'transfer',complete:true,score:1}],
    events:[{run:'a',mode:'classic',correct:true,sec:1},{run:'a',mode:'classic',correct:false,sec:1},{run:'b',mode:'classic',correct:true,sec:1},{run:'c',mode:'transfer',correct:true,sec:1},{run:'a',mode:'classic',correct:true,sec:0}]
  });
  assert.equal(run('classicRuns().length'),1);
  assert.equal(run('classicEvents().length'),1);
});
test('family selection avoids already tracked facts and duplicates', () => {
  const run = fresh();
  run("getFact(make('×',7,25))");
  const families=plain(run('chooseFamilies(12)'));
  assert.equal(families.length,12);
  assert.equal(new Set(families.map(x=>x.a+':'+x.b)).size,12);
  assert.ok(!families.some(x=>x.a===7&&x.b===25));
});
test('fast recall requires correct answer, no error and threshold latency', () => {
  const run = fresh();
  assert.equal(run('fast({correct:true,error:false,sec:.9})'),true);
  assert.equal(run('fast({correct:true,error:false,sec:1.2})'),false);
  assert.equal(run('fast({correct:true,error:true,sec:.1})'),false);
  assert.equal(run('fast({correct:false,error:false,sec:.1})'),false);
});
