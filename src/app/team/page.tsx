import type { Metadata } from "next";

import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { TeamCard } from "@/components/team-card";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/content";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "Team",
  description: "The researchers and engineers behind GoatAI.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            A small herd, <em>big brains.</em>
          </>
        }
        intro="Researchers, engineers and a few people who make sure the researchers and engineers talk to clients. When you work with GoatAI, you work directly with the people who build it."
      />

      <section className="shell grid gap-4 pb-17 sm:grid-cols-2 sm:gap-6 sm:pb-24 lg:grid-cols-3">
        {team.map((member, index) => (
          <Reveal key={`${member.role}-${index}`} index={index % 3}>
            <TeamCard member={member} />
          </Reveal>
        ))}
      </section>

      <section className="shell pb-17 sm:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-foreground p-8 text-background sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="font-bold heading-36pt text-[32px] leading-[1.15]">
              Join <em>the herd.</em>
            </p>
            <p className="mt-2 max-w-130">
              We're always happy to hear from people who love computer vision and want
              to see it out in the world. Send us a few lines and your CV.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary">
            <a href={`mailto:${contact.email}?subject=Joining%20the%20herd`}>
              Write to us
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
