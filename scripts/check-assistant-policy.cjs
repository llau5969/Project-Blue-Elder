// Offline safety-contract checks. Run: node scripts/check-assistant-policy.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');
function load(file, imports = {}) {
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  vm.runInThisContext(`(function(require,module,exports){${source}\n})`, { filename: file })(
    (name) => imports[name] ?? require(name), module, module.exports,
  );
  return module.exports;
}
const shared = load(path.resolve(__dirname, '../lib/assistant-shared/src/index.ts'));
const policy = load(path.resolve(__dirname, '../artifacts/api-server/src/lib/assistant-policy.ts'), {
  '@workspace/assistant-shared': shared,
});
const answer = policy.cleanAssistantReply({
  heard: 'model text', reply: 'Here are some resources. https://unreviewed.example/test',
  navigateTo: '/malicious/path', actions: ['recipes', 'recipes', 'unknown', '__proto__', 'benefits'],
}, 'Original typed question');
assert.equal(answer.heard, 'Original typed question');
assert.equal(answer.navigateTo, null);
assert.deepEqual(answer.actions, ['recipes', 'benefits']);
assert.ok(!answer.reply.includes('http'));
assert.equal(policy.cleanAssistantReply({ reply: 'Open recipes', navigateTo: 'recipes', actions: [] }).navigateTo, 'recipes');
assert.equal(policy.cleanAssistantReply({ reply: 'Find help', navigateTo: 'benefits', actions: ['benefits'] }).navigateTo, null);
assert.equal(policy.cleanAssistantReply({ reply: 'Manual 911 help', navigateTo: 'home', actions: ['emergency'] }).navigateTo, null);
assert.throws(() => policy.cleanAssistantReply({ reply: '' }));
for (const lang of ['zh-Hant', 'zh-Hans', 'en', 'es', 'fr', 'it']) {
  const prompt = policy.assistantPrompt(lang);
  assert.ok(prompt.includes('Never imply the app made a call'));
  for (const [id, action] of Object.entries(shared.assistantActions)) {
    assert.ok(action.labels[lang], `${id}: missing ${lang}`);
    if (action.kind === 'screen') assert.ok(action.route.startsWith('/') && !action.route.startsWith('//'));
    if (action.kind === 'external') assert.ok(action.url.startsWith('https://'));
  }
}
console.log('PASS: six-language catalog, safe internal routes, manual external links/emergency actions, unknown action rejection, and bounded replies.');
