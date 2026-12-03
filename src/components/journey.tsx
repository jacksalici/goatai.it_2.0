"use client";

import {
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";

import { JourneyArt, type JourneyArtName } from "@/components/journey-art";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { journey } from "@/lib/content";
import {
  border,
  type Box,
  interpolate,
  type Point,
  READ_LINE,
  readLineMargin,
  type Side,
  type Stroke,
  stroke,
} from "@/lib/trail";
import { cn } from "@/lib/utils";

/** Corner radius of the trail's own turns. */
const CORNER = 28;
/** Corner radius of the cards (rounded-3xl), which the trail follows as their border. */
const CARD_RADIUS = 24;
/** Scroll, in px, over which a horizontal run of the trail fills. */
const SPAN = 140;
/** Half the node's size. */
const NODE_R = 11.5;
/** Where the trail starts and ends when everything stacks: the left edge of the section. */
const RAIL = 0;

/** Each illustration card's place in the order the trail runs through them. */
const cardIndex: number[][] = [];
journey.reduce((next, step, i) => {
  const count = step.paths ? step.paths.length : 1;
  cardIndex[i] = Array.from({ length: count }, (_, k) => next + k);
  return next + count;
}, 0);

type Card = { box: Box; entry: Side; exit: Side };

const across = (side: Side): Side => (side === "left" ? "right" : "left");

/**
 * When everything stacks (below md), the side the trail runs down beside each
 * station's text: it starts on the left and switches sides through each card,
 * except the last, which it leaves on the left for the end.
 */
const stackedSides: Side[] = [];
journey.reduce<Side>((side, step, i) => {
  stackedSides[i] = side;
  if (i === journey.length - 1) return "left";
  const count = step.paths ? step.paths.length : 1;
  return count % 2 ? across(side) : side;
}, "left");

type Geometry = {
  height: number;
  strokes: Stroke[];
  nodes: Point[];
  cards: Card[];
};

/** Position and size of `el` inside `root`, from layout offsets, so running transforms (reveals) don't shift it. */
function boxIn(el: HTMLElement, root: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, width: el.offsetWidth, height: el.offsetHeight };
}

/** An orthogonal route from `from` down to `to`, crossing over at height `turn` if they are not in line. */
function route(from: Point, to: Point, turn: number): Point[] {
  // Within a pixel counts as in line: drop straight down.
  if (Math.abs(from.x - to.x) < 1) return [from, { x: from.x, y: to.y }];
  return [from, { x: from.x, y: turn }, { x: to.x, y: turn }, to];
}

/** The side of `box` nearest to `x`. */
const nearest = (box: Box, x: number): Side =>
  Math.abs(x - box.x) <= Math.abs(x - (box.x + box.width)) ? "left" : "right";
const edge = (box: Box, side: Side) => (side === "left" ? box.x : box.x + box.width);
/** Whether two boxes sit side by side rather than one above the other. */
const beside = (a: Box, b: Box) => a.x + a.width <= b.x || b.x + b.width <= a.x;

/**
 * Lays the trail through the measured cards.
 *
 * Where cards sit beside their text (from md), each card reaches the centre
 * line of the section with its inner side, so the trail can drop straight
 * from one card into the next. It enters a card at the top corner nearest to
 * where it comes from (the first card: opposite its exit), runs round it as
 * its border and leaves at the bottom corner nearest to where it goes next:
 * the centre, or the end node for the last card.
 *
 * At a fork side by side, a single line comes down the centre to the fork's
 * node, above the fork's text, and becomes two there: one lane turns across
 * to the first card's outer top corner, the other steps just far enough the
 * other way to drop straight down onto the second card's inner edge. The two lanes leave by the
 * cards' inner bottom corners and meet again at the centre on the way down.
 *
 * Where everything stacks, the cards are full width and the trail runs
 * straight down their sides: it enters each card on the side it comes down
 * and leaves by the opposite bottom corner, so it switches sides from card to
 * card without stepping in or out (see `stackedSides`).
 */
