#!/usr/bin/env node
/**
 * round6.mjs — the sixth round of the review (2026-12-26): one more regional flag, and a new set `disasters`.
 *
 *   node scripts/photomesh-search/curation/round6.mjs            # dry run: counts and lists only
 *   node scripts/photomesh-search/curation/round6.mjs --write    # set files, disasters.json, the .jsonl lists, REVIEW.md
 *
 * Run after round5.mjs: every decision is taken on the set files of commit BEFORE6 (round 5 committed), so a second
 * run decides the same; the edits are made on the current files, entry by entry (matched by url). What it does:
 *   1. regional: the PG&E Diablo Canyon / San Simeon coast survey of 2013 (125 km of coast, about 12 points/m²) is
 *      flagged regional too (the owner finds it too coarse for its extent); Liechtenstein's national lidar stays open;
 *   2. disasters: FEMA's imagery-derived event point clouds and meshes (Civil Air Patrol flights processed with Site
 *      Scan for ArcGIS, after a hurricane, a flood, a tornado or a wildfire) leave pointclouds-world, esri-pointclouds,
 *      esri-pointclouds-intensity, photomeshes-world and esri-sites for a set of their own, disasters.json, each entry
 *      with an `event` ({ name, date, mission }). The mission is the one each item's summary names ("This PointCloud of
 *      … was produced by Site Scan during CAP_-_Hur_Ian_Sept_2022"), kept with the item's creation date in
 *      fema-missions.jsonl (public item fields, no owner); EVENTS below names the event of each mission. The test
 *      flights of the missions "CAP_-_Testing_CA" (Vacaville's "Test 1733 Images") and "CAP_-_Training" (a GoPro test)
 *      are dropped (drops.jsonl round 6); the Dixie Fire burn area flown in the testing mission and the PEMA river survey
 *      of the training mission are real areas and stay;
 *   3. REVIEW.md: round 6 on top, then rounds 5 to 1 as they were written.
 * FEMA's items are US federal government works (public domain in the United States, 17 U.S.C. § 105): the entries keep
 * that licence text, so `disasters` is listed with the open sets in aggregate-live.js.
 */
import fs from 'node:fs';
import path from 'node:path';
import { here, setDir, args, inline } from './lib.mjs';
import { setAt, fileAt } from './base.mjs';
import { featureOf } from './features.mjs';
import { licenceClass, licenceNonCommercial } from '../../../packages/tile-server/aggregate-licence.js';

const DAY = '2026-12-26';
const BEFORE6 = '381ac609';               // round 5, committed
const DIR = 'scripts/photomesh-search/curation';
const OPEN_FILES = ['cities', 'photomeshes-world', 'esri-sites', 'buildings-3d', 'plateau', 'esri-3d', 'heritage-meshes', 'openheritage3d', 'splats-world', 'japan-pointclouds', 'pointclouds-world', 'esri-pointclouds', 'esri-pointclouds-intensity', 'funes', 'small-scans'];
const NON_OPEN_FILES = ['vendor-meshes', 'vendor-scans', 'restricted-meshes', 'aerometrex', 'vexcel'];
const FILES = [...OPEN_FILES, ...NON_OPEN_FILES];
const n = (x) => x.toLocaleString('en-US');
const cls = (l) => (licenceNonCommercial(l) ? 'nc' : licenceClass(l));

// ── 1. regional ─────────────────────────────────────────────────────────────────────────────────────────────
const REGIONAL = [
  [/^PG&E Diablo Canyon \/ San Simeon coast 2013 lidar/, /^NOAA Office for Coastal Management/, 'PG&E’s 2013 lidar of the San Luis Obispo coast (Diablo Canyon to San Simeon, 125 km long, about 12 points/m² counted): too coarse for its extent (the owner’s decision, round 6)'],
];

