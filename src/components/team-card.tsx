"use client";

import { Globe, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Member, SocialKind } from "@/lib/team";

/*
 * Team card: a vertical Sand card that flips over in 3D. A click or tap flips
 * it (Enter or Space from the keyboard); resting the mouse on it for HOLD_MS
 * flips it too, while a Stone bar fills along the bottom to show it coming.
 * Front: square portrait, name, role and social links. Back: the boomerang
 * clip (see Avatar), the nickname, the fun bio and the same links. The hidden
 * face is `inert`, so focus and screen readers only ever reach the face on show.
 */
export function TeamCard({ member }: { member: Member }) {
  const [active, setActive] = useState(false);
  const [holding, setHolding] = useState(false);
  const holdTimer = useRef<number | undefined>(undefined);
  const playful = Boolean(member.video || member.nickname || member.funBio);

  const stopHold = () => {
    window.clearTimeout(holdTimer.current);
    setHolding(false);
  };
  const toggle = () => {
    stopHold();
    setActive((a) => !a);
  };

  useEffect(() => () => window.clearTimeout(holdTimer.current), []);

  return (
    <article
      data-active={active || undefined}
      tabIndex={playful ? 0 : undefined}
      // Only a mouse rests on a card; touch and pen flip it with a tap.
      onPointerEnter={(e) => {
        if (!playful || e.pointerType !== "mouse" || active) return;
        setHolding(true);
        holdTimer.current = window.setTimeout(() => {
          setHolding(false);
          setActive(true);
        }, HOLD_MS);
      }}
      onPointerLeave={(e) => {
        if (!playful || e.pointerType !== "mouse") return;
        stopHold();
        setActive(false);
      }}
      onClick={() => playful && toggle()}
      onKeyDown={(e) => {
        if (!playful || e.target !== e.currentTarget) return;
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        toggle();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          stopHold();
          setActive(false);
        }
      }}
      className={`group h-full rounded-3xl outline-none perspective-distant focus-visible:focus-ring ${
        playful ? "cursor-pointer" : ""
      }`}
    >
      {/* Both faces share one grid cell: the card is as tall as the taller face. */}
      <div className={`grid h-full ${playful ? flipper : ""}`}>
        <div inert={active} className={`${face} ${playful ? front : ""}`}>
          {playful && (
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-stone ${
                holding ? "scale-x-100 transition-[scale] ease-linear" : "scale-x-0"
              }`}
              style={holding ? { transitionDuration: `${HOLD_MS}ms` } : undefined}
            />
          )}
          <Avatar image={member.image} alt={member.name} />
          <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
            <h2 className={title}>
              {member.name}
              {member.nickname && (
                <span className="sr-only">, aka {member.nickname}</span>
              )}
            </h2>
            <p className="mt-1 text-sm font-medium sm:text-base">{member.role}</p>
            <Socials member={member} />
          </div>
        </div>

        {playful && (
          <div inert={!active} className={`${face} ${back}`}>
            <Avatar image={member.image} video={member.video} active={active} />
            <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
              <p aria-hidden="true" className={title}>
                {member.nickname ?? member.name}
              </p>
              {member.funBio && (
                <p className="mt-1 text-base leading-snug">{member.funBio}</p>
              )}
              <Socials member={member} />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ flip */

/** How long the mouse rests on a card before it flips, in ms. */
const HOLD_MS = 1000;

/** Length of the turn, in ms: keep in step with `duration-1000` in `flipper`. */
const FLIP_MS = 1000;

/*
 * The flipper turns half a turn around the vertical axis; each face hides its
 * back side, and the back face starts turned away, so it shows once the card
 * has flipped. An ease-in-out makes the turn start and land softly.
 * With reduced motion nothing turns: the faces cross-fade instead.
 */
const flipper =
  "transform-3d transition-transform duration-1000 ease-[cubic-bezier(.65,0,.35,1)] group-data-active:rotate-y-180 motion-reduce:transition-none motion-reduce:group-data-active:rotate-y-0";

const face =
  "relative col-start-1 row-start-1 flex flex-col overflow-hidden rounded-3xl bg-card p-3 backface-hidden";

const front =
  "motion-reduce:transition-opacity motion-reduce:duration-300 motion-reduce:group-data-active:opacity-0";

const back =
  "rotate-y-180 motion-reduce:rotate-y-0 motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-300 motion-reduce:group-data-active:opacity-100";

const title = "font-bold heading-36pt text-[22px] leading-[1.2] sm:text-[26px]";

/* ---------------------------------------------------------------- avatar */

/**
 * Portraits and clips are 3:4, the avatar is square: crop to the face, which
 * sits a little above the middle of the frame.
 */
const facing = "object-cover object-[50%_30%]";

/**
 * Square portrait. With `video` (the back face) the boomerang clip fades in
 * (VP9 WebM) over the still and loops while the card is active; a browser
 * that cannot play it keeps the still. It fades in only once a
 * frame is playing, so a slow load never shows an empty box. On leave it
 * pauses but stays on screen while the card turns back (hiding it at once
 * would flash the still on the back face mid-turn), then rewinds and hides.
 * With reduced motion the still stays.
 */
function Avatar({
  image,
  video,
  alt = "",
  active = false,
}: {
  image?: string;
  video?: Member["video"];
  alt?: string;
  active?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active && !reducedMotion) {
      // play() rejects when interrupted by a quick leave: nothing to do then.
      el.play().catch(() => {});
      return;
    }
    el.pause();
    const rewind = window.setTimeout(() => {
      setPlaying(false);
      el.currentTime = 0;
    }, FLIP_MS);
    return () => window.clearTimeout(rewind);
  }, [active, reducedMotion]);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-lilac">
      {image ? (
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className={facing}
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 m-auto size-1/2 bg-foreground/15 mask-[url(/brand/goatai-pictogram.svg)] mask-contain mask-center mask-no-repeat"
        />
      )}
      {video && !reducedMotion && (
        <video
          ref={videoRef}
          aria-hidden="true"
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="metadata"
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 size-full ${facing} transition-opacity duration-300 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={video} type="video/webm" />
        </video>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- socials */

/** Social links, pinned to the bottom of a face. A click on one never flips the card. */
function Socials({ member }: { member: Member }) {
  if (!member.socials?.length) return null;
  return (
    <ul className="mt-auto flex gap-2 pt-4">
      {member.socials.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            target={social.kind === "email" ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={`${member.name} on ${socialLabels[social.kind]}`}
            onClick={(e) => e.stopPropagation()}
            className="grid size-9 place-items-center rounded-full bg-stone text-foreground transition-[translate] duration-200 hover:-translate-y-0.5"
          >
            <SocialIcon kind={social.kind} />
          </a>
        </li>
      ))}
    </ul>
  );
}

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
