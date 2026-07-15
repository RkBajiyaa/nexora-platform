import { ShieldCheck, Code2, Zap, Headset, type LucideIcon } from "lucide-react";
import { advantages } from "@/data/security";
import { SectionHeading } from "@/components/shared/section-heading";

const icons: Record<string, LucideIcon> = { ShieldCheck, Code2, Zap, Headset };

const tones = [
  { ring: "border-primary/20", bg: "bg-primary/10", text: "text-primary" },
  { ring: "border-tertiary/20", bg: "bg-tertiary/10", text: "text-tertiary" },
  { ring: "border-secondary/20", bg: "bg-secondary/10", text: "text-secondary" },
  { ring: "border-primary-container/20", bg: "bg-primary-container/10", text: "text-primary-container" },
];

export function AdvantagesGrid() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-16 md:py-32">
      <SectionHeading
        eyebrow="Why Nexora"
        title="The Nexora Advantage"
        description="Built on a foundation of trust, technical excellence, and uncompromising standards for serious wealth generation."
      />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {advantages.map((item, i) => {
          const Icon = icons[item.icon];
          const tone = tones[i % tones.length];
          return (
            <div
              key={item.title}
              className="glass-panel rounded-xl p-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,218,243,0.08)] md:p-10"
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full border ${tone.ring} ${tone.bg}`}
              >
                <Icon className={`h-6 w-6 ${tone.text}`} />
              </span>
              <h3 className="mt-6 font-display text-headline-lg font-semibold text-on-surface">
                {item.title}
              </h3>
              <p className="mt-3 text-body-md text-on-surface-variant">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
