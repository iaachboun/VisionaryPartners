import { maakScene, tak, rng, meng, draai } from './houtwerk'
import { linde, lindeDelen, berm, twijg, luwte, stronk, kruin, kan, glas, schaal, plaats } from './meubels'

export const ZON = [0.5, -0.8, -0.38]
export const KLEUR = { stof: '#6b3145', doek: '#dcdccb', steen: '#a3ab9e', staal: '#2b3230', aarde: '#e6e8d6', glas: '#c9dcd2', pruim: '#7a3650', blad: '#5f7d45' }
const nf = x => Math.round(x * 10) / 10

/** Takken die precies boven een doelpunt hangen, zodat hun schaduw daar valt. */
function lommer (lijst, ver = 260) {
  const uit = []
  lijst.forEach(([x, y, z, hoek, lengte, blad = 13, dicht = 0.72, niveau = 2], i) => {
    uit.push(...tak({ o: [x - ZON[0] * ver, y - ZON[1] * ver, z - ZON[2] * ver], zon: ZON, hoek, lengte, blad, dicht, niveau, seed: i * 31 + 5 }))
  })
  return uit
}

/** Echt gebladerte op de voorgrond, plat getekend met nerf en lichte helft. */
export function gebladerte (lijst, tinten = ['#54753f', '#6d8f4a', '#86a558', '#a3bb67']) {
  let uit = ''
  lijst.forEach(([x, y, hoek, lengte, blad, seed]) => {
    const r = rng(seed)
    const delen = tak({ o: [0, 0, 0], zon: [0, 0, -1], hoek, lengte, blad, seed, dicht: 0.92 })
    const P = delen.map(d => d.map(p => [x + p[0], y - p[1]]))
    const tw = P.filter(p => p.length === 4)
    uit += `<path d="${tw.map(p => 'M' + p.map(q => nf(q[0]) + ' ' + nf(q[1])).join('L') + 'Z').join('')}" fill="#4b4a35" stroke="#4b4a35" stroke-width="1.2"/>`
    P.filter(p => p.length > 4).forEach(p => {
      const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const s = q => nf(q[0]) + ' ' + nf(q[1])
      const helft = k => 'M' + s(k[0]) + `Q${s(k[1])} ${s(m(k[1], k[2]))}Q${s(k[2])} ${s(m(k[2], k[3]))}Q${s(k[3])} ${s(m(k[3], k[4]))}Q${s(k[4])} ${s(k[5])}Z`
      const c = tinten[Math.floor(r() * tinten.length)]
      const een = [p[0], p[1], p[2], p[3], p[4], p[5]]
      const twee = [p[0], p[9], p[8], p[7], p[6], p[5]]
      uit += `<path d="${helft(een)}" fill="${c}"/><path d="${helft(twee)}" fill="${meng(c, '#1f3a2c', 0.2)}"/>`
      const nerf = [0.25, 0.45, 0.65].map((t, i) => { const o = [p[0][0] + (p[5][0] - p[0][0]) * t, p[0][1] + (p[5][1] - p[0][1]) * t]; return `M${s(o)}L${s(m(p[2 + i], m(p[2 + i], o)))}M${s(o)}L${s(m(p[8 - i], m(p[8 - i], o)))}` }).join('')
      uit += `<path d="M${s(p[0])}L${s(p[5])}${nerf}" fill="none" stroke="#dbe3a6" stroke-opacity=".45" stroke-width="${nf(blad * 0.022)}"/>`
    })
  })
  return uit
}

/** Tegelvoegen van het terras. */
function voegen (proj, x0, x1, z0, z1, s) {
  let d = ''
  let rij = 0
  for (let z = z0; z < z1; z += s, rij++) {
    d += 'M' + proj([x0, 0, z]).map(nf).join(' ') + 'L' + proj([x1, 0, z]).map(nf).join(' ')
    for (let x = x0 + (rij % 2) * s * 0.7; x < x1; x += s * 1.4) d += 'M' + proj([x, 0, z]).map(nf).join(' ') + 'L' + proj([x, 0, z + s]).map(nf).join(' ')
  }
  return d
}

