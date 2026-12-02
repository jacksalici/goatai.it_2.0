"use client";

import { Globe, Mail } from "lucide-react";
import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";

import type { Member, SocialKind } from "@/lib/team";

/*
 * Team card: portrait on the left, name / role / socials on the right.
 * While the card is active (hover, keyboard focus, or a tap on touch screens)
 * the name's letters blow away and the nickname lands in their place, letter by
 * letter, with a coral underline swoosh; the funny bio blurs in under the role,
 * word by word; and a graffiti overlay is spray-painted over the portrait
 * (see SprayAvatar).
 */
export function TeamCard({ member }: { member: Member }) {
  const [active, setActive] = useState(false);
  const pointer = useRef("mouse");
  const playful = Boolean(member.overlay || member.nickname || member.funBio);

  return (
    <article
      data-active={active || undefined}
      tabIndex={playful ? 0 : undefined}
      onPointerDown={(e) => (pointer.current = e.pointerType)}
      onPointerEnter={(e) => playful && e.pointerType === "mouse" && setActive(true)}
      onPointerLeave={(e) => playful && e.pointerType === "mouse" && setActive(false)}
      // Touch and pen have no hover: a tap toggles the card instead.
      onClick={() => playful && pointer.current !== "mouse" && setActive((a) => !a)}
      onFocus={(e) => playful && e.target.matches(":focus-visible") && setActive(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(false);
      }}
      className="group flex gap-5 rounded-3xl sm:gap-7 outline-none focus-visible:focus-ring"
    >
      <SprayAvatar
        image={member.image}
        overlay={member.overlay}
        alt={member.name}
        active={active}
      />

      <div className="flex min-w-0 flex-1 flex-col py-1">
        <h2 className="font-semibold tracking-[-0.03em] text-[22px] leading-[1.2] sm:text-[26px]">
          <span className="sr-only">
            {member.name}
            {member.nickname && `, aka ${member.nickname}`}
          </span>
          {/* Name and nickname share one cell: the name's letters blow away, the nickname's land like paint splats. */}
          <span aria-hidden="true" className="grid">
            <span className="col-start-1 row-start-1">
              <Letters
                text={member.name}
                className={member.nickname ? nameLetter : "inline-block"}
              />
            </span>
            {member.nickname && (
              <span
                className="relative col-start-1 row-start-1 justify-self-start text-brand"
                style={{ "--n": member.nickname.length } as React.CSSProperties}
              >
                <Letters text={member.nickname} className={nickLetter} />
                <svg
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 -left-1 h-2.5 w-[calc(100%+12px)] overflow-visible"
                >
                  <path
                    d="M2 7 Q40 1 98 4"
                    pathLength={1}
                    fill="none"
                    stroke="var(--coral)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className={swoosh}
                  />
                </svg>
              </span>
            )}
          </span>
        </h2>

        <p className="mt-1 text-sm font-medium text-brand sm:text-base">
          {member.role}
        </p>

        {member.funBio && (
          <p className="mt-3 text-base leading-snug text-muted-foreground">
            {member.funBio.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className={bioWord} style={{ "--i": i } as React.CSSProperties}>
                  {word}
                </span>
              </Fragment>
            ))}
          </p>
        )}

        {member.socials && member.socials.length > 0 && (
          <ul className="mt-auto flex gap-3 pt-3">
            {member.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target={social.kind === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={`${member.name} on ${socialLabels[social.kind]}`}
                  onClick={(e) => e.stopPropagation()}
                  className="block text-subtle-foreground transition-colors hover:text-brand"
                >
                  <SocialIcon kind={social.kind} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------ text swap */

/*
 * Every letter / word carries its index in --i, so one class staggers them.
 * Each class has two delays: the base one runs when the card goes back to
 * rest, the group-data-active one when it turns active. The name leaves first
 * and comes back last; the nickname, swoosh and bio do the opposite.
 */
const nameLetter =
  "inline-block transition-[opacity,translate,filter] duration-300 ease-out [transition-delay:calc(160ms+var(--i)*22ms)] group-data-active:-translate-y-3 group-data-active:opacity-0 group-data-active:blur-[3px] group-data-active:[transition-delay:calc(var(--i)*18ms)] motion-reduce:transition-opacity";

const nickLetter =
  "inline-block translate-y-3 scale-160 rotate-[calc(var(--r)*1deg)] opacity-0 blur-[4px] transition-[opacity,translate,rotate,scale,filter] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] [transition-delay:calc(var(--i)*12ms)] group-data-active:translate-y-0 group-data-active:scale-100 group-data-active:rotate-0 group-data-active:opacity-100 group-data-active:blur-[0px] group-data-active:[transition-delay:calc(140ms+var(--i)*55ms)] motion-reduce:transition-opacity";

const swoosh =
  "[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-400 ease-out group-data-active:[stroke-dashoffset:0] group-data-active:[transition-delay:calc(260ms+var(--n)*55ms)]";

const bioWord =
  "inline-block translate-y-1 opacity-0 blur-[3px] transition-[opacity,translate,filter] duration-300 group-data-active:translate-y-0 group-data-active:opacity-100 group-data-active:blur-[0px] group-data-active:[transition-delay:calc(320ms+var(--i)*28ms)] motion-reduce:transition-opacity";

/** Tilt each nickname letter lands from, cycled: a hand-thrown, uneven feel. */
const tilts = [-16, 11, -7, 14, -12, 8];

/** Splits text into inline-block letters (words kept unbroken), indexed for staggering. */
function Letters({ text, className }: { text: string; className: string }) {
  let i = 0;
  return text.split(" ").map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {Array.from(word).map((char) => {
          const index = i++;
          return (
            <span
              key={index}
              className={className}
              style={
                {
                  "--i": index,
                  "--r": tilts[index % tilts.length],
                } as React.CSSProperties
              }
            >
              {char}
            </span>
          );
        })}
      </span>
    </Fragment>
  ));
}

/* ---------------------------------------------------------------- avatar */

/** Spray tuning. Sizes are fractions of the avatar width, times in ms. */
const spray = {
  paintDuration: 700,
  eraseDuration: 450,
  /** Horizontal passes the nozzle makes, top to bottom (serpentine). */
  passes: 3,
  /** Spread of the paint cone around the nozzle. */
  spread: 0.2,
  /** Big, dense droplets that build the solid coat, per 16 ms. */
  coat: 34,
  coatSize: [0.025, 0.06],
  /** Fine, wider specks that give the grainy spray-can edge, per 16 ms. */
  speckle: 90,
  speckleSize: [0.004, 0.012],
  speckleSpread: 1.8,
} as const;

function SprayAvatar({
  image,
  overlay,
  alt,
  active,
}: {
  image?: string;
  overlay?: string;
  alt: string;
  active: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLImageElement>(null);
  const engine = useRef<SprayEngine | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (
      !overlay ||
      reducedMotion ||
      !canvasRef.current ||
      !overlayRef.current ||
      !boxRef.current
    )
      return;
    engine.current ??= new SprayEngine(
      boxRef.current,
      canvasRef.current,
      overlayRef.current,
    );
    engine.current.run(active ? "paint" : "erase");
  }, [active, overlay, reducedMotion]);

  useEffect(() => () => engine.current?.stop(), []);

  return (
    <div
      ref={boxRef}
      className="relative aspect-3/4 w-36 shrink-0 overflow-hidden rounded-[20px] bg-lilac sm:w-44 lg:w-56"
    >
      {image ? (
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 224px, (min-width: 600px) 176px, 144px"
          className="object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 m-auto size-1/2 bg-foreground/15 mask-[url(/pictogram.svg)] mask-contain mask-center mask-no-repeat"
        />
      )}
      {overlay && (
        <>
          {/* Source for the canvas; shown directly (cross-fade) only with reduced motion.
              A plain <img>: the overlay is a small SVG, there is nothing to optimize. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={overlayRef}
            src={overlay}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
              reducedMotion && active ? "opacity-100" : "opacity-0"
            }`}
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 size-full"
          />
        </>
      )}
    </div>
  );
}

type Mode = "paint" | "erase";

/**
 * Paints the graffiti overlay through a mask built from spray droplets.
 * A virtual nozzle sweeps the avatar in serpentine passes; every frame it
 * drops a few big droplets (the coat) and many fine specks (the overspray),
 * normally distributed around it. Erasing replays the same spray with
 * "destination-out", so the clean portrait comes back the same way.
 */
class SprayEngine {
  private mask = document.createElement("canvas");
  private frame = 0;
  private mode: Mode = "erase";
  private start = 0;
  private last = 0;
  private painted = false;

  constructor(
    private box: HTMLElement,
    private canvas: HTMLCanvasElement,
    private img: HTMLImageElement,
  ) {}

  run(mode: Mode) {
    if (mode === this.mode) return;
    if (mode === "erase" && !this.painted) {
      this.mode = mode;
      return;
    }
    this.mode = mode;
    if (mode === "paint" && !this.painted) this.resize();
    if (!this.img.complete || !this.img.naturalWidth) {
      this.img.addEventListener("load", () => this.mode === mode && this.begin(), {
        once: true,
      });
      return;
    }
    this.begin();
  }

  stop() {
    cancelAnimationFrame(this.frame);
  }

  private begin() {
    cancelAnimationFrame(this.frame);
    this.start = this.last = performance.now();
    this.painted = true;
    this.frame = requestAnimationFrame(this.tick);
  }

  private resize() {
    const { width, height } = this.box.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    for (const c of [this.canvas, this.mask]) {
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
    }
  }

  private tick = (now: number) => {
    const duration = this.mode === "paint" ? spray.paintDuration : spray.eraseDuration;
    const p = Math.min((now - this.start) / duration, 1);
    const steps = Math.min((now - this.last) / 16, 4);
    this.last = now;

    const m = this.mask.getContext("2d")!;
    const { width: w, height: h } = this.mask;
    m.globalCompositeOperation =
      this.mode === "paint" ? "source-over" : "destination-out";
    m.fillStyle = "#000";

    if (p >= 1) {
      // Seal the last pinholes so the end state is exact.
      if (this.mode === "paint") m.fillRect(0, 0, w, h);
      else m.clearRect(0, 0, w, h);
    } else {
      // Nozzle position along a serpentine path, slightly past the edges.
      const pass = Math.min(Math.floor(p * spray.passes), spray.passes - 1);
      const t = p * spray.passes - pass;
      const nx = -0.1 + 1.2 * (pass % 2 ? 1 - t : t);
      const ny = (pass + 0.5) / spray.passes;
      this.droplets(
        m,
        nx * w,
        ny * h,
        spray.coat * steps,
        spray.coatSize,
        spray.spread,
        w,
      );
      this.droplets(
        m,
        nx * w,
        ny * h,
        spray.speckle * steps,
        spray.speckleSize,
        spray.spread * spray.speckleSpread,
        w,
      );
    }

    this.draw();

    if (p < 1) this.frame = requestAnimationFrame(this.tick);
    else if (this.mode === "erase") this.painted = false;
  };

  private droplets(
    m: CanvasRenderingContext2D,
    x: number,
    y: number,
    count: number,
    [min, max]: readonly [number, number],
    spread: number,
    w: number,
  ) {
    m.beginPath();
    for (let i = 0; i < count; i++) {
      const [gx, gy] = gaussian();
      const r = (min + Math.random() * (max - min)) * w;
      const dx = x + gx * spread * w;
      const dy = y + gy * spread * w * 1.3;
      m.moveTo(dx + r, dy);
      m.arc(dx, dy, r, 0, Math.PI * 2);
    }
    m.fill();
  }

  private draw() {
    const c = this.canvas.getContext("2d")!;
    const { width: w, height: h } = this.canvas;
    c.globalCompositeOperation = "source-over";
    c.clearRect(0, 0, w, h);
    c.drawImage(this.mask, 0, 0);
    c.globalCompositeOperation = "source-in";
    // object-fit: cover
    const { naturalWidth: iw, naturalHeight: ih } = this.img;
    const scale = Math.max(w / iw, h / ih);
    c.drawImage(
      this.img,
      (w - iw * scale) / 2,
      (h - ih * scale) / 2,
      iw * scale,
      ih * scale,
    );
  }
}

/** Two independent standard normal samples (Box–Muller). */
function gaussian(): [number, number] {
  const u = 1 - Math.random();
  const v = Math.random();
  const r = Math.sqrt(-2 * Math.log(u));
  return [r * Math.cos(2 * Math.PI * v), r * Math.sin(2 * Math.PI * v)];
}

/* --------------------------------------------------------------- socials */

const socialLabels: Record<SocialKind, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  website: "the web",
  email: "email",
};

/* Brand marks from Simple Icons (CC0); lucide no longer ships brand icons. */
function SocialIcon({ kind }: { kind: SocialKind }) {
  if (kind === "website") return <Globe className="size-[18px]" aria-hidden="true" />;
  if (kind === "email") return <Mail className="size-[18px]" aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
      <path d={kind === "github" ? githubPath : linkedinPath} />
    </svg>
  );
}

const githubPath =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";

const linkedinPath =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
