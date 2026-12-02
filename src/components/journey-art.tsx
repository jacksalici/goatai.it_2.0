"use client";

import { type Transition, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

/**
 * Small looping illustrations for the "How we work" trail, drawn with the dot
 * motif of the dot field. Each one plays only while it is on screen ("on") and
 * rests on a still composition ("off") off screen and with reduced motion.
 *
 * Every loop starts from its still composition, so nothing jumps when it begins
 * to play: elements that repeat in a stream (rings, parts on a line) start part
 * way through their cycle (a negative delay) instead of waiting their turn.
 *
 * Colors: Ink and Stone, Blue as the lead accent, Coral and Lilac in small,
 * meaningful touches.
 */

export type JourneyArtName = "listen" | "prove" | "adapt" | "invent" | "scale";

const W = 240;
const H = 150;
const GAP = 20;

/** The background grid of Stone dots shared by every illustration. */
const grid = Array.from({ length: 11 * 7 }, (_, i) => ({
  x: GAP + (i % 11) * GAP,
  y: 15 + Math.floor(i / 11) * GAP,
}));

function loop(duration: number, extra: Transition = {}): Transition {
  return { duration, repeat: Infinity, ...extra };
}

function Frame({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <m.svg
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden="true"
      className="block h-auto w-full"
      initial="off"
      whileInView={reduce ? undefined : "on"}
      viewport={{ amount: 0.4 }}
    >
      {grid.map((dot) => (
        <circle
          key={`${dot.x}-${dot.y}`}
          cx={dot.x}
          cy={dot.y}
          r={1.2}
          className="fill-stone"
        />
      ))}
      {children}
    </m.svg>
  );
}

/** Listen: Blue rings spread from a single point, like a voice being heard. */
const RINGS = 3;
const RING_CYCLE = 3.6;
const RING_FROM = 6;
const RING_TO = 68;

function Listen() {
  return (
    <Frame>
      {Array.from({ length: RINGS }, (_, i) => {
        // Each ring is a third of a cycle ahead of the next, from the first frame.
        const phase = i / RINGS;
        return (
          <m.circle
            key={i}
            cx={120}
            cy={75}
            fill="none"
            strokeWidth={1}
            className="stroke-brand"
            variants={{
              off: {
                r: RING_FROM + (RING_TO - RING_FROM) * phase,
                strokeOpacity: 1 - phase,
              },
              on: {
                r: [RING_FROM, RING_TO],
                // strokeOpacity, not opacity: Motion hands opacity to the browser's
                // animation engine, which drifts from the JS-driven radius under a
                // negative delay and flashed the outer ring at full strength.
                strokeOpacity: [1, 0],
                transition: loop(RING_CYCLE, {
                  ease: "linear",
                  delay: -phase * RING_CYCLE,
                }),
              },
            }}
          />
        );
      })}
      <circle cx={120} cy={75} r={4} className="fill-ink" />
    </Frame>
  );
}

/**
 * Prove: a rising Coral signal fades, then lights up again point by point,
 * left to right. The cycle starts and ends on the lit signal, which is also
 * the still picture.
 */
const PROVE_CYCLE = 5;
const LIGHT_FROM = 0.25;
const LIGHT_TO = 0.75;
const signal = [115, 115, 95, 95, 75, 75, 55, 55, 35].map((y, i) => ({
  x: 40 + i * GAP,
  y,
}));

function Prove() {
  return (
    <Frame>
      {signal.map((dot, i) => {
        const lit = LIGHT_FROM + ((LIGHT_TO - LIGHT_FROM) * i) / (signal.length - 1);
        return (
          <m.circle
            key={dot.x}
            cx={dot.x}
            cy={dot.y}
            r={3}
            className="fill-coral"
            variants={{
              off: { opacity: 1 },
              on: {
                // Lit, fade out, dark until its turn, lit again.
                opacity: [1, 1, 0, 0, 1, 1],
                transition: loop(PROVE_CYCLE, {
                  times: [0, 0.1, 0.2, lit, lit + 0.03, 1],
                }),
              },
            }}
          />
        );
      })}
    </Frame>
  );
}

/** Adapt: parts ride a line through a camera and all come out checked (Blue). */
const ITEMS = 4;
const RIDE = 6;
const RIDE_FROM = -20;
const RIDE_TO = W + 20;
/** The part is under the camera (x = 120) at this fraction of its ride. */
const CHECKED_AT = (120 - RIDE_FROM) / (RIDE_TO - RIDE_FROM);

function Adapt() {
  return (
    <Frame>
      <line x1={0} y1={101} x2={W} y2={101} strokeWidth={1} className="stroke-stone" />
      {Array.from({ length: ITEMS }, (_, i) => {
        // Parts are spread along the line from the first frame.
        const phase = (i + 0.5) / ITEMS;
        const timing = loop(RIDE, { delay: -phase * RIDE, ease: "linear" });
        return (
          <m.g
            key={i}
            variants={{
              off: { x: RIDE_FROM + (RIDE_TO - RIDE_FROM) * phase },
              on: { x: [RIDE_FROM, RIDE_TO], transition: timing },
            }}
          >
            <rect x={-5} y={90} width={10} height={10} rx={2} className="fill-ink" />
            <m.rect
              x={-5}
              y={90}
              width={10}
              height={10}
              rx={2}
              className="fill-brand"
              variants={{
                off: { fillOpacity: phase > CHECKED_AT ? 1 : 0 },
                on: {
                  // fillOpacity stays in the same JS loop as the ride (see Listen).
                  fillOpacity: [0, 0, 1, 1],
                  transition: {
                    ...timing,
                    times: [0, CHECKED_AT - 0.02, CHECKED_AT + 0.02, 1],
                  },
                },
              }}
            />
          </m.g>
        );
      })}
      <path
        d="M100 84V76h8M132 76h8v8M140 108v8h-8M108 116h-8v-8"
        fill="none"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand"
      />
    </Frame>
  );
}

/**
 * Invent: a new network wires itself up. The cycle starts on the finished
 * network (the still picture), which fades; then the input neurons appear and
 * the Lilac connections draw one after the other, each neuron popping in as the
 * first connection reaches it, and the finished network holds.
 */
const INVENT_CYCLE = 4;
const layers = [
  { x: 60, ys: [45, 75, 105] },
  { x: 120, ys: [30, 60, 90, 120] },
  { x: 180, ys: [60, 90] },
];
const FADE_FROM = 0.05;
const FADE_TO = 0.12;
const DRAW_FROM = 0.18;
const DRAW_TO = 0.72;
const DRAW_LENGTH = 0.08;

const edges = layers.slice(0, -1).flatMap((layer, l) =>
  layer.ys.flatMap((y1) =>
    layers[l + 1].ys.map((y2) => ({
      d: `M${layer.x} ${y1}L${layers[l + 1].x} ${y2}`,
      to: { x: layers[l + 1].x, y: y2 },
    })),
  ),
);
const edgeStep = (DRAW_TO - DRAW_FROM - DRAW_LENGTH) / (edges.length - 1);
const edgeStart = (index: number) => DRAW_FROM + index * edgeStep;

/** When each neuron appears: inputs first, the others when a connection first reaches them. */
function neuronAt(x: number, y: number) {
  const first = edges.findIndex((edge) => edge.to.x === x && edge.to.y === y);
  return first === -1 ? DRAW_FROM - 0.05 : edgeStart(first) + DRAW_LENGTH;
}

function Invent() {
  return (
    <Frame>
      {edges.map((edge, index) => {
        const start = edgeStart(index);
        return (
          <m.path
            key={edge.d}
            d={edge.d}
            fill="none"
            strokeWidth={1}
            className="stroke-lilac"
            variants={{
              off: { pathLength: 1, opacity: 1 },
              on: {
                // Fades out, rewinds while invisible, then draws in its turn.
                pathLength: [1, 1, 0, 0, 1, 1],
                opacity: [1, 1, 0, 0, 1, 1],
                transition: {
                  pathLength: loop(INVENT_CYCLE, {
                    times: [0, FADE_TO, FADE_TO + 0.01, start, start + DRAW_LENGTH, 1],
                    ease: "easeOut",
                  }),
                  opacity: loop(INVENT_CYCLE, {
                    times: [0, FADE_FROM, FADE_TO, FADE_TO + 0.02, FADE_TO + 0.03, 1],
                  }),
                },
              },
            }}
          />
        );
      })}
      {layers.flatMap((layer) =>
        layer.ys.map((y) => {
          const at = neuronAt(layer.x, y);
          return (
            <m.circle
              key={`${layer.x}-${y}`}
              cx={layer.x}
              cy={y}
              className="fill-ink"
              variants={{
                off: { r: 3.5 },
                on: {
                  // Shrinks away with the fade, then pops slightly past its size and settles.
                  r: [3.5, 3.5, 0, 0, 4.5, 3.5, 3.5],
                  transition: loop(INVENT_CYCLE, {
                    times: [0, FADE_FROM, FADE_TO, at, at + 0.03, at + 0.06, 1],
                  }),
                },
              }}
            />
          );
        }),
      )}
    </Frame>
  );
}

/** Scale: from one working prototype (Blue) to every slot of the grid, a few of them Lilac and Coral. */
const ORIGIN = { x: 120, y: 75 };
const FAR = Math.hypot(100, 60);
const accents: Record<string, string> = {
  "60-35": "fill-lilac",
  "200-55": "fill-lilac",
  "180-115": "fill-lilac",
  "160-35": "fill-coral",
  "80-115": "fill-coral",
};

function Scale() {
  return (
    <Frame>
      {grid
        .filter((dot) => dot.x !== ORIGIN.x || dot.y !== ORIGIN.y)
        .map((dot) => {
          const at =
            0.08 + (0.5 * Math.hypot(dot.x - ORIGIN.x, dot.y - ORIGIN.y)) / FAR;
          return (
            <m.circle
              key={`${dot.x}-${dot.y}`}
              cx={dot.x}
              cy={dot.y}
              className={accents[`${dot.x}-${dot.y}`] ?? "fill-ink"}
              variants={{
                off: { r: 2.2 },
                on: {
                  // Starts full (the still picture), empties, then fills out from the origin.
                  r: [2.2, 2.2, 0, 0, 2.2, 2.2],
                  transition: loop(4, {
                    times: [0, 0.04, 0.1, at + 0.1, at + 0.16, 1],
                  }),
                },
              }}
            />
          );
        })}
      <circle cx={ORIGIN.x} cy={ORIGIN.y} r={3.5} className="fill-brand" />
    </Frame>
  );
}

const arts: Record<JourneyArtName, () => React.ReactNode> = {
  listen: Listen,
  prove: Prove,
  adapt: Adapt,
  invent: Invent,
  scale: Scale,
};

export function JourneyArt({ name }: { name: JourneyArtName }) {
  const Art = arts[name];
  return <Art />;
}
