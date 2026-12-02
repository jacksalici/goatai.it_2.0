"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";

import { JourneyArt } from "@/components/journey-art";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { journey } from "@/lib/content";

/**
 * The line the trail fills up to sits at this height of the viewport: the fill
 * and the station nodes both use it, so a node lights up exactly when the fill
 * reaches it.
 */
const READ_LINE = "60%";

/** Palette variable of the node at position `t` (0 = first, 1 = end): Blue, then Lilac, then Coral. */
function nodeColor(t: number) {
  if (t >= 1) return "--coral";
  return t < 1 / 3 ? "--blue" : "--lilac";
}

const nodeCount = journey.length + 1;
const colors = Array.from({ length: nodeCount }, (_, i) =>
  nodeColor(i / (nodeCount - 1)),
);

/** Until the nodes are measured, spread the colors evenly. */
const evenStops = colors.map((_, i) => (i / (nodeCount - 1)) * 100);

function trailGradient(stops: number[]) {
  const parts = colors.map((color, i) => `var(${color}) ${stops[i].toFixed(2)}%`);
  return `linear-gradient(to bottom, var(${colors[0]}) 0%, ${parts.join(", ")})`;
}

/** A station on the trail: a Stone ring whose core, in the trail's color at that point, appears once reached. */
function Node({ color, final = false }: { color: string; final?: boolean }) {
  return (
    <m.span
      aria-hidden="true"
      data-node
      className="absolute top-0.5 left-0 grid size-[23px] place-items-center rounded-full border-3 border-stone bg-background"
      initial="idle"
      whileInView="reached"
      viewport={{ margin: `0px 0px -${100 - Number.parseInt(READ_LINE, 10)}% 0px` }}
    >
      <m.span
        className="size-[11px] rounded-full"
        style={{ backgroundColor: `var(${color})` }}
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
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: `var(${color})` }}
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

/** "How we work": the way GoatAI walks a project, as a trail filled by scrolling. */
export function Journey() {
  const section = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLOListElement>(null);
  const [stops, setStops] = useState(evenStops);

  const { scrollYProgress } = useScroll({
    target: trail,
    offset: [`start ${READ_LINE}`, `end ${READ_LINE}`],
  });
  // Reveal the gradient from the top instead of stretching it, so each color stays put.
  const clipPath = useTransform(
    scrollYProgress,
    (progress) => `inset(0 0 ${((1 - progress) * 100).toFixed(2)}% 0 round 3px)`,
  );

  // Pin each color of the gradient to the center of its node.
  useEffect(() => {
    const list = trail.current;
    const root = section.current;
    if (!list || !root) return;
    const measure = () => {
      const top = list.getBoundingClientRect().top;
      const height = list.offsetHeight;
      const nodes = root.querySelectorAll<HTMLElement>("[data-node]");
      setStops(
        Array.from(nodes, (node) => {
          const box = node.getBoundingClientRect();
          return Math.min(100, ((box.top + box.height / 2 - top) / height) * 100);
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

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

      <div ref={section} className="relative">
        <ol ref={trail} className="relative">
          {/* The track (Stone) and its fill (Blue to Lilac to Coral), driven by scroll. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-[10px] w-[3px] rounded-full bg-stone"
          />
          <m.span
            aria-hidden="true"
            style={{ clipPath, backgroundImage: trailGradient(stops) }}
            className="absolute inset-y-0 left-[8.5px] w-[6px]"
          />

          {journey.map((step, index) => (
            <li key={step.label} className="relative pb-20 pl-11 sm:pb-28 sm:pl-16">
              <Node color={colors[index]} />
              <div
                className={
                  step.art
                    ? "grid items-start gap-8 md:grid-cols-2 md:gap-12"
                    : undefined
                }
              >
                <Reveal className="max-w-120">
                  <p className="mb-4 eyebrow">{step.label}</p>
                  <h3 className="mb-4 font-bold heading-36pt text-[28px] leading-[1.15] sm:text-[34px]">
                    {step.title}
                  </h3>
                  <p className="text-[17px] leading-normal">{step.body}</p>
                </Reveal>

                {step.art && (
                  <Reveal index={1} className="overflow-hidden rounded-3xl bg-card">
                    <JourneyArt name={step.art} />
                  </Reveal>
                )}

                {step.paths && (
                  <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    {step.paths.map((path, pathIndex) => (
                      <Reveal
                        key={path.label}
                        index={pathIndex + 1}
                        className="overflow-hidden rounded-3xl bg-card"
                      >
                        <JourneyArt name={path.art} />
                        <div className="p-6 pt-2 sm:p-7.5 sm:pt-2">
                          <p className="mb-3 eyebrow">{path.label}</p>
                          <h4 className="mb-3 text-xl font-bold heading-36pt">
                            {path.title}
                          </h4>
                          <p className="leading-normal">{path.body}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* The end of the trail: where every project lands. */}
        <div className="relative pl-11 sm:pl-16">
          <Node color={colors[nodeCount - 1]} final />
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
      </div>
    </section>
  );
}
