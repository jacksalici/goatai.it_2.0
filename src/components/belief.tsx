"use client";

import * as m from "motion/react-m";

import { EASE_OUT, Reveal } from "@/components/motion";

/** "What we believe": the one statement the home page stands on. */
export function Belief() {
  return (
    <section aria-labelledby="belief-title" className="shell py-17 sm:py-24">
      <Reveal>
        <p className="mb-5 text-[13px] font-medium uppercase">What we believe</p>
      </Reveal>
      <Reveal>
        <h2
          id="belief-title"
          className="max-w-250 font-bold heading-36pt text-[34px] leading-[1.12] sm:text-[clamp(40px,4.6vw,64px)]"
        >
          AI can change how industry works, and the world with it.{" "}
          {/* The Highlight mark wipes in behind the phrase, line by line. */}
          <m.mark
            className="bg-transparent bg-no-repeat text-foreground"
            style={{
              backgroundImage: "linear-gradient(var(--highlight), var(--highlight))",
            }}
            initial={{ backgroundSize: "0% 100%" }}
            whileInView={{ backgroundSize: "100% 100%" }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.4 }}
          >
            But only if it is handled with care.
          </m.mark>
        </h2>
      </Reveal>
      <Reveal index={1}>
        <p className="mt-8 max-w-120 text-[17px] leading-normal md:ml-auto">
          For us that means three things: we say what a model can't do, we measure
          before we promise, and people keep the final say.
        </p>
      </Reveal>
    </section>
  );
}
