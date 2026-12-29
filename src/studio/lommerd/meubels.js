import { balk, kussen, draai, plaats } from './houtwerk'

/* Elk meubel staat met het midden op (0, 0, 0). Maten in cm. */

export function linde (l = 240, b = 100) { // eettafel
  const d = []
  const n = 5; const pl = (b - (n - 1) * 0.8) / n
  for (let i = 0; i < n; i++) d.push(balk([0, 73, -b / 2 + pl / 2 + i * (pl + 0.8)], [l, 4, pl]))
  const X = l / 2 - 26
  for (const x of [-X, X]) {
    d.push(balk([x, 69, 0], [9, 4, b - 12]))
    for (const z of [-1, 1]) d.push(balk([x, 35.5, z * (b / 2 - 17)], [9, 63, 9], [z * -7, 0, 0]))
    d.push(balk([x, 22, 0], [6, 8, b - 44]))
  }
  d.push(balk([0, 22, 0], [2 * X - 6, 9, 5]))
  return d
}

/** Linde uit elkaar: blad, twee onderstellen en de ligger. */
export function lindeDelen () {
  const x = linde(240, 100)
  const schuif = (d, dx, dy, dz) => ({ ...d, v: d.v.map(p => [p[0] + dx, p[1] + dy, p[2] + dz]) })
  return x.map((d, i) => i < 5 ? schuif(d, 0, 58, 0) : i < 9 ? schuif(d, -30, 0, 0) : i < 13 ? schuif(d, 30, 0, 0) : schuif(d, 0, 0, 0))
}

export function berm (l = 200) { // bank
  const d = []
  for (let i = 0; i < 3; i++) d.push(balk([0, 43.2, -13.2 + i * 13.2], [l, 3.6, 12.4]))
  const X = l / 2 - 20
  for (const x of [-X, X]) {
    d.push(balk([x, 39.4, 0], [7, 4, 36]))
    for (const z of [-1, 1]) d.push(balk([x, 18.7, z * 12], [7, 37.4, 6.5], [z * -6, 0, 0]))
  }
  d.push(balk([0, 34, 0], [2 * X - 7, 7, 4]))
  return d
}

export function twijg () { // eetkamerstoel, kijkt naar +z
  const d = []
  for (const x of [-1, 1]) {
    d.push(balk([x * 25, 32, 24], [4.4, 64, 4.4]))
    d.push(balk([x * 25, 42, -24.5], [4.4, 85, 4.4], [-7, 0, 0]))
    d.push(balk([x * 25, 65.4, 1], [6.4, 2.8, 57]))
    d.push(balk([x * 25, 40, 0], [3, 6, 43.4]))
  }
  d.push(balk([0, 40, 24], [45.6, 6, 3]))
  for (let i = 0; i < 6; i++) d.push(balk([0, 44.4, 22.2 - i * 8.2], [i === 0 ? 45 : 45.4, 2.4, 7.4]))
  for (let i = 0; i < 3; i++) d.push(balk([0, 58 + i * 10.5, -26.5 - i * 1.3], [45.6, 8.2, 2.2], [-7, 0, 0]))
  return d
}

export function luwte () { // loungestoel, kijkt naar +z
  const d = []
  for (const x of [-1, 1]) {
    d.push(balk([x * 36, 26.5, 34], [6, 53, 8]))
    d.push(balk([x * 36, 26.5, -30], [6, 53, 8]))
    d.push(balk([x * 36, 55, -1], [12, 4, 88]))
    d.push(balk([x * 36, 23, 2], [3.4, 11, 56]))
  }
  d.push(balk([0, 24, 34], [66, 11, 3.6]))
  for (let i = 0; i < 6; i++) d.push(balk([0, 28.6 - i * 1.55, 27 - i * 10], [66, 2.4, 8.4], [-8.8, 0, 0]))
  for (let i = 0; i < 5; i++) d.push(balk([0, 33 + i * 11.4, -28.5 - i * 4.6], [64, 9.6, 2.4], [-22, 0, 0]))
  d.push(kussen([0, 35.8, 4.5], 63, 64, 13, [-8.8, 0, 0]))
  d.push(kussen([0, 62, -26.5], 62, 13, 50, [-22, 0, 0]))
  return d
}

export function stronk () { // bijzettafel
  const d = []
  for (let i = 0; i < 4; i++) d.push(balk([0, 40.4, -18.9 + i * 12.6], [50, 3.2, 12]))
  for (const x of [-1, 1]) for (const z of [-1, 1]) d.push(balk([x * 20, 19.4, z * 20], [5, 38.8, 5]))
  for (const z of [-1, 1]) d.push(balk([0, 35, z * 20], [35, 6, 3]))
  for (const x of [-1, 1]) d.push(balk([x * 20, 35, 0], [3, 6, 35]))
  for (let i = 0; i < 4; i++) d.push(balk([0, 12.4, -12 + i * 8], [44, 1.8, 6.6]))
  return d
}

export function kruin () { // parasol
  const d = []
  d.push(draai([0, 0, 0], [[32, 0], [32, 6], [30, 7.5]], 'steen', 28))
  d.push(draai([0, 0, 0], [[4.6, 7.5], [4.6, 32]], 'staal', 14))
  d.push(draai([0, 0, 0], [[2.7, 32], [2.7, 219]], 'hout', 14))
  d.push(draai([0, 0, 0], [[150, 219], [150, 220], [8, 271], [1, 272]], 'doek', 8, [0, 0, 0], 0.5))
  for (let i = 0; i < 8; i++) { // baleinen en stutten
    const a = 22.5 + i * 45; const c = Math.cos(a * Math.PI / 180); const s = Math.sin(a * Math.PI / 180)
    d.push({ ...balk([c * 74, 217.6, s * 74], [140, 2.2, 2.6], [0, -a, 0]), geenSchaduw: true })
    d.push({ ...balk([c * 36, 202, s * 36], [72, 2, 2.2], [0, -a, 22]), geenSchaduw: true })
  }
  d.push(draai([0, 0, 0], [[4.4, 184], [4.4, 192]], 'hout', 14))
  d.push(draai([0, 0, 0], [[2.4, 272], [3.4, 276], [1.2, 283]], 'hout', 12))
  return d
}

export function kan (c) {
  return [
    draai(c, [[4.6, 0], [6.4, 2], [7.4, 5], [7.7, 8], [7.3, 11], [6.2, 14.4], [4.9, 17.6], [4.2, 20.4], [3.8, 23]], 'aarde', 36)
  ]
}
export const glas = c => draai(c, [[2.8, 0], [3.5, 9]], 'glas', 28)
export const schaal = c => draai(c, [[6.5, 0], [10.5, 1.6], [13.6, 4], [16, 8]], 'aarde', 40)
export { plaats }