// ── 2. disasters ────────────────────────────────────────────────────────────────────────────────────────────
const FEMA = /^FEMA\b/;
const missions = new Map(fs.readFileSync(path.join(here, 'fema-missions.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).map((r) => [r.url, r]));
// [mission (null: none named), test on { name, created }, event name, event date] — first match wins; null name: a test, dropped
const EVENTS = [
  ['CAP_-_Testing_CA', (x) => /Test 1733 Images/.test(x.name), null, 'a test flight (“Test 1733 Images”, Vacaville)'],
  ['CAP_-_Training', (x) => /GoPro/.test(x.name), null, 'a camera test (“GoPro Hi Res Test”)'],
  ['CAP_-_Testing_CA', (x) => /Dixie Fire/.test(x.name), 'Dixie Fire burn area (the fire of 2021, flown in July 2022)', '2021-07'],
  ['CAP_-_Training', (x) => /PEMA/.test(x.name), 'PEMA river survey, Pennsylvania (a training flight)', '2023-05'],
  ['CAP_-_Hur_Ian_Sept_2022', null, 'Hurricane Ian (Florida)', '2022-09'],
  ['CAP_-_TS_Nicole_Nov_2022', null, 'Hurricane Nicole (Florida)', '2022-11'],
  ['CAP_-_KY_Flooding_July_2022', null, 'Eastern Kentucky floods', '2022-07'],
  ['CAP_-_TS_Fiona_Sept_2022', null, 'Hurricane Fiona (Puerto Rico)', '2022-09'],
  ['CAP_-_Hur_Lee_Sep_2023', null, 'Hurricane Lee (Puerto Rico and St Croix, before landfall)', '2023-09'],
  ['CAP_-_CA_Storms_Jan_2023', null, 'California winter storms and floods', '2023-01'],
  ['CAP_-_CA_Storms_JAN_2023', null, 'California winter storms and floods', '2023-01'],
  ['CAP_-_PA_Storms_Aug_2023', null, 'Pennsylvania storms (York and Lancaster counties)', '2023-08'],
  ['CAP_-_HI_Wildfires_Aug_2023', null, 'Maui wildfires', '2023-08'],
  ['CAP_-_Hur_Hilary_Aug_2023', null, 'Tropical Storm Hilary (Coachella Valley)', '2023-08'],
  ['Polk_County_Tornado', null, 'Polk County tornado (Livingston, Texas)', '2022'],
  ['CAP_-_Spring_Storms_2024', (x) => /BARTLESVILLE|BARNSDALL/i.test(x.name), 'Bartlesville and Barnsdall tornado (Oklahoma)', '2024-05-06'],
  ['CAP_-_Spring_Storms_2024', (x) => x.created <= '2024-05-06', 'Tornadoes of 26–28 April 2024 (Nebraska, Iowa, Oklahoma)', '2024-04'],
  ['CAP_-_Spring_Storms_2024', (x) => x.created > '2024-05-06', 'Southeast Texas floods (San Jacinto River, Lake Houston)', '2024-05'],
  [null, (x) => /Nashville Tornado/.test(x.name), 'Nashville tornado', '2020-03-03'],
];
const eventOf = (e) => {
  const m = missions.get(e.url); if (!m) return undefined;
  const r = EVENTS.find(([mi, t]) => mi === m.mission && (!t || t({ name: e.name, created: m.created })));
  if (!r) throw new Error(`no event for ${e.name} (${m.mission})`);
  return r[2] ? { name: r[2], date: r[3], ...(m.mission ? { mission: m.mission } : {}) } : { test: r[3], mission: m.mission };
};

// ── run ─────────────────────────────────────────────────────────────────────────────────────────────────────
const base = new Map(FILES.map((s) => [s, setAt(BEFORE6, s)]));
const flagged = [], drops = [], moves = [], toDisasters = [];
const decide = new Map(FILES.map((s) => [s, new Map()]));   // set → Map(url → { regional?, drop?, move? })
for (const [set, json] of base) {
  const d = decide.get(set);
  for (const e of json.entries) {
    const prov = e.provider ?? '', f = featureOf(set, e);
    if (FEMA.test(prov)) {
      const ev = eventOf(e);
      if (!ev) throw new Error(`FEMA entry without a mission: ${e.name}`);
      if (ev.test) {
        drops.push({ set, name: e.name, url: e.url, category: 'test', reason: `FEMA: ${ev.test} in the mission ${ev.mission}, not an event (round 6)`, round: 6, kind: f.kind, widthM: f.size.long != null ? Math.round(f.size.long) : null, org: 'FEMA' });
        d.set(e.url, { drop: true });
        continue;
      }
      moves.push({ from: set, to: 'disasters', name: e.name, url: e.url, event: ev.name, round: 6 });
      toDisasters.push({ set, e, ev, kind: f.kind, km: f.size.long != null ? f.size.long / 1000 : null });
      d.set(e.url, { move: 'disasters', event: ev });
      continue;
    }
    const r = REGIONAL.find(([nm, pv]) => nm.test(e.name) && (!pv || pv.test(prov)));
    if (r) { flagged.push({ set, name: e.name, url: e.url, reason: r[2], publisher: prov.replace(/ \(.*$/, ''), widthM: Math.round(f.size.long ?? 0), licence: cls(e.licence), round: 6 }); if (e.regionalReason !== r[2]) d.set(e.url, { regional: r[2] }); }
  }
}
if (flagged.length !== REGIONAL.length) throw new Error(`regional: ${flagged.length} matched, ${REGIONAL.length} rules`);
const by = (list, key) => { const m = new Map(); for (const x of list) { const k = key(x); m.set(k, (m.get(k) ?? 0) + 1); } return [...m].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]))); };
const licences = by(toDisasters, (x) => cls(x.e.licence));
console.log(`regional: ${flagged.map((x) => x.name).join('; ')}`);
console.log(`disasters: ${toDisasters.length} (${by(toDisasters, (x) => x.set).map(([k, v]) => `${k} ${v}`).join(', ')}); licence classes ${licences.map(([k, v]) => `${k} ${v}`).join(', ')}`);
console.log(`drops: ${drops.length} (${drops.map((x) => x.name).join('; ')})`);
for (const [k, v] of by(toDisasters, (x) => `${x.ev.date} ${x.ev.name}`).sort((a, b) => a[0].localeCompare(b[0]))) console.log(`  ${v}  ${k}`);

