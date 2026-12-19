import {jinshengRise} from './jinsheng-grade.mjs'
import {inLongshanRoad} from '../src/app/longshan.js'
// 把可审阅的米制坐标、实数栅格和 WGS 84 矢量编译为浏览器需要的数据。
// 几何、树和道路保留稳定编号，单个街区的文件名不决定渲染顺序。
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { MeshoptEncoder } from 'meshoptimizer'
import {fitFrontage} from './frontages.mjs'
import { distanceField, masks } from './coast.mjs'

function files(root, stage) {
  const geo = join(root, 'data/landscape')
  const load = rel => fs.readFileSync(join(geo, rel))
  const rows = rel => {
    const file = rel + '.jsonl'
    const lines = load(file).toString('utf8').trim().split(/\r?\n/)
    return lines.filter(Boolean).map((line, i) => {
      try { return JSON.parse(line) }
      catch (cause) { throw Error(file + ' 第 ' + (i + 1) + ' 行无效', { cause }) }
    })
  }
  const folder = rel => fs.readdirSync(join(geo, rel)).sort()
    .filter(file => file.endsWith('.jsonl'))
    .flatMap(file => rows(rel + '/' + file.slice(0, -6)))
  function write(rel, data) {
    const file = join(stage, rel)
    fs.mkdirSync(dirname(file), { recursive: true })
    fs.writeFileSync(file, Buffer.isBuffer(data) ? data : JSON.stringify(data))
  }
  const site = (name, data) => write('anqing-river/dist/data/' + name, data)
  const json = (name, data) => site(name + '.json', data)
  const work = (name, data) => write('work/' + name + '.json', data)
  return { load, rows, folder, site, json, work, write }
}

function ordered(list, getKey, name) {
  list.sort((a, b) => getKey(a) - getKey(b))
  let previous = -1
  for (const row of list) {
    const key = getKey(row)
    assert(Number.isSafeInteger(key) && key > previous, name + ' 重复或无效序号 ' + key)
    previous = key
  }
  return list
}

// 区分地理数据归档与三维场景内的显示修订。每份 GeoJSON 都自带许可字段。
// 折行只为方便在 Git 差异中阅读，发布时恢复单行并用 gzip 压缩。
function vectors({ load, site, write }) {
  const names = ['areas-osm', 'oldtown', 'piers-osm', 'structures-osm',
    'transport-osm', 'water-model', 'water-s2']
  const layers = {}
  let roads, water
  for (const name of names) {
    const src = load('odbl/geographic/' + name + '.geojson').toString('utf8').replace(/\r?\n/g, '')
    const fc = JSON.parse(src)
    assert.equal(fc.type, 'FeatureCollection')
    assert.equal(fc.name, name)
    assert(fc.attribution.includes('© OpenStreetMap contributors') && fc.license_scope)
    assert(fc.features.length && fc.features.every(f => f.type === 'Feature' && f.id && f.geometry))
    const gz = gzipSync(src, { level: 9 })
    site(name + '.geojson.gz', gz)
    const ids = fc.features.map(f => f.id)
    layers[name] = { count: ids.length, ids: new Set(ids).size, bytes: gz.byteLength }
    if (name === 'transport-osm') roads = ids
    if (name === 'water-model') water = ids
  }
  write('checks/open-layers.json', { layers })
  return { roads, water }
}

