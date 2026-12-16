// 水面轮廓为 [东距, 北距]，边界以 5 厘米为单位。相邻水域可能共用线段。
// 在造岸前去掉共边，以免相邻水面之间出现虚假的河岸。
function boundary(water) {
  const edges = new Map()
  for (const [, , , rings] of water) for (const ring of rings) {
    let [ax, ay] = ring.at(-1)
    for (const [bx, by] of ring) {
      const forward = ax < bx || (ax === bx && ay < by)
      const a = forward ? [ax, ay, bx, by] : [bx, by, ax, ay]
      const key = a.join('/')
      if (edges.has(key)) edges.delete(key)
      else edges.set(key, a)
      ax = bx
      ay = by
    }
  }
  return edges.values()
}

// 采用像元中心，正号表示水面。先扫描线求内外，再在岸线周边计算
// 到真实线段的距离。只在有限的色带范围内计算，远处饱和到 0 或 255。
export function distanceField(water, bounds, width, height, radius) {
  const [west, south, east, north] = bounds
  const dx = (east - west) / width, dy = (north - south) / height
  const crossings = Array.from({ length: height }, () => [])
  const distances = new Float64Array(width * height).fill(radius ** 2)
  for (const [ax, ay, bx, by] of boundary(water)) {
    const ymin = Math.min(ay, by), ymax = Math.max(ay, by)
    const first = Math.max(0, Math.ceil((north - ymax) / dy - 0.5))
    const end = Math.min(height, Math.ceil((north - ymin) / dy - 0.5))
    const u = bx - ax, v = by - ay
    for (let j = first; j < end; j++) {
      const x = ax + u * ((north - (j + 0.5) * dy - ay) / v)
      crossings[j].push(Math.round((x - west) / dx))
    }
    const left = Math.max(0, Math.ceil((ax - radius - west) / dx - 0.5))
    const right = Math.min(width, Math.ceil((bx + radius - west) / dx - 0.5))
    const top = Math.max(0, Math.ceil((north - ymax - radius) / dy - 0.5))
    const bottom = Math.min(height, Math.ceil((north - ymin + radius) / dy - 0.5))
    const length2 = u * u + v * v
    if (!length2) continue
    for (let j = top; j < bottom; j++) {
      const y = north - (j + 0.5) * dy - ay
      for (let i = left; i < right; i++) {
        const x = west + (i + 0.5) * dx - ax
        const t = Math.min(1, Math.max(0, (x * u + y * v) / length2))
        const d = (x - u * t) ** 2 + (y - v * t) ** 2
        const k = j * width + i
        if (d < distances[k]) distances[k] = d
      }
    }
  }
  const field = Buffer.alloc(width * height)
  for (const [j, row] of crossings.entries()) {
    row.sort((a, b) => a - b)
    if (row.length % 2) throw Error('水域环未闭合，行 ' + j)
    let point = 0, polarity = -1
    for (let i = 0; i < width; i++) {
      while (i >= row[point]) {
        point++
        polarity = -polarity
      }
      const k = j * width + i
      const value = 127.5 + polarity * 127.5 * Math.sqrt(distances[k]) / radius
      field[k] = Math.round(value)
    }
  }
  return field
}
export const masks = [
  ['bank', [-32000, -19400, 24800, 22200], 3072, 2256, 93],
  ['bank-city', [-6640, -4008, 7696, 6744], 3072, 2304, 28]
]