function measure(root: HTMLElement): Geometry | undefined {
  const stations = Array.from(root.querySelectorAll<HTMLElement>("[data-station]"));
  const ending = root.querySelector<HTMLElement>("[data-end]");
  const allCards = Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));
  if (!ending || !stations.length) return;

  const strokes: Stroke[] = [];
  const nodes: Point[] = [];
  const cards: Card[] = [];
  const center = root.offsetWidth / 2;
  const endBox = boxIn(ending, root);
  const endPad = Number.parseFloat(getComputedStyle(ending).paddingLeft);
  const endY = endBox.y + NODE_R + 2;
  const line = (points: Point[]) => strokes.push(stroke(points, CORNER, SPAN));
  const cardsOf = (station?: HTMLElement) =>
    station ? Array.from(station.querySelectorAll<HTMLElement>("[data-card]")) : [];
  // The trail turns halfway down the space below each station.
  const turnAfter = (station: HTMLElement) => {
    const box = boxIn(station, root);
    const pad = Number.parseFloat(getComputedStyle(station).paddingBottom);
    return box.y + box.height - pad / 2;
  };

  /** Draws the trail round a card from `entry` to `exit`; returns where it enters and leaves. */
  const wrap = (card: HTMLElement, entry: Side, exit: Side) => {
    const box = boxIn(card, root);
    strokes.push(...border(box, entry, exit, CARD_RADIUS, SPAN));
    cards[allCards.indexOf(card)] = { box, entry, exit };
    return {
      at: { x: edge(box, entry), y: box.y },
      out: { x: edge(box, exit), y: box.y + box.height },
    };
  };

  // Where the trail is: one point, or one per lane after a fork.
  let lanes: Point[] = [];
  let turn = 0;
  let stacked = true;
  stations.forEach((station, index) => {
    const [first, second] = cardsOf(station);
    const text = station.querySelector<HTMLElement>("[data-text]");
    const textBox = text ? boxIn(text, root) : undefined;
    const firstBox = boxIn(first, root);
    const last = index === stations.length - 1;
    stacked = second
      ? !beside(firstBox, boxIn(second, root))
      : !textBox || !beside(textBox, firstBox);
    const into = (at: Point) => {
      for (const from of lanes.length ? lanes : [{ x: at.x, y: 0 }])
        line(route(from, at, turn));
    };

    if (stacked) {
      // Straight down the side it comes on, then out by the opposite corner.
      let side = lanes.length ? nearest(firstBox, lanes[0].x) : "left";
      const runs = second ? [first, second] : [first];
      runs.forEach((card, k) => {
        const exit = last && k === runs.length - 1 ? "left" : across(side);
        const c = wrap(card, side, exit);
        if (k === 0) {
          into(c.at);
          nodes.push(c.at);
        } else line([lanes[0], c.at]);
        lanes = [c.out];
        side = exit;
      });
    } else if (!second) {
      // Beside its text: out toward the centre (or the end node), in from where it comes.
      const next = last ? endBox.x + endPad / 2 : center;
      const exit = nearest(firstBox, next);
      const entry = lanes.length ? nearest(firstBox, lanes[0].x) : across(exit);
      const a = wrap(first, entry, exit);
      into(a.at);
      nodes.push(a.at);
      lanes = [a.out];
    } else {
      // A fork side by side. A single line comes down the centre to the
      // fork's node, above the step's text; there it becomes two. One lane
      // turns across to the first card's outer top corner; the other steps a
      // little the other way, just enough to drop straight down onto the second
      // card's inner edge.
      const from = lanes[0] ?? { x: center, y: 0 };
      const dot = { x: from.x, y: turn - CORNER };
      line(route(from, dot, turn));
      nodes.push(dot);
      const inner = nearest(firstBox, center);
      const a = wrap(first, across(inner), inner);
      line(route(dot, a.at, turn));
      const secondInner = nearest(boxIn(second, root), center);
      const b = wrap(second, secondInner, secondInner);
      line(route(dot, b.at, turn));
      lanes = [a.out, b.out];
    }
    turn = turnAfter(station);
  });

  // The end of the trail: the human promise, beside its node.
  const end = { x: stacked ? RAIL : endBox.x + endPad / 2, y: endY };
  for (const from of lanes) line(route(from, end, turn));
  nodes.push(end);

  const height = root.offsetHeight;
  return { height, strokes, nodes, cards };
}