function streets({ load, rows, folder, json, work }, sources) {
  const records = ordered(folder('odbl/streets'), r => r.order, '道路')
  const roads = [], dividers = {}, paving = {}, decks = {}, lighting = []
  for (const source of records) {
    const row=fitFrontage(source)
    const { order, osm, name, kind, width, lanes, oneWay, elevation, path } = row
    assert.equal(order, roads.length, '不能改变既有道路顺序')
    assert.equal(osm, sources.roads[order], '道路与 OSM 图层不一致，编号 ' + order)
    assert(Number.isFinite(width) && width > 0 && Number.isInteger(lanes) && lanes > 0)
    assert(typeof name === 'string' && typeof kind === 'string' && path.length >= 2)
    assert([0, 1].includes(oneWay) && [0, 1, 2].includes(elevation))
    // 运行时道路、水面仍使用 x 向东、北距为正。其余场景的 z 向南。
    const axis = path.map(([x, z]) => {
      assert(Number.isInteger(x * 10) && Number.isInteger(z * 10), '道路只支持 0.1 米精度')
      return [x, -z]
    })
    roads.push([osm, name, kind, width, lanes, oneWay, elevation, axis])
    if (row.divider) dividers[order] = row.divider
    if (row.section) paving[order] = row.section
    if (row.deck) decks[order] = row.deck
    if (row.lighting) lighting.push(order)
  }
  assert.equal(roads.length, sources.roads.length)
  json('roads', roads)
  json('dividers', dividers)
  json('paving', paving)
  work('deckspec', decks)
  const groups = { cross: [], signals: [], lights: [] }
  for (const row of folder('odbl/fixtures')) {
    assert(Object.hasOwn(groups, row.type) && [row.x, row.z, row.angle].every(Number.isFinite))
    if (row.type !== 'lights') assert(roads[row.road], '路口编号无效')
    groups[row.type].push(row)
  }
  for (const [type, list] of Object.entries(groups)) ordered(list, r => r.n, type)
  const crossing = r => [r.x, r.z, r.angle, r.width, r.road, r.mark]
  json('furniture', { cross: groups.cross.map(crossing) })
  json('fixture', {
    cross: groups.cross.filter(r => r.active).map(crossing),
    signals: groups.signals.map(r => [r.x, r.z, r.angle, r.width, r.road]),
    lights: groups.lights.filter(r=>!inLongshanRoad(r.x,r.z)).map(r => [
      // Keep the lamp on the west edge of the school crossing.
      r.n===954 ? -637.46 : r.x, r.z, r.angle, r.side, r.style]),
    roads: lighting
  })
  // 保留原始测量数值的精度书写，尤其是湖岸法线分量中的负零。
  function rowArray(path) {
    const lines = load(path + '.jsonl').toString('utf8').trim().split(/\r?\n/).filter(Boolean)
    for (const line of lines) assert(Array.isArray(JSON.parse(line)), path + ' 需要逐行数组')
    return Buffer.from('[' + lines.join(',') + ']')
  }
  for (const name of ['bund', 'piers', 'lake-edges', 'plates']) work(name, rowArray('odbl/' + name))
  for (const name of ['chun-planters', 'passages']) work(name, rowArray('model/' + name))
  for (const name of ['channel', 'river-grade', 'spaces']) json(name, rowArray('odbl/' + name))
  json('oldtown', JSON.parse(load('odbl/oldtown.json')))
  json('chart', {
    areas: rows('odbl/guide-areas'),
    blocks: rows('model/guide-buildings'),
    sites: rows('model/guide-sites')
  })
}

