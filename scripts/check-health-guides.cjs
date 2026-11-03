// Offline reference-content checks, not a clinical review.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
function load(relative, imports = {}) {
  const file = path.join(root, relative);
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  vm.runInThisContext(`(function(require,module,exports){${source}\n})`, { filename: file })(
    (name) => imports[name] ?? require(name), module, module.exports,
  );
  return module.exports;
}
const dir = 'artifacts/blue-neighbor/lib/';
const bp = load(dir + 'healthGuideCopyBp.ts');
const sugar = load(dir + 'healthGuideCopySugar.ts');
const { HV, hg, hgList, HG_SOURCES } = load(dir + 'healthGuideCopy.ts', {
  '@/lib/healthGuideCopyBp': bp,
  '@/lib/healthGuideCopySugar': sugar,
});
assert.equal(HV.normTop, '120');
assert.equal(HV.normBot, '80');
assert.equal(HV.elevTop, '120–129');
assert.equal(HV.s1Top, '130–139');
assert.equal(HV.s1Bot, '80–89');
assert.equal(HV.s2Top, '140');
assert.equal(HV.s2Bot, '90');
assert.equal(HV.sevTop, '180');
assert.equal(HV.sevBot, '120');
assert.equal(HV.preMg, '80–130');
assert.equal(HV.postMg, '180');
assert.equal(HV.lowMg, '70');
assert.equal(HV.sevMg, '54');
assert.equal(HV.hiMg, '300');
assert.equal(HV.preMm, '4.4–7.2');
assert.equal(HV.lowMm, '3.9');
assert.equal(HV.sevMm, '3.0');
assert.equal(HV.hiMm, '16.7');
assert.match(hg('sgAfter', 'en'), /after the start/);
assert.match(hg('sgTitle', 'en'), /with diabetes/);
assert.match(hg('sg1515Title', 'en'), /awake.*swallow safely.*70/);
assert.match(hg('bpAlways', 'en'), /lower or unknown/);
for (const language of ['zh-Hant', 'zh-Hans', 'en', 'es', 'fr', 'it']) {
  for (const [key, translations] of Object.entries({ ...bp.bpCopy, ...sugar.sugarCopy })) {
    assert.equal(translations.length, 6, key);
    const value = hg(key, language);
    assert.ok(value.trim().length > 0, `${language}: ${key}`);
    assert.ok(!/\{\w+\}/.test(value), `${language}: unresolved range in ${key}`);
  }
  assert.ok(hg('disclaimer', language).trim());
  assert.equal(hgList('bpWarnList', language).length, 6);
  assert.equal(hgList('sgLowSx', language).length, 6);
  assert.equal(hgList('sgHighEmList', language).length, 5);
}
for (const url of Object.values(HG_SOURCES)) assert.ok(/^https:\/\/(www\.)?(heart\.org|cdc\.gov)\//.test(url));
const screen = fs.readFileSync(path.join(root, 'artifacts/blue-neighbor/app/health-guide.tsx'), 'utf8');
assert.ok(screen.includes('EmergencyModal'));
assert.ok(!screen.includes('tel:'));
assert.ok(screen.includes("params.topic === 'sugar'"));
assert.ok(screen.includes('conj="and"') && screen.includes('conj="or"'));
console.log('PASS: shared reference thresholds, six-language symptom lists, meal timing, swallowing warning, official sources and manual emergency controls.');
