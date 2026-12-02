import { Reveal } from "@/components/motion";

/** Title block at the top of every inner page: h1 with serif accent, no eyebrow. */
export function PageHeader({
  title,
  intro,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="shell pt-12 pb-12 sm:pt-16 sm:pb-16">
      <Reveal>
        <h1 className="max-w-225 text-balance font-medium heading-36pt text-[44px] leading-[1.05] sm:text-[clamp(52px,6vw,80px)]">
          {title}
        </h1>
      </Reveal>
      {intro && (
        <Reveal index={1}>
          <p className="mt-6 max-w-160 text-base leading-normal sm:text-[17px]">
            {intro}
          </p>
        </Reveal>
      )}
      {children}
    </header>
  );
}