function objects({ load, rows, folder, site, work }) {
  // 只保留精细范围会加载的铺地组。原序号用作色彩种子，避免改一块影响其余街区。
  const yards = new Map()
  const pads = ordered(folder('pavement'), r => r[4], '铺地')
  for (const row of pads) {
    const [x, z, material, rings, seed] = row
    assert(Number.isInteger(material) && material >= 0 && material <= 4)
    assert(rings.length && rings.every(r => r.length >= 3))
    const k = x + ',' + z
    if (!yards.has(k)) yards.set(k, seed)
  }
  // 编号来自各个地块的独立配置，新增几何沿用该地块的名字。
  const tiles = JSON.parse(load('model/yard-tiles.json'))
  const groups = new Map()
  for (const [x, z, file] of tiles) {
    const k = x + ',' + z
    assert(/^y\d+\.glb$/.test(file) && !groups.has(k) && yards.has(k), '院落分块不匹配 ' + k)
    groups.set(k, [])
  }
  assert.equal(groups.size, yards.size, '院落分块和铺地数量不匹配')
  for (const pad of pads) groups.get(pad[0] + ',' + pad[1]).push(pad)
  work('grounds', tiles.flatMap(([x, z, file]) => groups.get(x + ',' + z).map(pad => [...pad, file])))

  function byte(n) {
    assert(Number.isInteger(n) && n >= 0 && n < 256, '颜色或类型值越界')
    return n
  }
  const canopy = rows('odbl/far-canopy')
  assert.equal(canopy.length, 360)
  site('canopy-line.bin', Buffer.from(canopy.flatMap(([x, ...bands], i) => {
    assert.equal(x, -5400 + i * 30)
    assert.equal(bands.length, 4)
    return bands.map(byte)
  })))
  // The south-facing sign, zebra crossing and the narrow commercial
  // entrance occupy former inferred planting positions. Keep the other rows.
  const cornerGaps=new Set([5450,5451,5452,5485,5486,5504,5278,5311,5312,3356,3357,3388,9768,9769,9813,14025])
  const trees = ordered(folder('trees'), r => r[0], '树木')
    .filter(([n,x,z])=>!cornerGaps.has(n)&&!inLongshanRoad(x,z))
  const woods = Buffer.alloc(trees.length * 8)
  for (const [i, [, x, z, h, type, tint, seed]] of trees.entries()) {
    assert([x, z, h].every(Number.isFinite) && h > 0)
    const p = i * 8
    woods.writeInt16LE(Math.round(3 * x), p)
    woods.writeInt16LE(Math.round(3 * z), p + 2)
    woods[p + 4] = byte(Math.round(10 * h))
    woods[p + 5] = byte(type)
    woods[p + 6] = byte(tint)
    woods[p + 7] = byte(seed)
  }
  site('woods.bin', woods)
  const vehicles = ordered(folder('vehicles'), r => r[0], '车辆')
  const traffic = Buffer.alloc(vehicles.length * 12)
  for (const [i, [, x, z, yaw, pitch, y, style, seed]] of vehicles.entries()) {
    assert([x, z, yaw, pitch, y].every(Number.isFinite) && style <= 7)
    const p = i * 12
    traffic.writeInt16LE(Math.round(3 * x), p)
    traffic.writeInt16LE(Math.round(3 * z), p + 2)
    traffic.writeInt16LE(Math.round(yaw * 10000), p + 4)
    traffic.writeInt16LE(Math.round(pitch * 10000), p + 6)
    traffic.writeUInt16LE(Math.round(y * 100), p + 8)
    traffic[p + 10] = byte(style)
    traffic[p + 11] = byte(seed)
  }
  site('vehicles.bin', traffic)
  for (const name of ['apron', 'land-small', 'metro', 'focus']) {
    const b = load('textures/' + name + '.webp')
    assert.equal(b.toString('ascii', 8, 12), 'WEBP')
    assert(!b.includes('EXIF') && !b.includes('XMP '), '地表纹理须移除元数据')
    site(name + '.webp', b)
  }
}

function pack(bytes, stride, mode = 'ATTRIBUTES') {
  assert.equal(bytes.length % stride, 0)
  return MeshoptEncoder.encodeGltfBuffer(bytes, bytes.length / stride, stride, mode, 0)
}
function header(values) {
  const b = Buffer.alloc(4 * values.length)
  values.forEach((n, i) => b.writeUInt32LE(n, i * 4))
  return b
}

