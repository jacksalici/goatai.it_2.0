"use client";

import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";

/**
 * Small illustrations for the "How we work" trail, drawn with the dot motif of
 * the dot field. They don't loop: each is scrubbed by scroll, through a
 * `progress` from 0 (the trail reaches the card's top) to 1 (it leaves the
 * card's bottom), the same stretch over which the trail draws the card's
 * border. Progress 1 is the finished picture, also shown with reduced motion.
 *
 * Colors: Ink and Stone, with Coral as the only accent, so the illustrations
 * stand apart from the Tech Blue trail round them.
 */

export type JourneyArtName = "listen" | "prove" | "adapt" | "invent" | "scale";

type Progress = { progress: MotionValue<number> };
type Point = { x: number; y: number };

const W = 240;
const H = 150;
const GAP = 20;

/** The background grid of Stone dots shared by every illustration. */
const grid = Array.from({ length: 11 * 7 }, (_, i) => ({
  x: GAP + (i % 11) * GAP,
  y: 15 + Math.floor(i / 11) * GAP,
}));

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block h-auto w-full">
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
    </svg>
  );
}

/** Listen: Coral rings spread one after the other from a single point, like a voice being heard. */
const RINGS = [
  { from: 0.1, to: 0.5, r: 24, opacity: 1 },
  { from: 0.3, to: 0.7, r: 44, opacity: 0.6 },
  { from: 0.5, to: 0.9, r: 64, opacity: 0.3 },
];

function Ring({ ring, progress }: { ring: (typeof RINGS)[number] } & Progress) {
  const r = useTransform(progress, [ring.from, ring.to], [4, ring.r]);
  // Invisible until it starts, then fades to its resting strength as it grows.
  const strokeOpacity = useTransform(
    progress,
    [ring.from, ring.from + 0.01, ring.to],
    [0, 1, ring.opacity],
  );
  return (
    <m.circle
      cx={120}
      cy={75}
      r={r}
      strokeOpacity={strokeOpacity}
      fill="none"
      strokeWidth={1}
      className="stroke-coral"
    />
  );
}

function Listen({ progress }: Progress) {
  return (
    <Frame>
      {RINGS.map((ring) => (
        <Ring key={ring.r} ring={ring} progress={progress} />
      ))}
      <circle cx={120} cy={75} r={4} className="fill-ink" />
    </Frame>
  );
}

/** Prove: a rising Coral signal lights up point by point, left to right. */
const signal = [115, 115, 95, 95, 75, 75, 55, 55, 35].map((y, i) => ({
  x: 40 + i * GAP,
  y,
}));

function SignalDot({ index, progress }: { index: number } & Progress) {
  const at = 0.1 + (0.75 * index) / (signal.length - 1);
  // Pops slightly past its size, then settles.
  const r = useTransform(progress, [at, at + 0.04, at + 0.08], [0, 4, 3]);
  return (
    <m.circle cx={signal[index].x} cy={signal[index].y} r={r} className="fill-coral" />
  );
}

function Prove({ progress }: Progress) {
  return (
    <Frame>
      {signal.map((dot, i) => (
        <SignalDot key={dot.x} index={i} progress={progress} />
      ))}
    </Frame>
  );
}

/** Adapt: parts ride a line through a camera and come out checked (Coral). */
const CAMERA_X = 120;
const RIDE = 60;
const parts = [-30, 30, 90, 150];

function Part({ start, progress }: { start: number } & Progress) {
  const x = useTransform(progress, [0, 1], [start, start + RIDE]);
  // Checked as it passes under the camera.
  const fillOpacity = useTransform(x, [CAMERA_X - 4, CAMERA_X + 4], [0, 1]);
  return (
    <m.g style={{ x }}>
      <rect x={-5} y={90} width={10} height={10} rx={2} className="fill-ink" />
      <m.rect
        x={-5}
        y={90}
        width={10}
        height={10}
        rx={2}
        fillOpacity={fillOpacity}
        className="fill-coral"
      />
    </m.g>
  );
}

