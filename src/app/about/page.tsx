import type { Metadata } from "next";
import { Rocket, Eye, Gem, type LucideIcon } from "lucide-react";
import { team, coreValues, timeline } from "@/data/team";
import { aboutStats } from "@/data/stats";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us | Nexora",
  description: "Learn about Nexora's mission, values, and the team behind the platform.",
};

const missionIcons: Record<string, LucideIcon> = { Rocket, Eye, Gem };
const missionCards = [
  { icon: "Rocket", title: "Our Mission", body: "To make managed digital asset yield products accessible with clear, honest terms — no jargon standing in for disclosure." },
  { icon: "Eye", title: "Our Vision", body: "A platform where every claim about performance, security, or risk is something a client can actually verify." },
  { icon: "Gem", title: "Core Values", body: coreValues.join(" · ") },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-white/5">
        <div className="mx-auto max-w-[1280px] px-5 py-24 text-center md:px-16">
          <span className="text-label-sm font-semibold uppercase tracking-widest text-primary">
            Engineering Trust
          </span>
          <h1 className="mx-auto mt-4 max-w-2xl font-display text-display-sm font-bold text-on-surface">
            Building a transparent bridge to digital asset yield
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-body-lg text-on-surface-variant">
            Nexora offers managed yield products with documentation clients can actually check —
            product terms, risk disclosures, and support channels that respond.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {missionCards.map((c) => {
            const Icon = missionIcons[c.icon];
            return (
              <Card key={c.title} className="p-8">
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-5 font-display text-headline-lg font-semibold text-on-surface">
                  {c.title}
                </h3>
                <p className="mt-3 text-body-md text-on-surface-variant">{c.body}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/5 bg-surface-container-lowest">
        <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {aboutStats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-bold text-on-surface">{s.value}</p>
                <p className="mt-1 text-label-sm text-on-surface-variant">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
        <SectionHeading eyebrow="Timeline" title="Platform journey" />
        <div className="mx-auto mt-14 max-w-2xl space-y-10 border-l border-white/10 pl-8">
          {timeline.map((item) => (
            <div key={item.title} className="relative">
              <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-surface" />
              <span className="text-label-sm font-semibold uppercase tracking-widest text-primary">
                {item.period}
              </span>
              <h3 className="mt-1 font-display text-base font-semibold text-on-surface">
                {item.title}
              </h3>
              <p className="mt-1 text-body-md text-on-surface-variant">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/5 bg-surface-container-lowest">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
          <SectionHeading
            eyebrow="Leadership"
            title="The team"
            description="Add real names, titles, and bios here before this page goes live."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <Card key={member.title} className="p-6 text-center">
                <div className="mx-auto h-20 w-20 rounded-full bg-surface-container-high" />
                <h3 className="mt-4 font-display text-base font-semibold text-on-surface">
                  {member.name}
                </h3>
                <p className="text-label-md text-primary">{member.title}</p>
                <p className="mt-2 text-label-sm text-on-surface-variant">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
