/**
 * Point clouds for the nano swarm. Each builder places the same number of
 * particles, so particle n can fly from its spot in one shape to the next.
 *
 * Positions are xyz triples, roughly within a unit sphere.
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

function scatter(point: Point, index: number, amount: number): Point {
  return [
    point[0] + (seeded(index, 1) - 0.5) * amount,
    point[1] + (seeded(index, 2) - 0.5) * amount,
    point[2] + (seeded(index, 3) - 0.5) * amount,
  ];
}

/** Spreads particles along bonds, with denser clusters at the atoms. */
function onEdges(edges: Edge[], index: number): Point {
  const [from, to] = edges[index % edges.length];
  const roll = seeded(index, 4);
  if (roll < 0.35) {
    return scatter(seeded(index, 5) < 0.5 ? from : to, index, 0.045);
  }
  const t = (roll - 0.35) / 0.65;
  const point: Point = [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
    from[2] + (to[2] - from[2]) * t,
  ];
  return scatter(point, index, 0.012);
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

export interface NanoShape {
  /** One xyz per particle. */
  particles: Float32Array;
  /** Pairs of xyz, one pair per bond line. */
  bonds: Float32Array;
}

/** In travel order: buckyball, nanotube, helix, graphene sheet, coil. */
export function createNanoShapes(count: number): NanoShape[] {
  const bucky = buckyballEdges();
  const tube = nanotubeEdges();
  const sheet = sheetEdges();
  const rungs = helixRungs();

  const shapes: { place: (index: number) => Point; bonds: Edge[] }[] = [
    {
      place: (i) =>
        i % 5 === 0
          ? scatter(orbitAt(Math.floor(seeded(i, 7) * 3), seeded(i, 6) * TAU), i, 0.02)
          : onEdges(bucky, i),
      bonds: [
        ...bucky,
        ...ORBIT_TILTS.flatMap((_, ring) =>
          trace(96, (t) => orbitAt(ring, t * TAU)),
        ),
      ],
    },
    { place: (i) => onEdges(tube, i), bonds: tube },
    {
      place: (i) =>
        seeded(i, 7) < 0.6
          ? scatter(helixAt(seeded(i, 8), i % 2), i, 0.035)
          : onEdges(rungs, i),
      bonds: [
        ...trace(120, (t) => helixAt(t, 0)),
        ...trace(120, (t) => helixAt(t, 1)),
        ...rungs,
      ],
    },
    { place: (i) => onEdges(sheet, i), bonds: sheet },
    {
      place: (i) => scatter(coilAt(seeded(i, 10)), i, 0.03 + (i % 3) * 0.05),
      bonds: trace(240, coilAt),
    },
  ];

  return shapes.map(({ place, bonds }) => {
    const particles = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) particles.set(place(i), i * 3);
    return { particles, bonds: new Float32Array(bonds.flat(2)) };
  });
}
