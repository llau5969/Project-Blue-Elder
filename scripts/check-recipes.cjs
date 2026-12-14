// Cheap offline checks for every language and combination of recipe adaptations.
// Run: node scripts/check-recipes.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const base = path.resolve(__dirname, '../artifacts/blue-neighbor');
const cache = {};
function load(file) {
  const full = path.join(base, `${file}.ts`);
  if (cache[full]) return cache[full].exports;
  const module = { exports: {} };
  cache[full] = module;
  const code = ts.transpileModule(fs.readFileSync(full, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInThisContext(`(function(require,module,exports){${code}\n})`, { filename: full })(
    (name) => name.startsWith('@/') ? load(name.slice(2)) : require(name),
    module, module.exports,
  );
  return module.exports;
}
const { recipes, resolveLines, cuisines } = load('lib/recipes');
const { languages } = load('lib/data');
assert.equal(recipes.length, 7);
assert.equal(cuisines.length, 5);
let checks = 0;
for (const recipe of recipes) {
  for (const language of languages) {
    assert.ok(recipe.name[language]);
    const standard = { bp: false, dm: false, kp: false };
    for (const prefs of [
      { bp: true, dm: false, kp: false },
      { bp: false, dm: true, kp: false },
      { bp: false, dm: false, kp: true },
      { bp: true, dm: true, kp: false },
      { bp: false, dm: true, kp: true },
      { bp: true, dm: true, kp: true },
    ]) {
      for (const key of ['ingredients', 'steps']) {
        const shown = resolveLines(recipe[key], prefs, language);
        assert.ok(shown.length > 0 && shown.every((line) => line.text?.trim()));
        assert.notDeepEqual(
          shown.map((line) => line.text),
          resolveLines(recipe[key], standard, language).map((line) => line.text),
          `${recipe.id}/${language}: ${key} unchanged`,
        );
        for (const line of recipe[key]) {
          if (line.bp && line.dm && !prefs.kp) {
            assert.ok(line.both?.[language], `${recipe.id}: combined adaptation is required`);
            if (prefs.bp && prefs.dm) assert.ok(shown.some((item) => item.text === line.both[language]));
          }
        }
      }
      checks++;
    }
  }
}
const combined = { bp: true, dm: true, kp: false };
assert.ok(resolveLines(recipes.find((r) => r.id === 'tomato-egg').steps, combined, 'en').some((s) => s.text.includes('no salt or sugar')));
assert.ok(resolveLines(recipes.find((r) => r.id === 'tomato-bean-pasta').steps, combined, 'en').some((s) => s.text.includes('unsalted water')));
assert.ok(resolveLines(recipes.find((r) => r.id === 'herb-chicken').ingredients, { bp: false, dm: false, kp: true }, 'en').some((s) => s.text.toLowerCase().includes('cauliflower')));
console.log(`PASS: ${checks} recipe/language/health-mode combinations; lower-sodium, carb-conscious, and low-potassium adaptations verified.`);
