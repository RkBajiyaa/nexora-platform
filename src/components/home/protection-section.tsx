import { LockKeyhole, KeyRound, Activity, ShieldCheck, Lock, Gavel, type LucideIcon } from "lucide-react";
import { protectionFeatures } from "@/data/security";
import { SectionHeading } from "@/components/shared/section-heading";

const icons: Record<string, LucideIcon> = { LockKeyhole, KeyRound, Activity };

const trustBadges = [
  { icon: ShieldCheck, label: "Security Audited" },
  { icon: Lock, label: "ISO 27001 Aligned" },
  { icon: Gavel, label: "Compliance-First Framework" },
];

export function ProtectionSection() {
  return (
    <section className="relative w-full overflow-hidden bg-surface-dim px-5 py-24 md:px-16 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface-dim via-transparent to-surface-dim" />

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-center">
        <SectionHeading
          eyebrow="Account Protection"
          title="Institutional-Grade Protection"
          description="We deploy enterprise-level architecture to ensure absolute integrity and safety of capital."
        />

        <div className="mt-14 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {protectionFeatures.map((item) => {
            const Icon = icons[item.icon];
            return (
              <div
                key={item.title}
                className="glass-panel flex flex-col items-center rounded-xl border border-white/5 p-8 text-center"
              >
                <Icon className="mb-6 h-11 w-11 text-primary/80" />
                <h4 className="font-display text-headline-lg font-semibold text-on-surface">
                  {item.title}
                </h4>
                <p className="mt-2 text-body-md text-on-surface-variant">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 opacity-60 grayscale transition-all duration-500 hover:grayscale-0 md:gap-16">
          {trustBadges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-on-surface-variant">
              <badge.icon className="h-7 w-7" />
              <span className="font-display text-lg font-bold">{badge.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-center text-label-sm text-on-surface-variant">
          Security practices described here reflect our current implementation for this prototype.
          Real deployments should back every claim with a verifiable audit report.
        </p>
      </div>
    </section>
  );
}
