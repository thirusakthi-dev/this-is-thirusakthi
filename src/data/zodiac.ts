/**
 * Zodiac data layer for the hero "neural constellation" centerpiece.
 *
 * Patterns are stylized for clarity (neural-net-style asterisms), not
 * astronomically exact. Each sign carries:
 *  - identity (`key`, `name`, `symbol` = "The X"),
 *  - the modal fields (`element`, `dates`, `traits`),
 *  - a 2D `stars` array + `edges` (index pairs) describing the line figure,
 *  - a `depthSeed`: a deterministic per-sign signature used to derive a stable
 *    z-depth per star, so every sign has a consistent 3D volume across reloads.
 *
 * Geometry consumers (the WebGL scene) normalize the 2D coordinates and pad
 * star/edge counts to fixed maxima — see `getZodiacGeometry` below.
 */

export interface ZodiacSign {
  /** Lowercase identifier — used for the modal var name + "{key}.js" header. */
  key: string;
  /** Display name, e.g. "Aries". Used for dot aria-labels + the sign label. */
  name: string;
  /** "The X" form shown as the modal's `sign:` value. */
  symbol: string;
  element: "Fire" | "Earth" | "Air" | "Water";
  dates: string;
  /** Exactly three one-word traits. */
  traits: [string, string, string];
  /** Stylized asterism vertices in an arbitrary 2D space (y up). */
  stars: Array<[number, number]>;
  /** Connections between stars, as index pairs into `stars`. */
  edges: Array<[number, number]>;
  /** Deterministic seed → stable per-star z-depth signature. */
  depthSeed: number;
}

export const ZODIAC: ZodiacSign[] = [
  {
    key: "aries",
    name: "Aries",
    symbol: "The Ram",
    element: "Fire",
    dates: "Mar 21 – Apr 19",
    traits: ["Bold", "Driven", "Fierce"],
    stars: [
      [-0.85, 0.15],
      [-0.25, 0.3],
      [0.35, 0.0],
      [0.85, -0.25],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    depthSeed: 4.13,
  },
  {
    key: "taurus",
    name: "Taurus",
    symbol: "The Bull",
    element: "Earth",
    dates: "Apr 20 – May 20",
    traits: ["Steady", "Loyal", "Grounded"],
    stars: [
      [-0.95, 0.55],
      [-0.45, 0.15],
      [0.0, -0.05],
      [0.5, 0.2],
      [0.98, 0.55],
      [0.05, -0.5],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
    ],
    depthSeed: 8.77,
  },
  {
    key: "gemini",
    name: "Gemini",
    symbol: "The Twins",
    element: "Air",
    dates: "May 21 – Jun 20",
    traits: ["Curious", "Quick", "Witty"],
    stars: [
      [-0.55, 0.85],
      [-0.5, 0.2],
      [-0.45, -0.5],
      [0.45, 0.85],
      [0.5, 0.2],
      [0.55, -0.5],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 4],
      [4, 5],
      [0, 3],
      [1, 4],
    ],
    depthSeed: 15.21,
  },
  {
    key: "cancer",
    name: "Cancer",
    symbol: "The Crab",
    element: "Water",
    dates: "Jun 21 – Jul 22",
    traits: ["Caring", "Intuitive", "Loyal"],
    stars: [
      [0.0, 0.65],
      [0.0, 0.05],
      [-0.6, -0.3],
      [0.6, -0.3],
      [0.0, -0.55],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ],
    depthSeed: 21.05,
  },
  {
    key: "leo",
    name: "Leo",
    symbol: "The Lion",
    element: "Fire",
    dates: "Jul 23 – Aug 22",
    traits: ["Proud", "Warm", "Radiant"],
    stars: [
      [-0.85, 0.5],
      [-0.55, 0.72],
      [-0.22, 0.55],
      [-0.18, 0.18],
      [-0.45, -0.05],
      [0.2, -0.12],
      [0.72, -0.3],
      [0.5, 0.3],
      [0.0, 0.45],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 8],
      [8, 3],
      [3, 4],
      [3, 7],
      [7, 6],
      [6, 5],
      [5, 4],
    ],
    depthSeed: 27.63,
  },
  {
    key: "virgo",
    name: "Virgo",
    symbol: "The Maiden",
    element: "Earth",
    dates: "Aug 23 – Sep 22",
    traits: ["Precise", "Analytical", "Kind"],
    stars: [
      [-0.92, 0.32],
      [-0.5, 0.42],
      [-0.08, 0.2],
      [0.22, 0.52],
      [0.3, -0.05],
      [0.02, -0.42],
      [0.72, -0.2],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 5],
      [4, 6],
    ],
    depthSeed: 33.19,
  },
  {
    key: "libra",
    name: "Libra",
    symbol: "The Scales",
    element: "Air",
    dates: "Sep 23 – Oct 22",
    traits: ["Balanced", "Fair", "Social"],
    stars: [
      [0.0, 0.55],
      [-0.62, 0.1],
      [0.62, 0.1],
      [-0.78, -0.32],
      [0.78, -0.32],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
    ],
    depthSeed: 39.41,
  },
  {
    key: "scorpio",
    name: "Scorpio",
    symbol: "The Scorpion",
    element: "Water",
    dates: "Oct 23 – Nov 21",
    traits: ["Intense", "Bold", "Loyal"],
    stars: [
      [-0.82, 0.5],
      [-0.55, 0.58],
      [-0.3, 0.46],
      [-0.15, 0.15],
      [-0.1, -0.18],
      [0.08, -0.42],
      [0.38, -0.52],
      [0.62, -0.36],
      [0.62, -0.06],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
    ],
    depthSeed: 45.07,
  },
  {
    key: "sagittarius",
    name: "Sagittarius",
    symbol: "The Archer",
    element: "Fire",
    dates: "Nov 22 – Dec 21",
    traits: ["Free", "Curious", "Honest"],
    stars: [
      [-0.62, -0.22],
      [-0.52, 0.32],
      [-0.1, 0.52],
      [0.12, 0.1],
      [0.52, 0.22],
      [0.46, -0.32],
      [-0.1, -0.42],
      [0.0, 0.2],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 4],
      [4, 5],
      [5, 6],
      [6, 0],
      [7, 3],
      [1, 7],
      [3, 4],
    ],
    depthSeed: 51.83,
  },
  {
    key: "capricorn",
    name: "Capricorn",
    symbol: "The Goat",
    element: "Earth",
    dates: "Dec 22 – Jan 19",
    traits: ["Driven", "Patient", "Wise"],
    stars: [
      [-0.85, 0.32],
      [-0.3, 0.58],
      [0.32, 0.42],
      [0.82, 0.0],
      [0.2, -0.42],
      [-0.42, -0.3],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
    ],
    depthSeed: 57.29,
  },
  {
    key: "aquarius",
    name: "Aquarius",
    symbol: "The Water Bearer",
    element: "Air",
    dates: "Jan 20 – Feb 18",
    traits: ["Original", "Open", "Visionary"],
    stars: [
      [-0.88, 0.4],
      [-0.45, 0.12],
      [-0.52, 0.52],
      [0.0, 0.28],
      [0.45, 0.42],
      [0.52, 0.05],
    ],
    edges: [
      [2, 0],
      [0, 1],
      [1, 3],
      [3, 4],
      [4, 5],
    ],
    depthSeed: 63.71,
  },
  {
    key: "pisces",
    name: "Pisces",
    symbol: "The Fish",
    element: "Water",
    dates: "Feb 19 – Mar 20",
    traits: ["Dreamy", "Gentle", "Artistic"],
    stars: [
      [-0.9, -0.22],
      [-0.5, -0.05],
      [-0.1, 0.12],
      [0.32, 0.28],
      [0.72, 0.52],
      [0.55, 0.16],
      [0.86, 0.2],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 4],
    ],
    depthSeed: 69.13,
  },
];

