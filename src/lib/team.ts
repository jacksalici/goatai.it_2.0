/* Only the first member is real: the others are placeholders to replace (names, roles, photos). */

export type SocialKind = "linkedin" | "github" | "website" | "email";

export type Member = {
  name: string;
  role: string;
  /** Portrait shown at rest (3:4). */
  image?: string;
  /** Graffiti SVG sprayed over the portrait on hover (3:4, drawn on the portrait's framing, transparent elsewhere). */
  overlay?: string;
  /** Shown on hover, in place of the name. */
  nickname?: string;
  /** Shown on hover, under the role. Keep it to two or three short lines. */
  funBio?: string;
  socials?: { kind: SocialKind; href: string }[];
};

export const team: Member[] = [
  {
    name: "Giacomo Salici",
    role: "Tech Lead and AI consultant",
    image: "/avatars/jack.png",
    overlay: "/avatars/jack-spray.svg",
    nickname: "Jack",
    funBio:
      "Fluent in Python, PyTorch and margherita. Will fine-tune your model for a slice, and wears the beanie indoors, in August.",
    socials: [{ kind: "github", href: "https://github.com/jacksalici" }],
  },
  { name: "Name Surname", role: "Co-founder & CEO" },
  { name: "Name Surname", role: "Scientific advisor" },
  { name: "Name Surname", role: "Senior ML engineer" },
  { name: "Name Surname", role: "ML engineer" },
  { name: "Name Surname", role: "Software engineer" },
];
