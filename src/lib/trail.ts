/**
 * Geometry of the "How we work" trail: orthogonal polylines (only vertical and
 * horizontal runs, always heading down or across) drawn with rounded corners,
 * and the mapping from the reading line's height to how much of a lane is filled.
 */

export type Point = { x: number; y: number };

export type Lane = {
  /** SVG path data, corners rounded. */
  d: string;
  /** Length of the drawn path, corners included. */
  length: number;
  /** Arc length at a point lying on the lane (its nearest run if it is off). */
  lengthAt: (point: Point) => number;
};

const same = (a: Point, b: Point) => a.x === b.x && a.y === b.y;
const collinear = (a: Point, b: Point, c: Point) =>
  (a.x === b.x && b.x === c.x) || (a.y === b.y && b.y === c.y);

/** Drops repeated points and points in the middle of a straight run. */
function simplify(points: Point[]) {
  const out: Point[] = [];
  for (const point of points) {
    const last = out.at(-1);
    if (last && same(last, point)) continue;
    if (out.length >= 2 && last && collinear(out[out.length - 2], last, point)) {
      out[out.length - 1] = point;
      continue;
    }
    out.push(point);
  }
  return out;
}

const distance = (a: Point, b: Point) => Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
const direction = (a: Point, b: Point) => {
  const d = distance(a, b) || 1;
  return { x: (b.x - a.x) / d, y: (b.y - a.y) / d };
};
const round = (n: number) => Math.round(n * 100) / 100;

/** Builds a lane through orthogonal `points`, rounding each corner by up to `radius`. */
export function lane(points: Point[], radius: number): Lane {
  const g = simplify(points);
  const n = g.length;
  const lengths = g.slice(0, -1).map((p, i) => distance(p, g[i + 1]));
  // Each corner takes at most half of each neighbouring run (all of it at the ends).
  const radii = g.map((_, i) => {
    if (i === 0 || i === n - 1) return 0;
    const before = i === 1 ? lengths[0] : lengths[i - 1] / 2;
    const after = i === n - 2 ? lengths[i] : lengths[i] / 2;
    return Math.min(radius, before, after);
  });

  let d = n ? `M${round(g[0].x)} ${round(g[0].y)}` : "";
  for (let i = 1; i < n - 1; i++) {
    const r = radii[i];
    const din = direction(g[i - 1], g[i]);
    const dout = direction(g[i], g[i + 1]);
    // Clockwise on screen when the turn is to the right.
    const sweep = din.x * dout.y - din.y * dout.x > 0 ? 1 : 0;
    const a = { x: g[i].x - din.x * r, y: g[i].y - din.y * r };
    const b = { x: g[i].x + dout.x * r, y: g[i].y + dout.y * r };
    d += `L${round(a.x)} ${round(a.y)}A${r} ${r} 0 0 ${sweep} ${round(b.x)} ${round(b.y)}`;
  }
  if (n > 1) d += `L${round(g[n - 1].x)} ${round(g[n - 1].y)}`;

  // Arc length where each run's straight part starts (just after its first corner).
  const runStart: number[] = [];
  let total = 0;
  for (let i = 0; i < n - 1; i++) {
    runStart.push(total);
    total += lengths[i] - radii[i] - radii[i + 1] + (Math.PI * radii[i + 1]) / 2;
  }

  const nearest = (point: Point) => {
    let best = { gap: Infinity, length: 0 };
    for (let i = 0; i < n - 1; i++) {
      const a = g[i];
      const b = g[i + 1];
      const along =
        a.x === b.x
          ? Math.min(Math.max((point.y - a.y) * Math.sign(b.y - a.y), 0), lengths[i])
          : Math.min(Math.max((point.x - a.x) * Math.sign(b.x - a.x), 0), lengths[i]);
      const dir = direction(a, b);
      const gap = distance({ x: a.x + dir.x * along, y: a.y + dir.y * along }, point);
      if (gap < best.gap) {
        best = { gap, length: Math.max(0, runStart[i] + along - radii[i]) };
      }
    }
    return { gap: best.gap, length: Math.min(best.length, total) };
  };

  return {
    d,
    length: total,
    lengthAt: (point) => nearest(point).length,
  };
}

/** Piecewise-linear interpolation, clamped at both ends. `xs` must be increasing. */
export function interpolate(x: number, xs: number[], ys: number[]) {
  if (!xs.length) return 0;
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) {
    if (x <= xs[i]) {
      const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1] || 1);
      return ys[i - 1] + t * (ys[i] - ys[i - 1]);
    }
  }
  return ys[ys.length - 1];
}

/**
 * A knot pins a point of a lane to the height the reading line must be at for
 * the fill to arrive there (its trigger), by default the point's own height.
 * Between knots the fill moves at an even pace, so vertical runs follow the
 * reading line, and each horizontal run is crossed during a short stretch of
 * scroll (`span`) around its height.
 */