/** A value driven by the reading line's height in the section (`scroll` is its progress through it). */
function useReading(
  scroll: MotionValue<number>,
  height: number,
  compute: (reading: number) => number,
) {
  const value = useMotionValue(compute(scroll.get() * height));
  const update = useCallback(
    (progress: number) => value.set(compute(progress * height)),
    [value, height, compute],
  );
  useMotionValueEvent(scroll, "change", update);
  useEffect(() => update(scroll.get()), [scroll, update]);
  return value;
}

/** A station on the trail: a Stone ring whose Tech Blue core appears once reached. */
function Node({ at, final = false }: { at: Point; final?: boolean }) {
  return (
    <m.span
      aria-hidden="true"
      className="absolute grid size-[23px] place-items-center rounded-full border-3 border-stone bg-background"
      style={{ left: at.x - NODE_R, top: at.y - NODE_R }}
      initial="idle"
      whileInView="reached"
      viewport={{ margin: readLineMargin }}
    >
      <m.span
        className="size-[11px] rounded-full bg-brand"
        variants={{
          idle: { scale: 0 },
          reached: {
            scale: 1,
            transition: { type: "spring", stiffness: 420, damping: 18 },
          },
        }}
      />
      {final && (
        <m.span
          className="absolute inset-0 rounded-full bg-brand"
          variants={{
            idle: { scale: 1, opacity: 0 },
            reached: {
              scale: [1, 2.6],
              opacity: [0.5, 0],
              transition: { duration: 2, repeat: Infinity, ease: "easeOut" },
            },
          }}
        />
      )}
    </m.span>
  );
}

/** One stroke of the trail: its Stone track and, on top, the Tech Blue fill as far as the reading line has come. */
function TrailStroke({
  stroke: { d, length, fill },
  scroll,
  height,
}: {
  stroke: Stroke;
  scroll: MotionValue<number>;
  height: number;
}) {
  const reached = useCallback(
    (reading: number) => interpolate(reading, fill.triggers, fill.lengths) / length,
    [fill, length],
  );
  const progress = useReading(scroll, height, reached);
  // A zero-length dash still draws its round cap: hide the fill until it starts.
  const opacity = useTransform(progress, (value) => (value > 0 ? 1 : 0));
  return (
    <>
      <path d={d} fill="none" strokeWidth={3} className="stroke-stone" />
      <m.path
        d={d}
        fill="none"
        strokeWidth={6}
        className="stroke-brand"
        strokeLinecap="round"
        style={{ pathLength: progress, opacity }}
      />
    </>
  );
}