/* -------------------------------------------------------------------------- */
/*                          Geometry (padded, 3D)                             */
/* -------------------------------------------------------------------------- */

/** Target world radius the normalized constellation is scaled to fit. */
const TARGET_RADIUS = 1.9;
/** Peak-to-peak z spread of the deterministic depth signature. */
const Z_RANGE = 1.35;

/** Deterministic 0..1 hash from a per-sign seed and a star index. */
function hash01(seed: number, i: number): number {
  const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export interface ProcessedSign {
  /** Fixed-size star positions, length MAX_STARS * 3 (padded by cyclic repeat). */
  positions: Float32Array;
  /** Fixed-size edge index pairs, length MAX_EDGES * 2 (padded with [0,0]). */
  edges: Uint16Array;
  /** Real star count (before padding). */
  starCount: number;
  /** Real edge count (before padding). */
  edgeCount: number;
}

export interface ZodiacGeometry {
  signs: ProcessedSign[];
  MAX_STARS: number;
  MAX_EDGES: number;
}

/**
 * Normalize every sign into fixed-size 3D buffers so the WebGL scene can morph
 * between any two signs without ever recreating geometry: star positions are
 * centered, scaled to a common radius, and given a deterministic z; star and
 * edge counts are padded to the global maxima (stars by cyclic repeat so the
 * extras overlap real stars; edges with degenerate [0,0] zero-length lines).
 */
export function getZodiacGeometry(): ZodiacGeometry {
  const MAX_STARS = ZODIAC.reduce((m, s) => Math.max(m, s.stars.length), 0);
  const MAX_EDGES = ZODIAC.reduce((m, s) => Math.max(m, s.edges.length), 0);

  const signs = ZODIAC.map((sign) => {
    const pts = sign.stars;
    let cx = 0;
    let cy = 0;
    for (const [x, y] of pts) {
      cx += x;
      cy += y;
    }
    cx /= pts.length;
    cy /= pts.length;

    let maxR = 0;
    for (const [x, y] of pts) {
      maxR = Math.max(maxR, Math.hypot(x - cx, y - cy));
    }
    const scale = maxR > 0 ? TARGET_RADIUS / maxR : 1;

    const positions = new Float32Array(MAX_STARS * 3);
    for (let i = 0; i < MAX_STARS; i++) {
      const src = i < pts.length ? i : i % pts.length; // cyclic pad
      positions[i * 3] = (pts[src][0] - cx) * scale;
      positions[i * 3 + 1] = (pts[src][1] - cy) * scale;
      positions[i * 3 + 2] = (hash01(sign.depthSeed, src) - 0.5) * Z_RANGE;
    }

    const edges = new Uint16Array(MAX_EDGES * 2);
    for (let e = 0; e < MAX_EDGES; e++) {
      if (e < sign.edges.length) {
        edges[e * 2] = sign.edges[e][0];
        edges[e * 2 + 1] = sign.edges[e][1];
      } else {
        edges[e * 2] = 0;
        edges[e * 2 + 1] = 0;
      }
    }

    return {
      positions,
      edges,
      starCount: pts.length,
      edgeCount: sign.edges.length,
    } satisfies ProcessedSign;
  });

  return { signs, MAX_STARS, MAX_EDGES };
}
