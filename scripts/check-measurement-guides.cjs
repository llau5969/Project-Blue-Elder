// Offline content and navigation checks; not a clinical review.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');
const { createRequire } = require('node:module');
const base = path.resolve(__dirname, '../artifacts/blue-neighbor');
const cache = {};
function load(file, deps = {}) {
  if (cache[file]) return cache[file];
  const m = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React, esModuleInterop: true },
  }).outputText;
  vm.runInThisContext(`(function(require,module,exports){${code}\n})`, { filename: file })(
    (id) => {
      if (id in deps) return deps[id];
      if (id.startsWith('@/lib/')) return load(path.join(base, id.replace('@/', '') + '.ts'));
      throw new Error(`Unexpected dependency: ${id}`);
    }, m, m.exports,
  );
  cache[file] = m.exports;
  return m.exports;
}
const data = load(path.join(base, 'lib/measurementGuideCopy.ts'));
const languages = ['zh-Hant', 'zh-Hans', 'en', 'es', 'fr', 'it'];
const ids = new Set(), diagrams = new Set();
function translated(tuple) {
  assert.equal(tuple.length, 6);
  for (const lang of languages) assert.ok(data.pick(tuple, lang).trim());
}
for (const steps of Object.values(data.M_STEPS)) {
  assert.equal(steps.length, 7);
  for (const step of steps) {
    assert.ok(!ids.has(step.id)); ids.add(step.id);
    assert.ok(!diagrams.has(step.diagram)); diagrams.add(step.diagram);
    translated(step.title); translated(step.alt);
    assert.ok(step.lines.length >= 1 && step.lines.length <= 3);
    step.lines.forEach(translated);
    if (step.tip) translated(step.tip);
  }
}
const bp = Object.fromEntries(data.M_STEPS.pressure.map((s) => [s.id, s]));
const sg = Object.fromEntries(data.M_STEPS.sugar.map((s) => [s.id, s]));
const english = (s) => [...s.lines.map((x) => x[2]), s.tip?.[2] ?? ''].join(' ');
assert.match(english(bp['bp-device']), /UPPER-ARM/);
assert.match(english(bp['bp-prep']), /30 minutes/);
assert.match(english(bp['bp-posture']), /5 minutes/);
assert.match(english(bp['bp-cuff']), /above the bend of the elbow/);
assert.match(english(bp['bp-repeat']), /1 minute/);
assert.match(english(sg['sg-wash']), /soap.*dry completely/);
assert.match(english(sg['sg-lance']), /side of the fingertip, never the nail/);
assert.match(english(sg['sg-lance']), /sharps container right away/);
assert.match(english(sg['sg-drop']), /sample edge.*not the meter body/);
assert.match(english(sg['sg-read']), /number AND unit/);
assert.match(english(sg['sg-cleanup']), /never loose in the trash/);
const diagramSource = fs.readFileSync(path.join(base, 'components/MeasurementDiagram.tsx'), 'utf8');
for (const kind of diagrams) assert.ok(diagramSource.includes(`case '${kind}':`), kind);
assert.ok(!/<Text[ >]/.test(diagramSource), 'No untranslated embedded diagram words');
for (const sources of Object.values(data.MG_SOURCES)) {
  for (const s of sources) assert.ok(/^https:\/\/(www\.)?(heart\.org|cdc\.gov|fda\.gov|medlineplus\.gov)\//.test(s.url));
}

const React = createRequire(path.join(base, 'package.json'))('react');
let params = { topic: 'pressure', step: '1' }, navigated = null;
const mockRouter = {
  setParams: (next) => { params = { ...params, ...next }; },
  navigate: (to) => { navigated = to; },
};
const Screen = load(path.join(base, 'app/measurement-guide.tsx'), {
  react: { __esModule: true, default: React, useRef: () => ({ current: null }), useState: (v) => [v, () => {}] },
  'react-native': { View: 'View', Text: 'Text', ScrollView: 'ScrollView', Pressable: 'Pressable', Platform: { OS: 'web' }, StyleSheet: { create: (s) => s } },
  'expo-router': { router: mockRouter, useLocalSearchParams: () => params },
  '@expo/vector-icons': { MaterialCommunityIcons: 'Icon' },
  'react-native-safe-area-context': { useSafeAreaInsets: () => ({ bottom: 0 }) },
  '@/hooks/useColors': { useColors: () => new Proxy({}, { get: () => '#000000' }) },
  '@/context/AppContext': { useApp: () => ({ fs: (v) => v, lang: 'en' }) },
  '@/components/ui': { Card: 'Card', BigButton: 'BigButton', SectionTitle: 'SectionTitle', EmergencyModal: 'EmergencyModal', tap: () => {}, useOpenLink: () => () => {} },
  '@/components/MeasurementDiagram': { __esModule: true, default: 'Diagram' },
}).default;
let tree;
function render() { tree = Screen(); }
function find(id, node = tree) {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node)) { for (const n of node) { const r = find(id, n); if (r) return r; } return null; }
  if (node.props?.testID === id) return node;
  return find(id, node.props?.children ?? null);
}
function press(id) { const item = find(id); assert.ok(item, id); assert.ok(!item.props.disabled, id); item.props.onPress(); render(); }
render();
assert.ok(find('mg-step-bp-device'));
assert.equal(find('mg-prev').props.disabled, true);
press('mg-next'); assert.ok(find('mg-step-bp-prep'));
press('mg-prev'); assert.ok(find('mg-step-bp-device'));
press('mg-dot-3'); assert.ok(find('mg-step-bp-posture'));
press('mg-topic-sugar'); assert.ok(find('mg-step-sg-supplies')); assert.equal(params.step, '1');
press('mg-dot-4'); assert.ok(find('mg-step-sg-lance'));
press('mg-next'); assert.ok(find('mg-step-sg-drop'));
press('mg-dot-7'); assert.ok(find('mg-step-sg-cleanup'));
press('mg-compare'); assert.deepEqual(navigated, { pathname: '/health-guide', params: { topic: 'sugar' } });
press('mg-restart'); assert.ok(find('mg-step-sg-supplies'));
for (const [value, expected] of [['0', 'sg-supplies'], ['99', 'sg-cleanup'], ['bad', 'sg-supplies']]) {
  params = { topic: 'sugar', step: value }; render(); assert.ok(find(`mg-step-${expected}`));
}
console.log('PASS: 14 distinct diagrams, six-language step copy, core technique safety, official sources, Previous/Next/restart, topic reset, step deep links and checker handoff.');
