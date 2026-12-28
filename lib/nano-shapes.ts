/**
 * Point clouds for the nano swarm. Each builder places the same number of
 * particles, so particle n can fly from its spot in one shape to the next.
 *
 * Particles are six numbers: a start xyz, then the xyz path they flow along.
 * Atoms have no path and stay put. Everything fits roughly in a unit sphere.
 */

type Point = [number, number, number];
type Edge = [Point, Point];

const PHI = (1 + Math.sqrt(5)) / 2;
const TAU = Math.PI * 2;

/** Repeatable noise in 0–1, so the swarm looks the same on every visit. */
export function seeded(index: number, salt: number): number {
  let hash = Math.imul(index + 1, 0x9e3779b1) ^ Math.imul(salt + 1, 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 15), 0x2c1b3c6d);
  hash = Math.imul(hash ^ (hash >>> 12), 0x297a2d39);
  return ((hash ^ (hash >>> 15)) >>> 0) / 2 ** 32;
}

interface Particle {
  start: Point;
  path: Point;
}

/** Moves a point a random way, more often a little than a lot. */
function scatter(point: Point, index: number, reach: number): Point {
  const up = seeded(index, 1) * 2 - 1;
  const around = seeded(index, 2) * TAU;
  const flat = Math.sqrt(1 - up * up);
  const distance = seeded(index, 3) ** 2 * reach;
  return [
    point[0] + Math.cos(around) * flat * distance,
    point[1] + up * distance,
    point[2] + Math.sin(around) * flat * distance,
  ];
}

/** A particle flowing along one piece of the structure. */
function flowing([from, to]: Edge, index: number, spread: number): Particle {
  return {
    start: scatter(from, index, spread),
    path: [to[0] - from[0], to[1] - from[1], to[2] - from[2]],
  };
}

/** Mostly particles streaming between atoms, the rest packed into the atoms. */
function onBonds(
  bonds: Edge[],
  index: number,
  atomShare: number,
  atomSize: number,
): Particle {
  const bond = bonds[index % bonds.length];
  if (seeded(index, 4) < atomShare) {
    const atom = bond[seeded(index, 5) < 0.5 ? 0 : 1];
    return { start: scatter(atom, index, atomSize), path: [0, 0, 0] };
  }
  return flowing(bond, index, 0.014);
}

/** Carbon-60: the 60 corners of a truncated icosahedron, 90 bonds. */
function buckyballEdges(): Edge[] {
  const corners: Point[] = [];
  const families: Point[] = [
    [0, 1, 3 * PHI],
    [1, 2 + PHI, 2 * PHI],
    [PHI, 2, 2 * PHI + 1],
  ];
  for (const [a, b, c] of families) {
    for (const sa of a === 0 ? [1] : [1, -1]) {
      for (const sb of [1, -1]) {
        for (const sc of [1, -1]) {
          const [x, y, z] = [a * sa, b * sb, c * sc];
          corners.push([x, y, z], [y, z, x], [z, x, y]);
        }
      }
    }
  }
  const radius = Math.hypot(...corners[0]);
  const edges: Edge[] = [];
  for (let i = 0; i < corners.length; i++) {
    for (let j = i + 1; j < corners.length; j++) {
      const [p, q] = [corners[i], corners[j]];
      // Every bond in this layout is exactly 2 units long.
      if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 2.01) {
        const scale = 0.82 / radius;
        edges.push([
          [p[0] * scale, p[1] * scale, p[2] * scale],
          [q[0] * scale, q[1] * scale, q[2] * scale],
        ]);
      }
    }
  }
  return edges;
}

/** Graphene honeycomb with unit bonds, passed through `place` to bend it. */
function honeycombEdges(
  cols: number,
  rows: number,
  wrap: boolean,
  place: (x: number, y: number) => Point,
): Edge[] {
  const at = (col: number, row: number) =>
    place(
      (col * Math.sqrt(3)) / 2,
      row * 1.5 + ((col + row) % 2 ? 0.25 : -0.25),
    );
  const edges: Edge[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (wrap || col < cols - 1) {
        edges.push([at(col, row), at(col + 1, row)]);
      }
      if ((col + row) % 2 && row < rows - 1) {
        edges.push([at(col, row), at(col, row + 1)]);
      }
    }
  }
  return edges;
}

