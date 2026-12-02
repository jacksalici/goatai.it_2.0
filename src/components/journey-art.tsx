"use client";

import { type Transition, useReducedMotion, type Variants } from "motion/react";
import * as m from "motion/react-m";

/**
 * Small looping illustrations for the "How we work" trail, drawn with the dot
 * motif of the dot field. Each one plays only while it is on screen ("on") and
 * rests on a still composition ("off") off screen and with reduced motion.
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
          r={1.5}
          className="fill-stone"
        />
      ))}
      {children}
    </m.svg>
  );
}

/** Listen: rings spread from a single point, like a voice being heard. */
function Listen() {
  return (
    <Frame>
      {[0, 1, 2].map((i) => (
        <m.circle
          key={i}
          cx={120}
          cy={75}
          fill="none"
          strokeWidth={1.5}
          className="stroke-brand"
          variants={{
            off: { r: 20 + i * 16, opacity: 1 - i * 0.3 },
            on: {
              r: [8, 68],
              opacity: [1, 0],
              transition: loop(3, { delay: i, ease: "easeOut" }),
            },
          }}
        />
      ))}
      <circle cx={120} cy={75} r={6} className="fill-ink" />
    </Frame>
  );
}

/** Prove: a scan crosses the data and leaves a rising signal lit. */
const SCAN_END = 0.6;
const signal = [115, 115, 95, 95, 75, 75, 55, 55, 35].map((y, i) => ({
  x: 40 + i * GAP,
  y,
}));

function Prove() {
  return (
    <Frame>
      <m.rect
        x={30}
        y={22}
        width={2}
        height={106}
        rx={1}
        className="fill-brand"
        variants={{
          off: { x: 0, opacity: 0 },
          on: {
            x: [0, 15, 180, 180, 180],
            opacity: [0, 1, 1, 0, 0],
            transition: loop(4, { times: [0, 0.05, SCAN_END, 0.7, 1], ease: "linear" }),
          },
        }}
      />
      {signal.map((dot) => {
        const lit = (SCAN_END * (dot.x - 30)) / 180;
        return (
          <m.circle
            key={dot.x}
            cx={dot.x}
            cy={dot.y}
            r={4}
            className="fill-brand"
            variants={{
              off: { opacity: 1 },
              on: {
                opacity: [0, 0, 1, 1, 0, 0],
                transition: loop(4, { times: [0, lit, lit + 0.03, 0.85, 0.95, 1] }),
              },
            }}
          />
        );
      })}
    </Frame>
  );
}

/** Adapt: parts ride a line through a camera and come out checked (Blue). */
const ITEMS = 4;
const RIDE = 6;

function Adapt() {
  return (
    <Frame>
      <line x1={0} y1={104} x2={W} y2={104} strokeWidth={2} className="stroke-stone" />
      {Array.from({ length: ITEMS }, (_, i) => {
        const timing = loop(RIDE, { delay: (i * RIDE) / ITEMS, ease: "linear" });
        const restX = 40 + i * 53;
        return (
          <m.g
            key={i}
            variants={{
              off: { x: restX },
              on: { x: [-20, W + 20], transition: timing },
            }}
          >
            <rect x={-7} y={88} width={14} height={14} rx={3} className="fill-ink" />
            <m.rect
              x={-7}
              y={88}
              width={14}
              height={14}
              rx={3}
              className="fill-brand"
              variants={{
                off: { opacity: restX > 120 ? 1 : 0 },
                on: {
                  // The part crosses the camera halfway through its ride.
                  opacity: [0, 0, 1, 1],
                  transition: { ...timing, times: [0, 0.48, 0.52, 1] },
                },
              }}
            />
          </m.g>
        );
      })}
      <path
        d="M98 83V73h10M132 73h10v10M142 109v10h-10M108 119H98v-10"
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand"
      />
    </Frame>
  );
}

/** Invent: a new network wires itself up, layer by layer. */
const layers = [
  { x: 60, ys: [45, 75, 105] },
  { x: 120, ys: [30, 60, 90, 120] },
  { x: 180, ys: [60, 90] },
];
const edges = layers.slice(0, -1).flatMap((layer, l) =>
  layer.ys.flatMap((y1) =>
    layers[l + 1].ys.map((y2) => ({
      d: `M${layer.x} ${y1}L${layers[l + 1].x} ${y2}`,
      from: l === 0 ? 0.05 : 0.3,
      to: l === 0 ? 0.3 : 0.55,
    })),
  ),
);

function Invent() {
  const draw = (from: number, to: number): Variants => ({
    off: { pathLength: 1, opacity: 1 },
    on: {
      pathLength: [0, 0, 1, 1, 1],
      opacity: [1, 1, 1, 1, 0],
      transition: loop(5, { times: [0, from, to, 0.85, 1], ease: "easeInOut" }),
    },
  });
  return (
    <Frame>
      {edges.map((edge) => (
        <m.path
          key={edge.d}
          d={edge.d}
          fill="none"
          strokeWidth={1.5}
          className="stroke-lilac"
          variants={draw(edge.from, edge.to)}
        />
      ))}
      {layers[2].ys.map((y) => (
        <m.circle
          key={y}
          cx={180}
          cy={y}
          r={10}
          fill="none"
          strokeWidth={2}
          className="stroke-lilac"
          variants={{
            off: { opacity: 1 },
            on: {
              opacity: [0, 0, 1, 1, 0],
              transition: loop(5, { times: [0, 0.55, 0.6, 0.85, 1] }),
            },
          }}
        />
      ))}
      {layers.flatMap((layer) =>
        layer.ys.map((y) => (
          <circle
            key={`${layer.x}-${y}`}
            cx={layer.x}
            cy={y}
            r={5}
            className="fill-ink"
          />
        )),
      )}
    </Frame>
  );
}

/** Scale: from one working prototype (Blue) to every slot of the grid. */
const ORIGIN = { x: 120, y: 75 };
const FAR = Math.hypot(100, 60);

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
              className="fill-ink"
              variants={{
                off: { r: 3 },
                on: {
                  r: [0, 0, 3, 3, 0],
                  transition: loop(4, { times: [0, at, at + 0.06, 0.88, 1] }),
                },
              }}
            />
          );
        })}
      <circle cx={ORIGIN.x} cy={ORIGIN.y} r={5} className="fill-brand" />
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
