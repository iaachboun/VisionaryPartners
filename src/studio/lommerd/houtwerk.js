/*
 * Houtwerk: tekent de Lommerd-meubels als SVG vanuit echte maten (in cm).
 * Elk meubel is opgebouwd uit losse delen; schaduwen worden per vlak
 * geprojecteerd vanuit dezelfde zon, ook die van de bladeren.
 * Assen: x naar rechts, y omhoog, z naar de kijker toe.
 */
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = a => mul(a, 1 / Math.hypot(a[0], a[1], a[2]))

export function rng (seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6D2B79F5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/* ---------- vaste vormen ---------- */
const rad = d => d * Math.PI / 180
function rotate (p, r) {
  let [x, y, z] = p
  if (r[0]) { const c = Math.cos(rad(r[0])); const s = Math.sin(rad(r[0])); [y, z] = [y * c - z * s, y * s + z * c] }
  if (r[2]) { const c = Math.cos(rad(r[2])); const s = Math.sin(rad(r[2])); [x, y] = [x * c - y * s, x * s + y * c] }
  if (r[1]) { const c = Math.cos(rad(r[1])); const s = Math.sin(rad(r[1])); [x, z] = [x * c + z * s, -x * s + z * c] }
  return [x, y, z]
}

/** Balk: midden c, maat s, draaiing r in graden, draad volgt de langste zijde. */
export function balk (c, s, r = [0, 0, 0], mat = 'hout') {
  const h = mul(s, 0.5)
  const v = []
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push(add(c, rotate([x * h[0], y * h[1], z * h[2]], r)))
  return { v, f: [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]], mat, soort: 'balk' }
}

/** Profiel in het (z, y)-vlak, uitgetrokken over de breedte b (x). */
export function kussen (c, b, d, h, r = [0, 0, 0], mat = 'stof') {
  const n = 5
  const R = Math.min(h / 2, d / 2) * 0.86
  const prof = []
  for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]]) {
    for (let i = 0; i <= n; i++) {
      const a = rad(a0 + 90 * i / n)
      prof.push([sx * (d / 2 - R) + R * Math.cos(a), sy * (h / 2 - R) + R * Math.sin(a)])
    }
  }
  const m = prof.length
  const v = []
  const ringen = [[-b / 2, 0.80], [-b / 2 + 1.6, 0.94], [-b / 2 + 4, 1], [b / 2 - 4, 1], [b / 2 - 1.6, 0.94], [b / 2, 0.80]]
  for (const [x, k] of ringen) {
    for (const [z, y] of prof) {
      const kz = (Math.abs(z) - (1 - k) * h / 2) / Math.abs(z || 1)
      v.push(add(c, rotate([x, y * k, z * kz], r)))
    }
  }
  const f = [[...Array(m).keys()], [...Array(m).keys()].map(i => i + m * (ringen.length - 1))]
  for (let q = 0; q < ringen.length - 1; q++) for (let i = 0; i < m; i++) { const j = (i + 1) % m; f.push([q * m + i, q * m + j, (q + 1) * m + j, (q + 1) * m + i]) }
  return { v, f, mat, soort: 'glad' }
}

/** Gedraaide vorm rond een verticale as; profiel [[straal, y], ...] moet bol zijn. */
export function draai (c, prof, mat = 'hout', n = 20, r = [0, 0, 0], fase = 0) {
  const v = []
  for (const [R, y] of prof) for (let i = 0; i < n; i++) { const a = 2 * Math.PI * (i + fase) / n; v.push(add(c, rotate([R * Math.cos(a), y, R * Math.sin(a)], r))) }
  const f = [[...Array(n).keys()], [...Array(n).keys()].map(i => i + n * (prof.length - 1))]
  for (let q = 0; q < prof.length - 1; q++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; f.push([q * n + i, q * n + j, (q + 1) * n + j, (q + 1) * n + i]) }
  return { v, f, mat, soort: 'glad' }
}

export const plaats = (delen, [x, y, z], ry = 0) => delen.map(d => ({ ...d, v: d.v.map(p => add(rotate(p, [0, ry, 0]), [x, y, z])) }))