function terrain({ load, rows, folder, json, site }) {
  const axes = JSON.parse(load('terrain/axes.json'))
  const w = axes.x.length, h = axes.z.length
  for (const a of [axes.x, axes.z]) assert(a.every((x, i) => !i || x > a[i - 1]), '地形格网需按坐标升序排列')
  const heights = folder('terrain/heights')
  assert.equal(heights.length, h)
  const bed = Buffer.alloc(w * h * 2)
  for (const [j, [z, values]] of heights.entries()) {
    assert.equal(z, axes.z[j])
    assert.equal(values.length, w)
    for (const [i, y] of values.entries()) {
      assert(Number.isFinite(y) && y >= 0 && y * 10 === Math.round(y * 10))
      bed.writeUInt16LE(Math.round((y + jinshengRise(axes.x[i],z)) * 10), 2 * (i + j * w))
    }
  }
  json('terrain', axes)
  site('terrain.bin', bed)

  // 以半开列区间标记被水面全部或部分占用的格子，河岸用显式三角形补齐。
  const wet = []
  let previous = -1
  for (const [j, intervals] of rows('terrain/wet-cells')) {
    assert(Number.isInteger(j) && j > previous && j < h - 1)
    let right = 0
    for (const [a, b] of intervals) {
      assert(Number.isInteger(a) && Number.isInteger(b) && a >= right && b > a && b <= w - 1)
      for (let i = a; i < b; i++) wet.push(j * (w - 1) + i)
      right = b
    }
    previous = j
  }
  const vertices = folder('terrain/shore-vertices')
  const positions = Buffer.alloc(12 * vertices.length)
  for (const [i, [x, y, z, type]] of vertices.entries()) {
    assert([0, 1, 2].includes(type) && [x, y, z].every(Number.isFinite))
    positions.writeInt32LE(Math.round(x * 1000), i * 12)
    positions.writeInt32LE(Math.round(z * 1000), i * 12 + 4)
    positions.writeInt32LE(4 * Math.round(y * 1000) + type, i * 12 + 8)
  }
  const faces = folder('terrain/shore-faces')
  const indices = Buffer.alloc(faces.length * 12)
  for (const [i, face] of faces.entries()) {
    assert.equal(face.length, 3)
    for (const [j, id] of face.entries()) {
      assert(Number.isInteger(id) && id >= 0 && id < w * h + vertices.length)
      indices.writeUInt32LE(id, 12 * i + 4 * j)
    }
  }
  const parts = [pack(header(wet), 4), pack(positions, 12), pack(indices, 4, 'TRIANGLES')]
  const meta = [w * h, wet.length, vertices.length, faces.length, ...parts.map(b => b.length)]
  site('shore.bin', Buffer.concat([header(meta), ...parts]))
}

function banks({ rows, site, write, json }, sources) {
  const water = rows('odbl/surface-water').map(({ id, kind, name, level, rings }, i) => {
    assert.equal(id, sources.water[i])
    assert(Number.isFinite(level) && rings.length && rings.every(r => r.length >= 3))
    return [kind, name, level, rings.map(r => r.map(([x, z]) => {
      assert(Number.isInteger(x * 20) && Number.isInteger(z * 20), '水面只支持 0.05 米精度')
      return [x, -z]
    }))]
  })
  assert.equal(water.length, sources.water.length)
  json('water', water)
  const channels = masks.map(([name, bounds, w, h, radius]) => {
    const data = distanceField(water, bounds, w, h, radius)
    // 原栅格的边界包含规则与共边处理有少量差异。每处校正记录旧值，
    // 更改过的岸线不应无条件覆盖成旧栅格。
    for (const [x, y, before, after] of rows('odbl/' + name + '-samples')) {
      assert([x, y, before, after].every(Number.isInteger))
      assert(x >= 0 && x < w && y >= 0 && y < h && after >= 0 && after <= 255)
      const k = y * w + x
      if (data[k] === before) data[k] = after
    }
    write('work/' + name + '.raw', data)
    return pack(data, 4)
  })
  site('distance.bin', Buffer.concat([header(channels.map(b => b.length)), ...channels]))
}

export async function hydrateLandscape(root, stage) {
  await MeshoptEncoder.ready
  const input = files(root, stage)
  const sources = vectors(input)
  streets(input, sources)
  objects(input)
  terrain(input)
  banks(input, sources)
}
