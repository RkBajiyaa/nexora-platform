import type { Metadata } from "next";
import { Share2, UserPlus, Wallet, Banknote, Repeat, CalendarCheck, Check, Lock, type LucideIcon } from "lucide-react";
import { referralSteps, referralTiers, referralNotes } from "@/data/referral";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Referral Program | Nexora",
  description: "Earn commission by referring people to Nexora. Single-level referral program with tiered rates.",
};

const stepIcons: Record<string, LucideIcon> = { Share2, UserPlus, Wallet, Banknote };
const noteIcons: Record<string, LucideIcon> = { Repeat, CalendarCheck };

export default function ReferralPage() {
  return (
    <>
      <section className="border-b border-white/5">
        <div className="ambient-glow absolute inset-x-0 h-[480px]" aria-hidden />
        <div className="relative mx-auto max-w-[1280px] px-5 py-24 text-center md:px-16">
          <span className="text-label-sm font-semibold uppercase tracking-widest text-primary">
            Referral Program
          </span>
          <h1 className="mx-auto mt-4 max-w-2xl font-display text-display-sm font-bold text-on-surface">
            Refer people you know, earn commission on their activity
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-body-lg text-on-surface-variant">
            Generate a referral link from your dashboard. When someone you refer registers and
            makes a qualifying deposit, you start earning a percentage of the fees their activity
            generates — paid to you directly, on a monthly schedule.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg">Generate Referral Link</Button>
            <Button size="lg" variant="ghost">
              View Commission Dashboard
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
        <SectionHeading eyebrow="Process" title="How it works" description="Four straightforward steps." />
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {referralSteps.map((step) => {
            const Icon = stepIcons[step.icon];
            return (
              <div key={step.title} className="text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-on-surface">
                  {step.title}
                </h3>
                <p className="mt-2 text-body-md text-on-surface-variant">{step.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/5 bg-surface-container-lowest">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
          <SectionHeading
            eyebrow="Commission Structure"
            title="Tiered commission rates"
            description="Rates apply only to deposits from people you directly refer — not a multi-level network."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {referralTiers.map((tier, i) => (
              <Card
                key={tier.name}
                className={i === referralTiers.length - 1 ? "border-secondary-container/40 p-8" : "p-8"}
              >
                <span className="text-label-sm font-semibold uppercase tracking-widest text-on-surface-variant">
                  {tier.name}
                </span>
                <p className="mt-2 font-display text-4xl font-bold text-primary">{tier.commission}</p>
                <p className="mt-4 flex items-start gap-2 text-label-md text-on-surface-variant">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0" />
                  {tier.unlock}
                </p>
                <ul className="mt-6 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-body-md text-on-surface">
                      <Check className="h-4 w-4 text-primary" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {referralNotes.map((note) => {
            const Icon = noteIcons[note.icon];
            return (
              <div key={note.title} className="glass-panel flex items-start gap-4 rounded-xl p-8">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-on-surface">{note.title}</h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">{note.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-label-sm text-on-surface-variant">
          Referral commission is paid from platform fees, not from other users&apos; deposited
          principal. Full program terms are available in your dashboard.
        </p>
      </section>
    </>
  );
}