function Adapt({ progress }: Progress) {
  return (
    <Frame>
      <line x1={0} y1={101} x2={W} y2={101} strokeWidth={1} className="stroke-stone" />
      {parts.map((start) => (
        <Part key={start} start={start} progress={progress} />
      ))}
      <path
        d="M100 84V76h8M132 76h8v8M140 108v8h-8M108 116h-8v-8"
        fill="none"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-coral"
      />
    </Frame>
  );
}

/**
 * Invent: a new network wires itself up. The input neurons appear, the Coral
 * connections draw one after the other, and each neuron pops in as the first
 * connection reaches it.
 */
const layers = [
  { x: 60, ys: [45, 75, 105] },
  { x: 120, ys: [30, 60, 90, 120] },
  { x: 180, ys: [60, 90] },
];
const DRAW_FROM = 0.1;
const DRAW_TO = 0.85;
const DRAW_LENGTH = 0.1;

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
  return first === -1 ? 0 : edgeStart(first) + DRAW_LENGTH;
}

function Edge({ index, progress }: { index: number } & Progress) {
  const start = edgeStart(index);
  const pathLength = useTransform(progress, [start, start + DRAW_LENGTH], [0, 1]);
  // A zero-length path still shows its cap: hide it until it starts drawing.
  const opacity = useTransform(pathLength, (value) => (value > 0 ? 1 : 0));
  return (
    <m.path
      d={edges[index].d}
      fill="none"
      strokeWidth={1}
      className="stroke-coral"
      style={{ pathLength, opacity }}
    />
  );
}

function Neuron({ x, y, progress }: Point & Progress) {
  const at = neuronAt(x, y);
  // Pops slightly past its size, then settles.
  const r = useTransform(progress, [at, at + 0.03, at + 0.06], [0, 4.5, 3.5]);
  return <m.circle cx={x} cy={y} r={r} className="fill-ink" />;
}

function Invent({ progress }: Progress) {
  return (
    <Frame>
      {edges.map((edge, index) => (
        <Edge key={edge.d} index={index} progress={progress} />
      ))}
      {layers.flatMap((layer) =>
        layer.ys.map((y) => (
          <Neuron key={`${layer.x}-${y}`} x={layer.x} y={y} progress={progress} />
        )),
      )}
    </Frame>
  );
}

/** Scale: from one working prototype (Coral), the grid fills out ring by ring, a few more dots Coral. */
const ORIGIN = { x: 120, y: 75 };
const FAR = Math.hypot(100, 60);
/** Dots that come out Coral, like the prototype. */
const accents = new Set(["60-35", "200-55", "180-115", "160-35", "80-115"]);

function ScaleDot({ x, y, progress }: Point & Progress) {
  const at = 0.05 + (0.75 * Math.hypot(x - ORIGIN.x, y - ORIGIN.y)) / FAR;
  const r = useTransform(progress, [at, at + 0.08], [0, 2.2]);
  return (
    <m.circle
      cx={x}
      cy={y}
      r={r}
      className={accents.has(`${x}-${y}`) ? "fill-coral" : "fill-ink"}
    />
  );
}

function Scale({ progress }: Progress) {
  return (
    <Frame>
      {grid
        .filter((dot) => dot.x !== ORIGIN.x || dot.y !== ORIGIN.y)
        .map((dot) => (
          <ScaleDot key={`${dot.x}-${dot.y}`} x={dot.x} y={dot.y} progress={progress} />
        ))}
      <circle cx={ORIGIN.x} cy={ORIGIN.y} r={3.5} className="fill-coral" />
    </Frame>
  );
}

const arts: Record<JourneyArtName, (props: Progress) => React.ReactNode> = {
  listen: Listen,
  prove: Prove,
  adapt: Adapt,
  invent: Invent,
  scale: Scale,
};

export function JourneyArt({
  name,
  progress,
}: {
  name: JourneyArtName;
  progress: MotionValue<number>;
}) {
  const Art = arts[name];
  return <Art progress={progress} />;
}
