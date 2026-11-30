import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
const origin = process.argv[2];
if (!origin) throw Error('Supply local SSR or production origin');
const js = ts.transpileModule(fs.readFileSync('src/data/stormPages.ts','utf8'), { compilerOptions:{module:ts.ModuleKind.ES2022} }).outputText;
const { stormTrackerPages } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
const decode = value => value.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"');
for (const page of stormTrackerPages) {
  const response = await fetch(new URL(`/hurricane-tracker/storm/${page.slug}/`,origin));
  assert.equal(response.status,200);
  const html = await response.text();
  // Run while the known historical names are absent from the live feed; otherwise
  // current mode legitimately takes precedence and needs separate fixture tests.
  assert.equal(decode(html.match(/<title>(.*?)<\/title>/s)[1]),`${page.title} | HurricaneHub`);
  assert.ok(html.indexOf('id="historical-report-title"') < html.indexOf('id="live-status"'));
  assert.ok(!html.includes(`Check ${page.name} Impacts Near You`));
  assert.ok(!html.includes('id="tracking-plan"'));
  assert.ok(html.includes(page.historicalReport.stormId));
  assert.ok(html.includes('index,follow,max-snippet:'));
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>{ const value=JSON.parse(m[1]);return value['@graph']??[value]; });
  assert.ok(schemas.some(v=>v['@type']==='Article'&&v.headline===page.title));
}
for (const [old,target] of [['preparedness-checklist','hurricane-emergency-kit-checklist'],['evacuation-plan','hurricane-evacuation-checklist']]) {
  for (const method of ['GET','HEAD']) {
    const response = await fetch(new URL(`/hurricane-tracker/${old}/?ref=retention-test`,origin),{method,redirect:'manual'});
    assert.equal(response.status,301);
    const expected = new URL(`https://www.hurricanetracker.cc/blog/${target}/?ref=retention-test`);
    // Middleware preserves a local development port; production has none.
    expected.port = new URL(origin).port;
    const location = response.headers.get('location');
    assert.ok(location, '301 must provide a Location header');
    // Cloudflare static redirects may emit a valid relative Location.
    assert.equal(new URL(location, response.url).href, expected.href);
  }
  assert.equal((await fetch(new URL(`/blog/${target}/`,origin))).status,200);
}
const sitemap = await (await fetch(new URL('/sitemap.xml',origin))).text();
for(const old of ['preparedness-checklist','evacuation-plan']) assert.ok(!sitemap.includes(`/hurricane-tracker/${old}/`));
for(const state of ['virginia','new-york']) {
 const response=await fetch(new URL(`/state/${state}/preparedness/`,origin));assert.equal(response.status,200);const html=await response.text();assert.ok(html.includes('id="household-record"'));assert.ok(html.includes('Source check 2026-11-30'));
}
console.log(`PASS: six historical SSR identities and ordering, two GET/HEAD 301s and targets, sitemap removal, two state planning records. ${origin}`);