/* ---------- vlakke meetkunde ---------- */
function hull (pts) {
  if (pts.length < 3) return []
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const half = q => { const h = []; for (const k of q) { while (h.length > 1 && c(h[h.length - 2], h[h.length - 1], k) <= 1e-9) h.pop(); h.push(k) } h.pop(); return h }
  return half(p).concat(half(p.reverse()))
}
const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i]; const b = p[(i + 1) % p.length]; s += a[0] * b[1] - a[1] * b[0] } return s / 2 }
/** Snijd veelhoek p bij langs bolle veelhoek k (tegen de klok in). */
function clip (p, k) {
  let out = p
  for (let i = 0; i < k.length && out.length; i++) {
    const a = k[i]; const b = k[(i + 1) % k.length]
    const ex = b[0] - a[0]; const ey = b[1] - a[1]
    const side = q => ex * (q[1] - a[1]) - ey * (q[0] - a[0])
    const inp = out; out = []
    for (let j = 0; j < inp.length; j++) {
      const s = inp[j]; const e = inp[(j + 1) % inp.length]
      const ds = side(s); const de = side(e)
      if (ds >= 0) out.push(s)
      if ((ds >= 0) !== (de >= 0)) { const t = ds / (ds - de); out.push([s[0] + (e[0] - s[0]) * t, s[1] + (e[1] - s[1]) * t]) }
    }
  }
  return out
}
const box2 = p => { let a = 1e9; let b = 1e9; let c = -1e9; let d = -1e9; for (const q of p) { if (q[0] < a) a = q[0]; if (q[0] > c) c = q[0]; if (q[1] < b) b = q[1]; if (q[1] > d) d = q[1] } return [a, b, c, d] }
const los = (a, b) => a[0] >= b[2] || b[0] >= a[2] || a[1] >= b[3] || b[1] >= a[3]

/* ---------- kleur ---------- */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
export const meng = (a, b, t) => { const p = hex(a); const q = hex(b); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * t).toString(16).padStart(2, '0')).join('') }
const css = c => 'rgb(' + c.map(x => Math.round(Math.max(0, Math.min(255, x)))).join(' ') + ')'
const LICHT = [1.12, 1.08, 0.96]
const SCHADUW = [0.58, 0.61, 0.61]
const toon = (basis, l) => basis.map((x, i) => x * (SCHADUW[i] + (LICHT[i] - SCHADUW[i]) * l))

/* ---------- blad ---------- */
const BLAD = [[0, 0], [0.10, 0.27], [0.34, 0.42], [0.62, 0.32], [0.84, 0.13], [1.08, 0], [0.84, -0.12], [0.62, -0.30], [0.34, -0.40], [0.10, -0.25]]
/**
 * Een tak in een vlak haaks op de zon. Geeft bladeren als 3D-veelhoeken en
 * de twijg als dunne veelhoeken terug.
 */
export function tak ({ o, zon, hoek, lengte, blad = 11, dicht = 1, seed = 1, diep = 0, niveau: top = 2 }) {
  const r = rng(seed)
  const u = unit(cross(zon, [0, 1, 0]))
  const w = unit(cross(u, zon))
  const p3 = (x, y) => add(o, add(add(mul(u, x), mul(w, y)), mul(zon, diep)))
  const vlakken = []
  const twijg = (x, y, a, len, dik, niveau) => {
    const stap = blad * 0.62 / dicht
    const n = Math.max(3, Math.round(len / stap))
    let kant = r() < 0.5 ? 1 : -1
    const buig = (r() - 0.5) * 0.09
    for (let i = 0; i < n; i++) {
      const nx = x + Math.cos(a) * stap; const ny = y + Math.sin(a) * stap
      const d = dik * (1 - 0.7 * i / n)
      const s = Math.sin(a) * d; const c = Math.cos(a) * d
      vlakken.push([[x - s, y + c], [nx - s, ny + c], [nx + s, ny - c], [x + s, y - c]].map(q => p3(q[0], q[1])))
      x = nx; y = ny; a += buig + (r() - 0.5) * 0.14
      if (niveau > 0 && i > 0 && i % 2 === 1) twijg(x, y, a + kant * (0.65 + r() * 0.35), len * (0.62 - 0.3 * i / n), dik * 0.6, niveau - 1)
      if (niveau < top || i > n * 0.4 || top < 2) {
        const m = blad * (0.72 + r() * 0.5)
        const la = a + kant * (0.55 + r() * 0.6)
        const plat = 0.7 + r() * 0.35
        const sx = x + Math.cos(la) * m * 0.16; const sy = y + Math.sin(la) * m * 0.16
        vlakken.push(BLAD.map(([bx, by]) => p3(sx + m * (bx * Math.cos(la) - by * plat * Math.sin(la)), sy + m * (bx * Math.sin(la) + by * plat * Math.cos(la)))))
      }
      kant = -kant
    }
  }
  twijg(0, 0, rad(hoek), lengte, blad * 0.09, top)
  return vlakken
}

