// A blue-noise threshold tile for the idle melt's drop-out (SCOTT-1083 spike), made by Ulichney's
// void-and-cluster on a torus, so it tiles without seams.

const SIGMA = 1.5
// The Gaussian is cut off past this many pixels; beyond it the weights are negligible.
const REACH = 6

/**
 * A size × size tile of thresholds, row by row, each (rank + 0.5) / size² as a byte: every
 * value appears about equally often, and pixels of near ranks sit far apart.
 */
export const blueNoise = (size: number, random: () => number = Math.random): Uint8Array => {
  const n = size * size
  const kernel: { dx: number; dy: number; w: number }[] = []
  for (let dy = -REACH; dy <= REACH; dy++) {
    for (let dx = -REACH; dx <= REACH; dx++) {
      kernel.push({ dx, dy, w: Math.exp(-(dx * dx + dy * dy) / (2 * SIGMA * SIGMA)) })
    }
  }
  const wrap = (v: number) => ((v % size) + size) % size

  // The energy of each pixel: the Gaussian-weighted count of set pixels around it.
  const energy = new Float64Array(n)
  const on = new Uint8Array(n)
  const toggle = (i: number, set: boolean) => {
    on[i] = set ? 1 : 0
    const x = i % size
    const y = (i - x) / size
    const sign = set ? 1 : -1
    for (const k of kernel) energy[wrap(y + k.dy) * size + wrap(x + k.dx)] += sign * k.w
  }
  // The set pixel with the most energy (the tightest cluster), or the unset one with the least
  // (the largest void).
  const tightest = () => {
    let best = -1
    for (let i = 0; i < n; i++) if (on[i] && (best < 0 || energy[i] > energy[best])) best = i
    return best
  }
  const largestVoid = () => {
    let best = -1
    for (let i = 0; i < n; i++) if (!on[i] && (best < 0 || energy[i] < energy[best])) best = i
    return best
  }

  // A random tenth set, then spread out: move the tightest cluster to the largest void until
  // that would undo itself.
  const initial = Math.max(1, Math.floor(n / 10))
  while (on.reduce((a, b) => a + b, 0) < initial) {
    const i = Math.floor(random() * n)
    if (!on[i]) toggle(i, true)
  }
  for (let guard = 0; guard < n; guard++) {
    const cluster = tightest()
    toggle(cluster, false)
    const hole = largestVoid()
    if (hole === cluster) {
      toggle(cluster, true)
      break
    }
    toggle(hole, true)
  }
  const start = Uint8Array.from(on)
  const startEnergy = Float64Array.from(energy)

  const rank = new Int32Array(n)
  // Ranks below the start: take the tightest cluster away, one at a time.
  for (let r = initial - 1; r >= 0; r--) {
    const i = tightest()
    rank[i] = r
    toggle(i, false)
  }
  // Ranks from the start up: fill the largest void, one at a time.
  on.set(start)
  energy.set(startEnergy)
  for (let r = initial; r < n; r++) {
    const i = largestVoid()
    rank[i] = r
    toggle(i, true)
  }

  return Uint8Array.from(rank, r => Math.floor(((r + 0.5) / n) * 256))
}
