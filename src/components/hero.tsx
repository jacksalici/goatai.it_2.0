import Link from "next/link";

import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <>
      <section className="shell pt-12 pb-10 text-center sm:pt-16 sm:pb-13">
        <Reveal>
          <h1 className="text-[42px] leading-[1.03] sm:text-[clamp(52px,6.1vw,88px)] sm:leading-[0.98]">
            <span className="block font-medium heading-36pt">
              Artificial Intelligence,
            </span>
            <em className="mt-1 block sm:mt-0">powered by humans.</em>
          </h1>
        </Reveal>
        <Reveal index={1}>
          <p className="mt-7 px-2.5 text-base leading-normal sm:text-[17px]">
            Born in a university lab in Modena, we build AI and computer vision tailored
            to your needs.
          </p>
        </Reveal>
        <Reveal
          index={2}
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg" className="w-60 sm:w-auto">
            <Link href="/contact">Start building with us</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-60 sm:w-auto">
            <a href="#how-we-work">How we work</a>
          </Button>
        </Reveal>
      </section>
      <HeroVisual />
    </>
  );
}