let hero
export function heroScene () {
  if (hero) return hero
  const RY = -14
  const T = [146, 0, 240]
  const tafel = plaats(linde(240, 100), T, RY)
  const opTafel = plaats([
    ...kan([-34, 75, -10]), glas([-10, 75, 14]), glas([-60, 75, 12]), schaal([46, 75, -4]),
    ...[[39.5, 85.4, -8], [48, 85.4, -9], [52.5, 85.2, -1], [43.5, 85.2, 1.5], [46.5, 92, -4]].map(c => draai(c, [[1.4, -4.2], [3.1, -3.2], [4.3, -1.2], [4.5, 0.6], [3.9, 2.4], [2.6, 3.7], [1, 4.3]], 'pruim', 22))
  ], T, RY)
  const bank = plaats(berm(180), [T[0] - 22, 0, T[2] + 88], RY)
  const stoel1 = plaats(twijg(), [T[0] - 48 - 20, 0, T[2] - 86], RY + 5)
  const stoel2 = plaats(twijg(), [T[0] + 46 - 20, 0, T[2] - 74], RY - 7)
  const bladeren = lommer([
    // wand
    [-430, 390, 0, -22, 330, 17, 0.62], [-130, 420, 0, -40, 300, 17, 0.62], [440, 330, 0, 196, 330, 17, 0.62], [-470, 150, 0, 10, 190, 16, 0.62],
    // tafel en bank
    [10, 75, 300, 10, 130, 11, 0.6], [290, 75, 262, 178, 120, 11, 0.6], [40, 45, 350, 8, 120, 10, 0.6],
    // vloer
    [-440, 0, 270, 14, 260, 16, 0.62], [-240, 0, 90, -8, 230, 16, 0.62], [-120, 0, 470, 20, 210, 14, 0.62], [380, 0, 400, 168, 200, 14, 0.62]
  ])
  const s = maakScene({ cam: { f: 1550, x: 0, y: 168, z: 900, X: 720, Y: 326, seed: 11 }, delen: [...tafel, ...opTafel, ...bank, ...stoel1, ...stoel2], zon: ZON, bladeren })
  const g = s.grond([[-520, 0], [520, 0], [520, 640], [-520, 640]])
  const w = s.wand([[-520, 0], [520, 0], [520, 420], [-520, 420]])
  hero = { s, vloerY: s.proj([0, 0, 0])[1], g, w, voeg: voegen(s.proj, -560, 560, 0, 640, 60) }
  return hero
}

/** Losse meubels, allemaal op dezelfde schaal: 2 eenheden per cm. */
const vormen = { linde: () => linde(), berm: () => berm(), twijg, luwte, stronk, kruin }
const cache = {}
export function meubelScene (id) {
  if (cache[id]) return cache[id]
  const s = maakScene({ cam: { f: 2400, x: 0, y: 175, z: 1200, X: 0, Y: 0, seed: 3 }, delen: plaats(vormen[id](), [0, 0, 0], id === 'kruin' ? 0 : id === 'linde' || id === 'berm' ? -16 : -28), zon: ZON })
  const [a, b, c, d] = s.kader()
  cache[id] = { s, b: c - a, h: d - b, kader: [a, b, c - a, d - b].map(nf).join(' '), schaduw: s.grond([[-500, -500], [500, -500], [500, 300], [-500, 300]])[0] }
  return cache[id]
}

export function delenScene () {
  const s = maakScene({ cam: { f: 2400, x: 0, y: 235, z: 1200, X: 0, Y: 0, seed: 3 }, delen: plaats(lindeDelen(), [0, 0, 0], -24), zon: ZON })
  const [a, b, c, d] = s.kader()
  return { s, kader: [a - 10, b - 10, c - a + 90, d - b + 30].map(nf).join(' '), schaduw: s.grond([[-500, -500], [500, -500], [500, 300], [-500, 300]])[0] }
}

/** De loungestoel in de kleurkiezer. viewBox 0 0 760 800 */
export function keuzeScene () {
  const bladeren = lommer([
    [-230, 320, 0, -20, 290, 13, 0.62], [60, 330, 0, -44, 200, 13, 0.62],
    [-60, 60, 190, 14, 100, 8, 0.6], [50, 80, 160, 184, 90, 8, 0.6], [-190, 0, 190, 10, 190, 12, 0.62]
  ])
  const s = maakScene({ cam: { f: 2500, x: 0, y: 165, z: 900, X: 360, Y: 180, seed: 21 }, delen: plaats(luwte(), [-2, 0, 170], -30), zon: ZON, bladeren })
  return { s, vloerY: s.proj([0, 0, 0])[1], g: s.grond([[-260, 0], [260, 0], [260, 420], [-260, 420]]), w: s.wand([[-260, 0], [260, 0], [260, 260], [-260, 260]]), voeg: voegen(s.proj, -240, 240, 0, 420, 60) }
}

/** Showroomtuin met parasol. viewBox 0 0 860 780 */
export function tuinScene () {
  const bladeren = lommer([[-330, 380, 0, -24, 260, 15, 0.62], [60, 420, 0, -30, 260, 15, 0.62], [-300, 0, 330, 12, 220, 13, 0.62], [270, 0, 380, 170, 170, 13, 0.62]])
  const delen = [
    ...plaats(kruin(), [8, 0, 150]), ...plaats(luwte(), [-92, 0, 250], 32), ...plaats(luwte(), [96, 0, 262], -30),
    ...plaats(stronk(), [2, 0, 262], 6), ...plaats([...kan([-8, 42, -4]), glas([10, 42, 6])], [2, 0, 262], 6)
  ]
  const s = maakScene({ cam: { f: 1400, x: 0, y: 150, z: 900, X: 430, Y: 366, seed: 4 }, delen, zon: ZON, bladeren })
  return { s, vloerY: s.proj([0, 0, 0])[1], g: s.grond([[-330, 0], [330, 0], [330, 640], [-330, 640]]), w: s.wand([[-330, 0], [330, 0], [330, 420], [-330, 420]]), voeg: voegen(s.proj, -360, 360, 0, 640, 60) }
}
