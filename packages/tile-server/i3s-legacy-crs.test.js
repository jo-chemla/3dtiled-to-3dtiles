// An I3S 1.6 / 1.7 layer may carry no `spatialReference` and name its CRS in `store.indexCRS` / `store.vertexCRS`
// instead, or nowhere, with an extent in degrees. Vricon's Stockholm mesh ("SIM__4326__SE_Stockholm__Vricon_i3s17",
// tilesqa.arcgis.com) is one: read as a local frame, its node centres (lon, lat, height) were taken for metres and the
// mesh sat at the Earth's centre, its baked sphere [18.104, 59.306, 29.014, 2305]. No network.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import { i3sLayerWkid, i3sTileset } from './i3s-live.js';
import { ecefToLlh } from '../core/index.js';

// the store of the Vricon layer, as its SceneServer answers it (2026-12-26)
const EXTENT = [18.07252105147208, 59.29272128780601, 18.13604538293318, 59.31839592541648];
const vricon = (store = {}) => ({ id: 0, layerType: 'IntegratedMesh', store: { profile: 'meshpyramids', version: '1.7', rootNode: './nodes/root', extent: EXTENT, ...store }, nodePages: { nodesPerPage: 64, lodSelectionMetricType: 'maxScreenThresholdSQ' } });

test('i3sLayerWkid: spatialReference first, then the CRS a 1.6 / 1.7 store names, then an extent in degrees', () => {
  assert.equal(i3sLayerWkid({ spatialReference: { wkid: 102100, latestWkid: 3857 } }), 3857);
  assert.equal(i3sLayerWkid({ store: { spatialReference: { wkid: 4326 } } }), 4326);
  assert.equal(i3sLayerWkid(vricon({ indexCRS: 'http://www.opengis.net/def/crs/EPSG/0/4326', vertexCRS: 'http://www.opengis.net/def/crs/EPSG/0/4326' })), 4326);
  assert.equal(i3sLayerWkid(vricon({ indexCRS: 'http://www.opengis.net/def/crs/EPSG/0/3006' })), 3006);
  // no CRS named anywhere: an extent of a few hundredths of a degree is lon/lat
  assert.equal(i3sLayerWkid(vricon()), 4326);
  // a local frame in metres: an extent of more than a degree, or whole numbers, or out of lon/lat range
  assert.equal(i3sLayerWkid({ store: { extent: [-25.5, -12.25, 25.5, 12.25] } }), undefined);
  assert.equal(i3sLayerWkid({ store: { extent: [0, 0, 1, 1] } }), undefined);
  assert.equal(i3sLayerWkid({ store: { extent: [500000.5, 6500000.5, 500200.5, 6500100.5] } }), undefined);
  assert.equal(i3sLayerWkid({}), undefined);
});

test('a 1.7 layer that names EPSG:4326 only in its store is placed at its longitude and latitude', async (t) => {
  const obb = { center: [18.104290852463745, 59.305562510285405, 29.014279936440289], halfSize: [1808.27148, 1429.18579, 50.9730797], quaternion: [0.147394627, 0.21069099, 0.78310287, 0.566245496] };
  const page = { nodes: [{ index: 0, obb, children: [] }] };
  for (const [name, store] of [['indexCRS', { indexCRS: 'http://www.opengis.net/def/crs/EPSG/0/4326' }], ['extent', {}]]) {
    const layer = vricon(store);
    const server = http.createServer((req, res) => {
      const p = new URL(req.url, 'http://x').pathname;
      const body = { [`/${name}/SceneServer/layers/0`]: JSON.stringify(layer), [`/${name}/SceneServer/layers/0/nodepages/0`]: JSON.stringify(page) }[p];
      if (body === undefined) { res.writeHead(404); return res.end(); }
      res.end(body);
    }).listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => new Promise((r) => { server.close(r); server.closeAllConnections(); }));
    const ts = await i3sTileset(`http://127.0.0.1:${server.address().port}/${name}/SceneServer/layers/0`);
    const bv = ts.root.boundingVolume;
    const c = bv.box ? bv.box.slice(0, 3) : bv.sphere.slice(0, 3);
    const m = ts.root.transform;
    const ecef = m ? [m[12] + m[0] * c[0] + m[4] * c[1] + m[8] * c[2], m[13] + m[1] * c[0] + m[5] * c[1] + m[9] * c[2], m[14] + m[2] * c[0] + m[6] * c[1] + m[10] * c[2]] : c;
    assert.ok(Math.hypot(...ecef) > 6.3e6, `${name}: the root is on the Earth's surface, not at its centre`);
    const [lon, lat] = ecefToLlh(...ecef);
    assert.ok(Math.abs(lon - 18.104) < 0.01 && Math.abs(lat - 59.306) < 0.01, `${name}: the root is at Södermalm (${lon}, ${lat})`);
  }
});

// A point-cloud layer of I3S 1.x (store.index.nodePerIndexBlock, no nodePages) names each node page by its first node's
// index: nodepages/0, nodepages/64, … (Esri's MADRID_LiDAR, ThinLAS_TEO, Helsinki LAS). Asked by page number, every
// page after the first was a 404, and the tree stopped at the nodes of page 0.
test('a PCSL 1.x layer: node pages named by their first node, the tree goes past page 0', async (t) => {
  const obb = (x, h) => ({ center: [500000 + x, 4700000, 100], halfSize: [h, h, 50], quaternion: [0, 0, 0, 1] });
  const layer = { id: 0, layerType: 'PointCloud', spatialReference: { wkid: 25830, latestWkid: 25830 }, store: { profile: 'PointCloud', version: '1.6', extent: [499000, 4699000, 501000, 4701000], index: { nodeVersion: 1, boundingVolumeType: 'obb', nodePerIndexBlock: 64, href: './nodepages' } } };
  const page0 = { nodes: [{ resourceId: 0, obb: obb(0, 1000), firstChild: 64, childCount: 2, pointCount: 10 }] };
  const page64 = { nodes: [{ resourceId: 64, obb: obb(-500, 500), childCount: 0, pointCount: 10 }, { resourceId: 65, obb: obb(500, 500), childCount: 0, pointCount: 10 }] };
  const asked = [];
  const server = http.createServer((req, res) => {
    const p = new URL(req.url, 'http://x').pathname.replace(/\.json$/, '');
    asked.push(p);
    const body = { '/p/SceneServer/layers/0': JSON.stringify(layer), '/p/SceneServer/layers/0/nodepages/0': JSON.stringify(page0), '/p/SceneServer/layers/0/nodepages/64': JSON.stringify(page64) }[p];
    if (body === undefined) { res.writeHead(404); return res.end(); }
    res.end(body);
  }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((r) => { server.close(r); server.closeAllConnections(); }));
  const ts = await i3sTileset(`http://127.0.0.1:${server.address().port}/p/SceneServer/layers/0`);
  let tiles = 0; const walk = (x) => { tiles++; (x.children ?? []).forEach(walk); }; walk(ts.root);
  assert.ok(asked.includes('/p/SceneServer/layers/0/nodepages/64'), 'the second page is asked for by its first node');
  assert.ok(!asked.includes('/p/SceneServer/layers/0/nodepages/1'), 'never by its number');
  assert.ok(tiles >= 3, `the two children of the root are in the tree (${tiles} tiles)`);
});
