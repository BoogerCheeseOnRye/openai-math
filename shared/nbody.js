// Softened Newtonian N-body integrator, shared by the visualizer and the gravity toy.
// Velocity Verlet. Softening avoids a division by zero at close encounters; it also
// means the model is not the singular Newtonian problem from the papers.

export const G = 1;
export const SOFT = 0.02;
export const DIAMETER_FLAG = 12;

export function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gauss(rng) {
  const u = Math.max(rng(), 1e-12);
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export function makeSystem(n, seed) {
  const rng = mulberry32((seed * 997 + n * 13) >>> 0);
  const bodies = [];
  for (let i = 0; i < n; i++) {
    bodies.push({
      m: 1,
      x: gauss(rng), y: gauss(rng), z: gauss(rng),
      vx: 0.35 * gauss(rng), vy: 0.35 * gauss(rng), vz: 0.35 * gauss(rng),
      trail: [],
    });
  }
  let mx = 0, my = 0, mz = 0, px = 0, py = 0, pz = 0, M = 0;
  for (const b of bodies) {
    M += b.m;
    mx += b.m * b.x; my += b.m * b.y; mz += b.m * b.z;
    px += b.m * b.vx; py += b.m * b.vy; pz += b.m * b.vz;
  }
  for (const b of bodies) {
    b.x -= mx / M; b.y -= my / M; b.z -= mz / M;
    b.vx -= px / M; b.vy -= py / M; b.vz -= pz / M;
  }
  return { n, seed, t: 0, bodies, flagged: false, minSep: Infinity, lost: false, encounters: 0, wasClose: false };
}

export function diameter(sys) {
  let d = 0;
  const b = sys.bodies;
  for (let i = 0; i < b.length; i++) {
    for (let j = i + 1; j < b.length; j++) {
      d = Math.max(d, Math.hypot(b[i].x - b[j].x, b[i].y - b[j].y, b[i].z - b[j].z));
    }
  }
  return d;
}

function accel(sys) {
  const b = sys.bodies;
  const a = b.map(() => [0, 0, 0]);
  let minSep = Infinity;
  for (let i = 0; i < b.length; i++) {
    for (let j = i + 1; j < b.length; j++) {
      const dx = b[j].x - b[i].x, dy = b[j].y - b[i].y, dz = b[j].z - b[i].z;
      const r2 = dx * dx + dy * dy + dz * dz + SOFT * SOFT;
      const r = Math.sqrt(r2);
      minSep = Math.min(minSep, r);
      const f = G / (r2 * r);
      a[i][0] += f * dx * b[j].m; a[i][1] += f * dy * b[j].m; a[i][2] += f * dz * b[j].m;
      a[j][0] -= f * dx * b[i].m; a[j][1] -= f * dy * b[i].m; a[j][2] -= f * dz * b[i].m;
    }
  }
  sys.minSep = minSep;
  return a;
}

export function step(sys, dt) {
  let a = accel(sys);
  for (let i = 0; i < sys.bodies.length; i++) {
    const b = sys.bodies[i];
    b.vx += 0.5 * a[i][0] * dt; b.vy += 0.5 * a[i][1] * dt; b.vz += 0.5 * a[i][2] * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
  }
  a = accel(sys);
  for (let i = 0; i < sys.bodies.length; i++) {
    const b = sys.bodies[i];
    b.vx += 0.5 * a[i][0] * dt; b.vy += 0.5 * a[i][1] * dt; b.vz += 0.5 * a[i][2] * dt;
    if (!Number.isFinite(b.x + b.y + b.z + b.vx + b.vy + b.vz)) sys.lost = true;
    b.trail.push([b.x, b.y, b.z]);
    if (b.trail.length > 500) b.trail.shift();
  }
  sys.t += dt;
  const close = sys.minSep < 0.12;
  if (close && !sys.wasClose) sys.encounters += 1;
  sys.wasClose = close;
  if (diameter(sys) > DIAMETER_FLAG) sys.flagged = true;
}

// Illustrative reading of one coordinate. Not the paper's decoder and not a halting probability.
export function bandReading(sys) {
  const x = sys.bodies[0].x;
  const ll = Math.log(Math.log(Math.abs(x) + Math.E));
  const band = Math.floor(Math.abs(ll) * 4) % 8;
  return { coordinate: x, band };
}