// ── write ───────────────────────────────────────────────────────────────────────────────────────────────────
function applyRegional(e, reason) {
  if (e.regional) return e.regionalReason === reason ? e : { ...e, regionalReason: reason };
  const o = {}; let done = false;
  for (const [k, v] of Object.entries(e)) { if (!done && (k === 'tiler' || k === 'url')) { o.regional = true; o.regionalReason = reason; done = true; } o[k] = v; }
  if (!done) { o.regional = true; o.regionalReason = reason; }
  return o;
}
/** The entry with its event, before `licence` (or `provider` / `url`); any regional flag removed. */
function withEvent(e, ev) {
  const { regional, regionalReason, event, ...rest } = e;
  const o = {}; let done = false;
  for (const [k, v] of Object.entries(rest)) { if (!done && (k === 'licence' || k === 'provider' || k === 'url')) { o.event = ev; done = true; } o[k] = v; }
  if (!done) o.event = ev;
  return o;
}
const readLines = (set) => {
  const file = path.join(setDir, `${set}.json`), text = fs.readFileSync(file, 'utf8'), eol = text.includes('\r\n') ? '\r\n' : '\n', json = JSON.parse(text), lines = text.split(eol);
  const h = lines.findIndex((l) => /^\s*"entries": \[/.test(l)), body = lines.slice(h + 1, h + 1 + json.entries.length);
  if (!body.every((l, i) => l.replace(/,$/, '') === `    ${inline(json.entries[i])}`)) throw new Error(`${set}: not one entry per line`);
  return { file, eol, json, lines, h, body };
};
const writeLines = ({ file, eol, json, lines, h }, rows, before) => {
  let head = lines.slice(0, h + 1);
  if (rows.length !== before) head = head.map((l) => (l.startsWith('  "label": ') && l.includes(`(${n(before)})`) ? l.replace(`(${n(before)})`, `(${n(rows.length)})`) : l));
  const out = [...head, ...rows.map((l, i) => (i < rows.length - 1 ? `${l},` : l)), ...lines.slice(h + 1 + json.entries.length)].join(eol);
  if (JSON.parse(out).entries.length !== rows.length) throw new Error(`${file}: wrote the wrong number of entries`);
  fs.writeFileSync(file, out);
};
if (args.write) {
  const stat = {}, incoming = [];
  for (const set of FILES) {
    const d = decide.get(set); if (!d.size) continue;
    const L = readLines(set), rows = [];
    let changed = 0, dropped = 0, moved = 0;
    L.json.entries.forEach((e, i) => {
      const x = d.get(e.url);
      if (x?.drop) { dropped++; return; }
      if (x?.move) { moved++; incoming.push(withEvent(e, x.event)); return; }
      const a = x && 'regional' in x ? applyRegional(e, x.regional) : e;
      if (a !== e) changed++;
      rows.push(a === e ? L.body[i].replace(/,$/, '') : `    ${inline(a)}`);
    });
    if (!changed && !dropped && !moved) continue;
    writeLines(L, rows, L.json.entries.length);
    stat[set] = { changed, dropped, moved };
  }
  console.log('set files:', Object.entries(stat).map(([k, v]) => `${k} ${v.changed} changed${v.dropped ? `, ${v.dropped} dropped` : ''}${v.moved ? `, ${v.moved} moved out` : ''}`).join('; ') || 'nothing to change');

  // disasters.json: built from round 5's entries each run (the same on a second run), by event date then name
  const file = path.join(setDir, 'disasters.json');
  const list = toDisasters.map((x) => withEvent(x.e, x.ev)).sort((a, b) => a.event.date.localeCompare(b.event.date) || a.event.name.localeCompare(b.event.name) || a.name.localeCompare(b.name));
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
  const kinds = by(toDisasters, (x) => x.kind), events = new Set(list.map((e) => e.event.name)).size;
  const head = {
    label: `Disasters (${n(list.length)}) — FEMA’s point clouds and meshes of disaster areas (hurricanes, floods, tornadoes, wildfires, 2020 to 2024), made from Civil Air Patrol aerial imagery with Site Scan for ArcGIS; US federal government works, public domain in the United States`,
    provider: 'FEMA (ArcGIS Online)',
    attribution: '© FEMA',
    source: 'FEMA’s ArcGIS Online scene layers found by the photomesh search (2026-12-06 onwards), moved out of pointclouds-world, esri-pointclouds, esri-pointclouds-intensity, photomeshes-world and esri-sites by the review of 2026-12-26 (scripts/photomesh-search/curation/round6.mjs); each entry’s event is named from the mission its item names (fema-missions.jsonl).',
    note: `${events} events, ${kinds.map(([k, v]) => `${v} ${k === 'pointcloud' ? 'point clouds' : k === 'mesh' ? 'meshes' : k}`).join(', ')}. Photogrammetric (RGB, no lidar intensity), a few points per m², flown a few days after each event. Listed with the open sets, so open and world take them. Bounds are the ones baked before the move.`,
  };
  if (old) for (const k of ['boundsBakedAt', 'footprintsBakedAt']) if (old[k]) head[k] = old[k];
  const text = `{\n${Object.entries(head).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n')}\n  "entries": [\n${list.map((e, i) => `    ${inline(e)}${i < list.length - 1 ? ',' : ''}`).join('\n')}\n  ]\n}\n`;
  JSON.parse(text);
  fs.writeFileSync(file, text);
  console.log(`disasters.json: ${list.length} entries`);

  const jsonl = (t) => t.split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const at = (f) => jsonl(fileAt(BEFORE6, `${DIR}/${f}`));
  const jl = (f, rows) => fs.writeFileSync(path.join(here, f), rows.map((r) => JSON.stringify(r)).join('\n') + (rows.length ? '\n' : ''));
  jl('drops.jsonl', [...at('drops.jsonl'), ...drops]);
  jl('moves.jsonl', [...at('moves.jsonl'), ...moves]);
  jl('regional.jsonl', [...at('regional.jsonl'), ...flagged]);

  // ── REVIEW.md ───────────────────────────────────────────────────────────────────────────────────────────
  const cell = (t, max = 110) => String(t ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim().slice(0, max);
  const evRows = [...new Map(list.map((e) => [e.event.name, e.event])).values()].map((ev) => {
    const l = toDisasters.filter((x) => x.ev.name === ev.name);
    return `| ${ev.name} | ${ev.date} | ${ev.mission ?? '–'} | ${l.filter((x) => x.kind === 'pointcloud').length} | ${l.filter((x) => x.kind !== 'pointcloud').length} | ${by(l, (x) => x.set).map(([k, v]) => `${k} ${v}`).join(', ')} |`;
  });
  const earlier = fileAt(BEFORE6, `${DIR}/REVIEW.md`).replace(/\r\n/g, '\n').replace(/^# .*$/m, '## Rounds 5 to 1, as round5.mjs wrote them on 2026-12-26');
  const md = `# Review of the aggregate sets: round 6 (${DAY}), then rounds 5 to 1

Written by \`round6.mjs\`. Round 6 starts from the sets and lists of commit ${BEFORE6} (round 5).

- \`disasters.json\`: a new set, ${n(list.length)} entries; their moves are in \`moves.jsonl\` (\`to: "disasters"\`, round 6).
- \`drops.jsonl\`, \`regional.jsonl\`: round 6's rows carry \`round: 6\`.

## Round 6: regional

${flagged.map((x) => `- ${x.name} (${x.set}): ${x.reason}`).join('\n')}

Liechtenstein's national lidar (about 21 points/m²) stays unflagged.

## Round 6: disasters

FEMA's ${n(list.length + drops.length)} entries are Civil Air Patrol flights after a disaster, processed with Site Scan for
ArcGIS: photogrammetric point clouds and meshes (RGB, no lidar intensity). Each item names its mission in its summary
("produced by Site Scan during CAP_-_Hur_Ian_Sept_2022"); \`fema-missions.jsonl\` keeps that name and the item's
creation date, and each entry of \`disasters.json\` has an \`event\`: its name and date (the event's month, or day), and the
mission. The entries keep their licence text, a US federal government work (public domain in the United States),
so \`disasters\` is listed with the open sets: \`open\` and \`world\` take them (licence classes: ${licences.map(([k, v]) => `${k} ${v}`).join(', ')}).

| event | date | mission | point clouds | meshes | moved from |
|---|---|---|--:|--:|---|
${evRows.join('\n')}

Dropped, ${drops.length} tests:

${drops.map((x) => `- ${x.name} (${x.set}): ${cell(x.reason, 160)}`).join('\n')}

The Dixie Fire burn area was flown in the mission "CAP_-_Testing_CA" and the PEMA river survey in "CAP_-_Training",
but both cover a real area and stay. Livingston's "Rocky Creek" layers are the mission "Polk_County_Tornado", not a
test: they stay.

${earlier}`;
  fs.writeFileSync(path.join(here, 'REVIEW.md'), md);
  console.log('written');
}