function nanotubeEdges(): Edge[] {
  const cols = 18;
  const rows = 13;
  const circumference = (cols * Math.sqrt(3)) / 2;
  const radius = circumference / TAU;
  const middle = ((rows - 1) * 1.5) / 2;
  const scale = 1.25 / middle;
  return honeycombEdges(cols, rows, true, (x, y) => {
    const angle = (x / circumference) * TAU;
    return [
      Math.cos(angle) * radius * scale,
      (y - middle) * scale,
      Math.sin(angle) * radius * scale,
    ];
  });
}

function sheetEdges(): Edge[] {
  const cols = 28;
  const rows = 13;
  const midX = ((cols - 1) * Math.sqrt(3)) / 4;
  const midY = ((rows - 1) * 1.5) / 2;
  const scale = 1.5 / midX;
  return honeycombEdges(cols, rows, false, (x, y) => {
    const px = (x - midX) * scale;
    const pz = (y - midY) * scale;
    return [px, Math.sin(px * 3.2) * 0.14 + Math.cos(pz * 3.6) * 0.12, pz];
  });
}

const ORBIT_TILTS = [0.35, -0.6, 1.25];

/** Rings orbiting the buckyball. */
function orbitAt(ring: number, angle: number): Point {
  const radius = 1.18 + ring * 0.1;
  const tilt = ORBIT_TILTS[ring];
  const x = Math.cos(angle) * radius;
  return [x * Math.cos(tilt), x * Math.sin(tilt), Math.sin(angle) * radius];
}

const HELIX_RUNGS = 30;

function helixAt(t: number, strand: number): Point {
  const angle = t * 2.6 * TAU + strand * Math.PI * 0.85;
  return [Math.cos(angle) * 0.46, (t - 0.5) * 2.7, Math.sin(angle) * 0.46];
}

function helixRungs(): Edge[] {
  return Array.from({ length: HELIX_RUNGS }, (_, rung) => {
    const t = (rung + 0.5) / HELIX_RUNGS;
    return [helixAt(t, 0), helixAt(t, 1)];
  });
}

/** A (2,3) torus knot, like a coil carrying energy round a loop. */
function coilAt(turn: number): Point {
  const angle = turn * TAU * 2;
  const radius = 0.78 + 0.3 * Math.cos(angle * 1.5);
  return [
    Math.cos(angle) * radius,
    Math.sin(angle) * radius,
    0.32 * Math.sin(angle * 1.5),
  ];
}

/** Straight pieces following a curve, `at` taking 0–1. */
function trace(steps: number, at: (t: number) => Point): Edge[] {
  return Array.from({ length: steps }, (_, i) => [
    at(i / steps),
    at((i + 1) / steps),
  ]);
}

const pick = (edges: Edge[], index: number) =>
  edges[Math.floor(seeded(index, 8) * edges.length)];

let builders: ((index: number) => Particle)[] | null = null;

function getBuilders() {
  if (builders) return builders;
  const bucky = buckyballEdges();
  const tube = nanotubeEdges();
  const sheet = sheetEdges();
  const rungs = helixRungs();
  const orbits = ORBIT_TILTS.flatMap((_, ring) =>
    trace(28, (t) => orbitAt(ring, t * TAU)),
  );
  const strands = [0, 1].flatMap((strand) =>
    trace(44, (t) => helixAt(t, strand)),
  );
  const coil = trace(72, coilAt);
  builders = [
    (i) =>
      i % 6 === 0
        ? flowing(pick(orbits, i), i, 0.03)
        : onBonds(bucky, i, 0.45, 0.075),
    (i) => onBonds(tube, i, 0.4, 0.035),
    (i) =>
      seeded(i, 7) < 0.62
        ? flowing(pick(strands, i), i, 0.085)
        : onBonds(rungs, i, 0.35, 0.07),
    (i) => onBonds(sheet, i, 0.4, 0.035),
    (i) => flowing(pick(coil, i), i, 0.2),
  ];
  return builders;
}

export const SHAPE_COUNT = 5;

/**
 * One shape: 0 molecule with orbits, 1 nanotube, 2 DNA helix, 3 graphene sheet,
 * 4 energy coil. Any first part of the particles is an even sample of the shape,
 * so weaker devices can draw fewer.
 */
export function createNanoShape(shape: number, count: number): Float32Array {
  const build = getBuilders()[shape];
  const particles = new Float32Array(count * 6);
  for (let i = 0; i < count; i++) {
    const { start, path } = build(i);
    particles.set(start, i * 6);
    particles.set(path, i * 6 + 3);
  }
  return particles;
}