/** An illustration card, scrubbed by the reading line as the trail runs round it. */
function ArtCard({
  name,
  card,
  scroll,
  height,
  children,
  className,
}: {
  name: JourneyArtName;
  card?: Card;
  scroll: MotionValue<number>;
  height: number;
  children?: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const through = useCallback(
    (reading: number) => {
      if (reduce) return 1;
      if (!card) return 0;
      return Math.min(1, Math.max(0, (reading - card.box.y) / card.box.height));
    },
    [card, reduce],
  );
  const progress = useReading(scroll, height, through);
  // The corners where the trail enters and leaves are a sharp joint in the pipe.
  const corners: CSSProperties = card
    ? {
        [card.entry === "left" ? "borderTopLeftRadius" : "borderTopRightRadius"]: 0,
        [card.exit === "left" ? "borderBottomLeftRadius" : "borderBottomRightRadius"]:
          0,
      }
    : {};
  return (
    <div
      data-card
      style={corners}
      className={cn("overflow-hidden rounded-3xl bg-card", className)}
    >
      <JourneyArt name={name} progress={progress} />
      {children}
    </div>
  );
}

/** "How we work": the way GoatAI walks a project, as a trail filled by scrolling. */
export function Journey() {
  const section = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState<Geometry>();

  const { scrollYProgress } = useScroll({
    target: section,
    offset: [`start ${READ_LINE * 100}%`, `end ${READ_LINE * 100}%`],
  });

  // Lay the trail through the measured cards, again whenever the layout changes.
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const relayout = () => setGeometry(measure(root));
    relayout();
    const observer = new ResizeObserver(relayout);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const height = geometry?.height ?? 1;

  return (
    <section id="how-we-work" className="shell py-17 sm:py-24">
      <SectionHeading
        eyebrow="How we work"
        title={
          <>
            Sure-footed,
            <br />
            one step at a time.
          </>
        }
      >
        <p className="mb-1 max-w-105 text-[17px] leading-normal">
          Twenty years of research in computer vision and human behaviour, put to work
          in transportation, manufacturing, retail and safety.
        </p>
      </SectionHeading>

      <div ref={section} className="relative pt-14">
        <ol>
          {journey.map((step, index) => {
            // From md each card sits beside its text, on alternating sides, a
            // little lower than the text, inset from the page edge and
            // reaching the centre line. Stacked, cards are full width.
            const right = index % 2 === 1;
            return (
              <li key={step.label} data-station className="pb-20 sm:pb-28">
                <div
                  className={
                    step.art
                      ? "grid items-start gap-8 md:grid-cols-2 md:gap-16"
                      : undefined
                  }
                >
                  <Reveal
                    className={cn(
                      "max-w-120",
                      // Stacked, the text leaves room on the side the trail runs down.
                      stackedSides[index] === "left" ? "pl-8" : "ml-auto pr-8",
                      // The Build text stays clear of the trail and its branch.
                      step.art
                        ? "md:ml-0 md:px-0"
                        : "md:ml-0 md:max-w-1/2 md:pr-10 md:pl-16",
                      right && "md:order-2",
                    )}
                  >
                    <div data-text>
                      <p className="mb-4 eyebrow">{step.label}</p>
                      <h3 className="mb-4 font-bold heading-36pt text-[28px] leading-[1.15] sm:text-[34px]">
                        {step.title}
                      </h3>
                      <p className="text-[17px] leading-normal">{step.body}</p>
                    </div>
                  </Reveal>

                  {step.art && (
                    <Reveal
                      index={1}
                      className={cn(
                        "md:mt-10",
                        // The inner side reaches the centre line, across half the gap.
                        right ? "md:-mr-8 md:ml-8" : "md:mr-8 md:-ml-8",
                      )}
                    >
                      <ArtCard
                        name={step.art}
                        card={geometry?.cards[cardIndex[index][0]]}
                        scroll={scrollYProgress}
                        height={height}
                      />
                    </Reveal>
                  )}

                  {step.paths && (
                    <div
                      data-fork
                      className="mt-14 grid gap-5 md:grid-cols-2 md:gap-x-20"
                    >
                      {step.paths.map((path, pathIndex) => (
                        <Reveal
                          key={path.label}
                          index={pathIndex + 1}
                          className={pathIndex === 0 ? "md:ml-8" : "md:mr-8"}
                        >
                          <ArtCard
                            name={path.art}
                            card={geometry?.cards[cardIndex[index][pathIndex]]}
                            scroll={scrollYProgress}
                            height={height}
                            className="h-full"
                          >
                            <div className="p-6 pt-2 sm:p-7.5 sm:pt-2">
                              <p className="mb-3 eyebrow">{path.label}</p>
                              <h4 className="mb-3 text-xl font-bold heading-36pt">
                                {path.title}
                              </h4>
                              <p className="leading-normal">{path.body}</p>
                            </div>
                          </ArtCard>
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* The end of the trail: where every project lands. */}
        <div data-end className="pl-8 md:pl-16">
          <Reveal className="max-w-200">
            <p className="mb-4 eyebrow">People</p>
            <p className="font-bold heading-36pt text-[38px] leading-[1.08] sm:text-[clamp(44px,5vw,68px)]">
              We still believe <em>in humans.</em>
            </p>
            <p className="mt-6 max-w-130 text-[17px] leading-normal">
              AI should make work safer and better, not take people out of it. Your
              operators stay in control: the model flags what to check, and people
              decide.
            </p>
          </Reveal>
        </div>

        {/* The trail (Stone track, Tech Blue fill), over the cards it borders, and its nodes. */}
        {geometry && (
          <>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
            >
              {geometry.strokes.map((part) => (
                <TrailStroke
                  key={part.d}
                  stroke={part}
                  scroll={scrollYProgress}
                  height={geometry.height}
                />
              ))}
            </svg>
            {geometry.nodes.map((at, i) => (
              <Node
                key={`${at.x}-${at.y}`}
                at={at}
                final={i === geometry.nodes.length - 1}
              />
            ))}
          </>
        )}
      </div>
    </section>
  );
}
