"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

import { JourneyArt } from "@/components/journey-art";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { journey } from "@/lib/content";

/**
 * The line the trail fills up to sits at this height of the viewport: the Blue
 * fill and the station nodes both use it, so a node lights up exactly when the
 * fill reaches it.
 */
const READ_LINE = "60%";

/** A station on the trail: a Stone ring whose Blue core appears once reached. */
function Node({ final = false }: { final?: boolean }) {
  return (
    <m.span
      aria-hidden="true"
      className="absolute top-0.5 left-0 grid size-[23px] place-items-center rounded-full border-2 border-stone bg-background"
      initial="idle"
      whileInView="reached"
      viewport={{ margin: `0px 0px -${100 - Number.parseInt(READ_LINE, 10)}% 0px` }}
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

function StepLabel({ index, label }: { index: number; label: string }) {
  return (
    <p className="mb-4 text-[13px] font-medium uppercase">
      <span className="font-serif text-base normal-case italic">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="mx-2">·</span>
      {label}
    </p>
  );
}

/** "How we work": the way GoatAI walks a project, as a trail filled by scrolling. */
export function Journey() {
  const trail = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: trail,
    offset: [`start ${READ_LINE}`, `end ${READ_LINE}`],
  });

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

      <div className="relative">
        <ol ref={trail} className="relative">
          {/* The track (Stone) and its fill (Blue), driven by scroll. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-[11px] w-px bg-stone"
          />
          <m.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-y-0 left-[10px] w-[3px] origin-top rounded-full bg-brand"
          />

          {journey.map((step, index) => (
            <li key={step.label} className="relative pb-20 pl-11 sm:pb-28 sm:pl-16">
              <Node />
              <div
                className={
                  step.art
                    ? "grid items-start gap-8 md:grid-cols-2 md:gap-12"
                    : undefined
                }
              >
                <Reveal className="max-w-120">
                  <StepLabel index={index} label={step.label} />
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
                          <p className="mb-3 text-[13px] font-medium uppercase">
                            {path.label}
                          </p>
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
          <Node final />
          <Reveal className="max-w-200">
            <StepLabel index={journey.length} label="People" />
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
