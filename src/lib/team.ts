/* Only the last member is real: the others are placeholders to replace (names, roles, photos). */

export type SocialKind = "linkedin" | "github" | "website" | "email";

export type Member = {
  name: string;
  role: string;
  /** Portrait shown at rest: 3:4 WebP, 768 px wide (see docs/prompts/avatar-video.md). */
  image?: string;
  /** Boomerang clip on the back of the card: 3:4 VP9 WebM, same framing as `image`. See docs/prompts/avatar-video.md. */
  video?: string;
  /** Shown on hover, in place of the name. */
  nickname?: string;
  /** Shown on hover, in place of the role. Keep it to two or three short lines. */
  funBio?: string;
  socials?: { kind: SocialKind; href: string }[];
};

export const team: Member[] = [
  {
    name: "Name Surname",
    role: "Co-founder & CEO",
    funBio:
      "Turns client problems into research questions, and research answers into products.",
  },
  {
    name: "Name Surname",
    role: "Scientific advisor",
    funBio:
      "Professor at the University of Modena and Reggio Emilia, where GoatAI was born.",
  },
  {
    name: "Name Surname",
    role: "Senior ML engineer",
    funBio:
      "Tracking, re-identification and everything that needs to run in real time.",
  },
  {
    name: "Name Surname",
    role: "ML engineer",
    funBio: "Synthetic data pipelines and the occasional game engine hack.",
  },
  {
    name: "Name Surname",
    role: "Software engineer",
    funBio: "Edge deployment, dashboards and making sure it all keeps running.",
  },
  {
    name: "Giacomo Salici",
    role: "Project lead and Research Consultant",
    image: "/avatars/jack.webp",
    video: "/avatars/jack-boomerang.webm",
    nickname: "Jack",
    funBio: "AI research by day, pubs and design by night.",
    socials: [
      { kind: "linkedin", href: "https://linkedin.com/in/jacksalici" },
      { kind: "github", href: "https://github.com/jacksalici" },
      { kind: "website", href: "https://jacksalici.com" },
    ],
  },
];
