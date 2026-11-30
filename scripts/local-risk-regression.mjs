import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source = fs.readFileSync('src/components/LocalRiskWidget.astro', 'utf8').split('<script>')[1].split('</script>')[0];
const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };
function harness(fetcher) {
  const handlers = {};
  const feed = { innerHTML: '' };
  const input = { value: '33101', addEventListener: (key, fn) => handlers[key] = fn };
  const form = { querySelector: () => input, addEventListener: (key, fn) => handlers[key] = fn };
  const geo = { addEventListener: (_, fn) => handlers.geo = fn };
  const widget = { querySelector: sel => sel === '.locate-btn' ? geo : sel === '.local-risk-zip' ? form : feed };
  let position;
  vm.runInNewContext(source, { document: { querySelectorAll: () => [widget] }, navigator: { geolocation: { getCurrentPosition: fn => position = fn } }, fetch: fetcher, AbortSignal, Date, encodeURIComponent, encodeURI });
  return { feed, input, handlers, submit: () => handlers.submit({ preventDefault() {} }), locate: () => { handlers.geo(); position({ coords: { latitude: 25, longitude: -80 } }); } };
}
const response = data => ({ ok: true, json: async () => data });
const location = { latitude: 25, longitude: -80, stateName: 'Florida' };
for (const data of [{}, { features: null }, { features: [null] }, { features: [{ properties: {} }] }]) {
  const h = harness(async url => response(url.startsWith('/api/') ? location : data));
  h.submit(); await flush();
  assert.match(h.feed.innerHTML, /temporarily unavailable/);
  assert.doesNotMatch(h.feed.innerHTML, /No active/);
}
const empty = harness(async () => response({ features: [] }));
empty.locate(); await flush();
assert.match(empty.feed.innerHTML, /not an all-clear/);
assert.match(empty.feed.innerHTML, /Device location/);
const timeout = harness(async url => { if (url.startsWith('/api/')) return response(location); throw new DOMException('Timeout', 'TimeoutError'); });
timeout.submit(); await flush(); assert.match(timeout.feed.innerHTML, /temporarily unavailable/);
let resolveOld;
let calls = 0;
const race = harness(async (url, options) => {
  assert.ok(options.signal);
  if (url.startsWith('/api/')) return response(location);
  if (++calls === 1) return new Promise(resolve => resolveOld = resolve);
  return response({ features: [{ properties: { event: '<b>new</b>', severity: 'Severe' } }] });
});
race.submit(); await flush(); race.input.value = '33102'; race.submit(); await flush();
assert.match(race.feed.innerHTML, /&lt;b&gt;new&lt;\/b&gt;/);
const latest = race.feed.innerHTML;
resolveOld(response({ features: [] })); await flush(); assert.equal(race.feed.innerHTML, latest);
let resolveEdited;
const edit = harness(async url => url.startsWith('/api/') ? response(location) : new Promise(resolve => resolveEdited = resolve));
edit.submit(); await flush(); edit.handlers.input(); const changed = edit.feed.innerHTML;
resolveEdited(response({ features: [] })); await flush(); assert.equal(edit.feed.innerHTML, changed);
let alertsRequested = false;
const invalid = harness(async url => { if (!url.startsWith('/api/')) alertsRequested = true; return response({ latitude: 'invalid', longitude: -80 }); });
invalid.submit(); await flush(); assert.equal(alertsRequested, false); assert.match(invalid.feed.innerHTML, /Could not look up/);
for (const latitude of [null, '', ' ', true, '25oops', 91]) {
  const h = harness(async () => response({ latitude, longitude: '-80.1978' }));
  h.submit(); await flush(); assert.match(h.feed.innerHTML, /Could not look up/);
}
const strings = harness(async url => response(url.startsWith('/api/') ? { latitude: '25.7791', longitude: '-80.1978', stateName: 'Florida' } : { features: [] }));
strings.submit(); await flush(); assert.match(strings.feed.innerHTML, /not an all-clear/); assert.match(strings.feed.innerHTML, /ZIP 33101/);
console.log('Local risk regression passed: malformed, empty geolocation, timeout, request race, edit invalidation, coordinates, HTML escaping.');