/* ---------- scene ---------- */
const nf = x => Math.round(x * 10) / 10
const pad0 = p => { // grof en relatief, voor zachte schaduwen
  let [x, y] = p[0].map(Math.round)
  const kop = `M${x} ${y}l`
  let uit = ''
  for (let i = 1; i < p.length; i++) { const a = Math.round(p[i][0]); const b = Math.round(p[i][1]); if (a === x && b === y) continue; uit += `${a - x} ${b - y} `; x = a; y = b }
  return uit ? kop + uit.trim() + 'z' : ''
}
const pad = p => 'M' + p.map(q => nf(q[0]) + ' ' + nf(q[1])).join('L') + 'Z'

export function maakScene ({ cam, delen, zon, bladeren = [] }) {
  const L = unit(zon)
  const proj = p => { const k = cam.f / (cam.z - p[2]); return [cam.X + k * (p[0] - cam.x), cam.Y - k * (p[1] - cam.y)] }
  const oog = [cam.x, cam.y, cam.z]
  const r = rng(cam.seed || 7)

  const S = delen.map((d, id) => {
    const mid = mul(d.v.reduce(add, [0, 0, 0]), 1 / d.v.length)
    const vlak = d.f.map(ix => {
      const p = ix.map(i => d.v[i])
      let n = cross(sub(p[1], p[0]), sub(p[2], p[0]))
      if (Math.hypot(...n) < 1e-6) n = cross(sub(p[2], p[0]), sub(p[3] || p[1], p[0]))
      if (Math.hypot(...n) < 1e-6) return null
      n = unit(n)
      if (dot(n, sub(p[0], mid)) < 0) n = mul(n, -1)
      return { ix, p, n, k: dot(n, p[0]) }
    }).filter(Boolean)
    const rand = new Map()
    d.f.forEach(ix => ix.forEach((a, i) => { const b = ix[(i + 1) % ix.length]; rand.set(Math.min(a, b) * 1000 + Math.max(a, b), [a, b]) }))
    return { ...d, id, mid, vlak, rand: [...rand.values()], bb: box2(d.v.map(proj)), tint: (r() - 0.5) * 0.13, ver: Math.hypot(...sub(mid, oog)) }
  })

  /* tekenvolgorde: een scheidend vlak bepaalt wat voor wat staat */
  const voor = S.map(() => [])
  const telt = S.map(() => 0)
  const zegt = (A, B) => { // 1: A over B, -1: B over A
    for (const v of A.vlak) if (B.v.every(q => dot(v.n, q) >= v.k - 0.02)) return dot(v.n, oog) > v.k ? -1 : 1
    return 0
  }
  for (let i = 0; i < S.length; i++) {
    for (let j = i + 1; j < S.length; j++) {
      if (los(S[i].bb, S[j].bb)) continue
      const o = zegt(S[i], S[j]) || -zegt(S[j], S[i]) || (S[i].ver < S[j].ver ? 1 : -1)
      if (o > 0) { voor[j].push(i); telt[i]++ } else { voor[i].push(j); telt[j]++ }
    }
  }
  const volgorde = []
  const open = new Set(S.keys())
  while (open.size) {
    let k = -1
    for (const i of open) if (telt[i] <= 0 && (k < 0 || S[i].ver > S[k].ver)) k = i
    if (k < 0) for (const i of open) if (k < 0 || S[i].ver > S[k].ver) k = i
    open.delete(k); volgorde.push(k)
    voor[k].forEach(j => telt[j]--)
  }

  /* schaduw van alles op een vlak (n, k), in vlakcoördinaten */
  function schaduw (n, k, zelf, rand2, naar2) {
    const ln = -dot(L, n)
    const uit = []
    const bb = box2(rand2)
    const val = v => add(v, mul(L, (dot(n, v) - k) / ln))
    const keep = q => { const c = clip(q, rand2); if (c.length > 2) uit.push(area(c) < 0 ? c.reverse() : c) }
    for (const s of S) {
      if (s === zelf || s.geenSchaduw) continue
      const h = s.v.map(v => dot(n, v) - k)
      if (h.every(x => x < 0.05)) continue
      const pts = []
      s.v.forEach((v, i) => { if (h[i] >= 0) pts.push(naar2(val(v))) })
      s.rand.forEach(([a, b]) => { if ((h[a] < 0) !== (h[b] < 0)) pts.push(naar2(add(s.v[a], mul(sub(s.v[b], s.v[a]), h[a] / (h[a] - h[b]))))) })
      if (los(box2(pts), bb)) continue
      const q = hull(pts)
      if (q.length > 2) keep(q)
    }
    const bl = []
    for (const b of bladeren) {
      if (dot(n, b[0]) - k < 4) continue
      const q0 = naar2(val(b[0]))
      if (q0[0] < bb[0] - 25 || q0[0] > bb[2] + 25 || q0[1] < bb[1] - 25 || q0[1] > bb[3] + 25) continue
      const c = clip(b.map(v => naar2(val(v))), rand2)
      if (c.length > 2) bl.push(area(c) < 0 ? c.reverse() : c)
    }
    return [uit, bl]
  }
  const assen = n => { const e1 = unit(Math.abs(n[1]) > 0.9 ? cross(n, [0, 0, 1]) : cross([0, 1, 0], n)); return [e1, cross(n, e1)] }

  /* vlakken voorbereiden, kleur volgt later zodat hout wisselen licht blijft */
  const stukken = []
  for (const i of volgorde) {
    const s = S[i]
    const lang = s.soort === 'balk' ? [[0, 4], [0, 2], [0, 1]].map(([a, b]) => sub(s.v[b], s.v[a])).sort((a, b) => Math.hypot(...b) - Math.hypot(...a))[0] : null
    for (const v of s.vlak) {
      if (dot(v.n, oog) <= v.k + 0.01) continue
      const scherm = v.p.map(proj)
      const licht = Math.max(0, -dot(v.n, L))
      const omgeving = 0.05 * v.n[1] + (v.n[1] < -0.5 ? -0.14 : 0) + 0.05 * v.n[0]
      const st = { s, v, d: pad(scherm), helder: licht > 0.03 ? 0.5 + 0.55 * licht : 0, omgeving, schaduw: '', nerf: '', kops: false }
      if (licht > 0.03) {
        const [e1, e2] = assen(v.n)
        const naar2 = p => [dot(p, e1), dot(p, e2)]
        const terug = q => proj(add(add(mul(e1, q[0]), mul(e2, q[1])), mul(v.n, v.k)))
        let rand2 = v.p.map(naar2)
        if (area(rand2) < 0) rand2 = rand2.reverse()
        const [a, b] = schaduw(v.n, v.k, s, rand2, naar2)
        st.schaduw = a.concat(b).map(p => pad(p.map(terug))).join('')
      }
      if (lang) {
        const as = unit(lang)
        if (Math.abs(dot(as, v.n)) > 0.9) st.kops = true
        else {
          // nerf: lijnen langs de draad, met af en toe een vlam
          const [a, b, c] = v.p
          const e = [sub(b, a), sub(c, b)]
          const L1 = Math.abs(dot(unit(e[0]), as)) > 0.9
          const o = L1 ? a : b; const lv = L1 ? e[0] : e[1]; const bv = L1 ? e[1] : sub(a, b)
          const br = Math.hypot(...bv); const ln = Math.hypot(...lv)
          const pt = (t, q) => { const m = proj(add(o, add(mul(lv, t), mul(bv, q)))); return nf(m[0]) + ' ' + nf(m[1]) }
          const n = Math.max(1, Math.round(br / 2.6))
          const vlam = br > 7 && r() < 0.75
          const mt = 0.25 + r() * 0.5
          for (let j = 1; j <= n; j++) {
            const q = j / (n + 1) + (r() - 0.5) * 0.12
            if (vlam && Math.abs(q - 0.5) < 0.24) continue
            const t0 = r() * 0.16; const t1 = 1 - r() * 0.16
            const w = () => q + (r() - 0.5) * 0.08
            st.nerf += `M${pt(t0, q)}C${pt(t0 + (t1 - t0) * 0.33, w())} ${pt(t0 + (t1 - t0) * 0.66, w())} ${pt(t1, w())}`
          }
          if (vlam) {
            const kant = r() < 0.5 ? 1 : -1
            const eind = kant > 0 ? 0.99 : 0.01
            for (let j = 0; j < 3; j++) {
              const top = mt - kant * (0.13 - j * 0.1) * Math.min(1, 120 / ln); const h = 0.07 + j * 0.075
              st.nerf += `M${pt(eind, 0.5 - h * 1.2)}C${pt(top + kant * 0.1, 0.5 - h)} ${pt(top, 0.5 - h * 0.7)} ${pt(top, 0.5)}C${pt(top, 0.5 + h * 0.7)} ${pt(top + kant * 0.1, 0.5 + h)} ${pt(eind, 0.5 + h * 1.2)}`
            }
          }
        }
      }
      stukken.push(st)
    }
  }

  const teken = kleuren => {
    let uit = ''
    for (const t of stukken) {
      const m = t.s.mat
      const hout = m.startsWith('hout')
      let basis = hex(kleuren[m] || kleuren.hout)
      if (hout) basis = basis.map(x => x * (1 + t.s.tint) * (t.kops ? 0.86 : 1))
      const om = m === 'doek' ? 0.34 : 0
      const donker = css(toon(basis, Math.max(0, 0.02 + om + t.omgeving)))
      const licht = css(toon(basis, t.helder))
      const vul = t.helder ? licht : donker
      uit += `<path d="${t.d}" fill="${vul}" stroke="${vul}" stroke-width=".7" stroke-linejoin="round"/>`
      if (t.schaduw) uit += `<path d="${t.schaduw}" fill="${donker}"${t.s.soort === 'glad' ? ` stroke="${donker}" stroke-width=".8"` : ''}/>`
      if (t.nerf) uit += `<path d="${t.nerf}" fill="none" stroke="${css(basis.map(x => x * 0.42))}" stroke-opacity=".3" stroke-width="${kleuren.nerf || 0.9}"/>`
    }
    return uit
  }

  /* schaduw op vloer (y=0) of wand (z=0): [meubels, bladeren] als paden */
  const grond = (rand, zToY = 0) => {
    const R = rand.map(q => [q[1], q[0]]) // assen van n=(0,1,0): e1, e2
    const [e1, e2] = assen([0, 1, 0])
    const n2 = p => [dot(p, e1), dot(p, e2)]
    let r2 = R.map(([z, x]) => n2([x, 0, z]))
    if (area(r2) < 0) r2 = r2.reverse()
    const [a, b] = schaduw([0, 1, 0], zToY, null, r2, n2)
    const terug = q => proj(add(mul(e1, q[0]), mul(e2, q[1])))
    return [a.map(p => pad(p.map(terug))).join(''), b.map(p => pad0(p.map(terug))).join('')]
  }
  const wand = rand => {
    const [e1, e2] = assen([0, 0, 1])
    const n2 = p => [dot(p, e1), dot(p, e2)]
    let r2 = rand.map(([x, y]) => n2([x, y, 0]))
    if (area(r2) < 0) r2 = r2.reverse()
    const [a, b] = schaduw([0, 0, 1], 0, null, r2, n2)
    const terug = q => proj(add(mul(e1, q[0]), mul(e2, q[1])))
    return [a.map(p => pad(p.map(terug))).join(''), b.map(p => pad0(p.map(terug))).join('')]
  }
  const kader = () => { const b = S.map(s => s.bb); return [Math.min(...b.map(q => q[0])), Math.min(...b.map(q => q[1])), Math.max(...b.map(q => q[2])), Math.max(...b.map(q => q[3]))] }
  return { teken, grond, wand, proj, kader, L }
}