export type Knot = { at: Point; trigger?: number };

/** The fill of a lane: at reading height `triggers[i]` it has reached `lengths[i]`. */
export type Fill = { triggers: number[]; lengths: number[] };

export function fill(route: Lane, points: Point[], knots: Knot[], span: number): Fill {
  type Timed = Knot & { turn?: "enter" | "leave"; length: number };
  const g = simplify(points);
  const all: Timed[] = knots.map((knot) => ({
    ...knot,
    length: route.lengthAt(knot.at),
  }));
  // Corners into and out of a horizontal run are knots too.
  for (let i = 1; i < g.length - 1; i++) {
    const fromLevel = g[i - 1].y === g[i].y;
    const toLevel = g[i].y === g[i + 1].y;
    if (fromLevel === toLevel) continue;
    all.push({
      at: g[i],
      turn: toLevel ? "enter" : "leave",
      length: route.lengthAt(g[i]),
    });
  }
  all.sort((a, b) => a.length - b.length);

  const triggers: number[] = [];
  const lengths: number[] = [];
  all.forEach((knot, i) => {
    const { y } = knot.at;
    let trigger: number | undefined;
    if (trigger === undefined && knot.turn === "enter") {
      // Start crossing a little before the run's height...
      const before = all[i - 1]?.at.y ?? y;
      trigger = y - Math.min(span / 2, (y - before) / 2);
    } else if (trigger === undefined && knot.turn === "leave") {
      // ...and finish a little after it (or after the stroke started, if it starts late).
      const after = all[i + 1]?.at.y ?? y;
      trigger = Math.max(y, triggers.at(-1) ?? y) + Math.min(span / 2, (after - y) / 2);
    }
    trigger ??= knot.trigger ?? y;

    const previous = triggers.at(-1);
    if (previous === undefined) {
      triggers.push(trigger);
      lengths.push(knot.length);
    } else if (knot.length > lengths[lengths.length - 1]) {
      triggers.push(Math.max(trigger, previous + 0.5));
      lengths.push(knot.length);
    }
  });
  return { triggers, lengths };
}

/**
 * The line the trail fills up to sits at this height of the viewport: the
 * fill, the station nodes, the card borders and the illustrations all use it,
 * so each moves exactly when the fill reaches it.
 */
export const READ_LINE = 0.6;

/** Viewport margin that makes `whileInView` fire when an element's top meets the reading line. */
export const readLineMargin = `0px 0px -${Math.round((1 - READ_LINE) * 100)}% 0px`;

/** A stroke of the trail, timed to the reading line: its path, its length and its fill. */
export type Stroke = { d: string; length: number; fill: Fill };

/**
 * A stroke through orthogonal `points`, filled as the reading line passes down
 * it. By default it starts and ends as the reading line meets its first and
 * last points; `timing` sets either trigger explicitly, for a stroke that
 * carries on from another one at the same height.
 */
export function stroke(
  points: Point[],
  radius: number,
  span: number,
  timing: { from?: number; to?: number } = {},
): Stroke {
  const route = lane(points, radius);
  const ends = [
    { at: points[0], trigger: timing.from },
    { at: points[points.length - 1], trigger: timing.to },
  ];
  return { d: route.d, length: route.length, fill: fill(route, points, ends, span) };
}

export type Box = { x: number; y: number; width: number; height: number };
export type Side = "left" | "right";

/**
 * The trail running round a card as its border: it reaches the card at a top
 * corner (`entry`), splits there into two strokes that run round either side
 * of the card, and they meet again at a bottom corner (`exit`), where the
 * trail leaves. The entry and exit corners stay sharp, a joint in the pipe;
 * the other corners follow the card's `radius`.
 */
export function border(
  box: Box,
  entry: Side,
  exit: Side,
  radius: number,
  span: number,
): [Stroke, Stroke] {
  const top = box.y;
  const bottom = box.y + box.height;
  const x = (side: Side) => (side === "left" ? box.x : box.x + box.width);
  const other = (side: Side): Side => (side === "left" ? "right" : "left");
  const start = { x: x(entry), y: top };

  // Straight down the entry side, then along the bottom if the exit is across.
  const near: Point[] = [start, { x: x(entry), y: bottom }];
  if (exit !== entry) near.push({ x: x(exit), y: bottom });
  // Along the top and down the far side, then back along the bottom if the exit is on the entry side.
  const far: Point[] = [
    start,
    { x: x(other(entry)), y: top },
    { x: x(other(entry)), y: bottom },
  ];
  if (exit === entry) far.push({ x: x(exit), y: bottom });

  return [stroke(near, radius, span), stroke(far, radius, span)];
}
