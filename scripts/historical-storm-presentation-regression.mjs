import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const compile = source => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
function load(file) {
  const module = { exports: {} };
  vm.runInNewContext(compile(fs.readFileSync(file, 'utf8')), { module, exports: module.exports, Date });
  return module.exports;
}
const { stormTrackerPages } = load('src/data/stormPages.ts');
const status = load('src/lib/weatherFeedStatus.ts');
const source = fs.readFileSync('src/pages/hurricane-tracker/storm/[storm].astro', 'utf8').split('---')[1];
const run = new vm.Script(`(async function(){${compile(source)};return {title,description,isHistorical,feedAvailable,activeStorm,noindex,pageFaqs};})()`);
const fresh = () => new Date().toISOString();
const baseStorm = { name: 'Melissa', id: 'AL132026', latitudeNumeric: 20, longitudeNumeric: -70, latitude: '20N', longitude: '70W', classification: 'HU', intensity: '80' };
async function renderState(slug, payload, retained = []) {
  const imports = {
    '../../../components/FaqBlock.astro': {}, '../../../components/HistoricalStormReport.astro': {}, '../../../layouts/Layout.astro': {},
    '../../../data/stormPages': { getStormPageBySlug: slug => stormTrackerPages.find(p => p.slug === slug) },
    '../../../data/site': { site: { url: 'https://www.hurricanetracker.cc', canonicalUrl: 'https://www.hurricanetracker.cc/' } },
    '../../../lib/schema': Object.fromEntries(['articleSchema','breadcrumbSchema','faqSchema','graph','websiteSchema'].map(key => [key, value => value])),
    '../../../lib/weather': { advisoryUrl: () => '', formatStormMotion: () => 'north', summarizeStorm: () => '' },
    '../../../lib/stormRegistry': { readStormRegistry: async () => retained },
    '../../../lib/stormRelevance': { relevantLocations: () => ({ states: [], cities: [] }) },
    '../../../lib/nhcForecast': { getAdvisoryHistory: async () => [], getNhcForecast: async () => null },
    '../../../lib/riDetection': { detectRapidIntensification: () => null },
    '../../../lib/wind-speed': { formatWind: value => `${value} mph` },
    '../../../lib/weatherFeedStatus': status
  };
  return run.runInNewContext({ Astro: { params: { storm: slug }, url: new URL('https://www.hurricanetracker.cc/'), redirect: () => { throw Error('Unexpected redirect'); } },
    require: name => { assert.ok(name in imports, `Unexpected import ${name}`); return imports[name]; },
    fetch: async () => { if (payload instanceof Error) throw payload; return new Response(JSON.stringify(payload)); },
    exports: {}, Date, URL, Response, AbortController, setTimeout, clearTimeout, console: { error() {} }
  });
}
for (const page of stormTrackerPages) {
  for (const payload of [ {storms: [], fetchedAt: fresh()}, null, new Error('timeout'), {storms: [], fetchedAt:'2020-01-01'}, {storms:[{}],fetchedAt:fresh()} ]) {
    const actual = await renderState(page.slug, payload, [{ ...baseStorm, slug: page.slug, name: page.name, id: 'AL132025', lastSeen: '2025-10-01' }]);
    assert.equal(actual.isHistorical, true);
    assert.equal(actual.title, page.title);
    assert.equal(actual.description, page.description);
    assert.equal(actual.noindex, false);
    if (!actual.feedAvailable) assert.ok(actual.pageFaqs.some(f => f.answer.includes('could not be verified')));
  }
}
for (const classification of ['HU','PTC']) {
  const actual = await renderState('melissa', { storms: [{...baseStorm,classification}], fetchedAt:fresh() });
  assert.equal(actual.isHistorical, false);
  assert.equal(actual.noindex, false);
  assert.match(actual.title, classification === 'PTC' ? /Post-Tropical/ : /Current Position/);
  assert.notEqual(actual.title, stormTrackerPages.find(p=>p.slug==='melissa').title);
}
const staleActive = await renderState('melissa', { storms: [baseStorm], fetchedAt: '2020-01-01' });
assert.equal(staleActive.activeStorm, undefined);
assert.equal(staleActive.isHistorical, true);
const uncurated = await renderState('sample', { storms: [], fetchedAt:fresh() }, [{ ...baseStorm, name:'Sample',slug:'sample' }]);
assert.equal(uncurated.noindex, true);
assert.equal(uncurated.isHistorical, false);
console.log(`PASS: ${stormTrackerPages.length} historical identities under healthy, failed, stale and malformed feeds; active/post-tropical precedence; uncurated snapshot noindex.`);
