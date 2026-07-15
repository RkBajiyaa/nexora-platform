import {
  Users,
  TrendingUp,
  Wallet,
  Banknote,
  Award,
  type LucideIcon,
} from "lucide-react";
import { homeStats } from "@/data/stats";

const icons: Record<string, LucideIcon> = {
  Users,
  TrendingUp,
  Wallet,
  Banknote,
  Award,
};

const spanClasses = [
  "col-span-2 md:col-span-1",
  "",
  "col-span-2 md:col-span-1 bg-surface-container-high/40",
  "",
  "col-span-2 md:col-span-1 bg-gradient-to-br from-surface-container-high/50 to-surface/20 border-primary/20",
];

const iconTone = [
  "text-primary",
  "text-primary",
  "text-primary-container",
  "text-secondary",
  "text-tertiary",
];

export function StatsBar() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-16 md:py-24">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
        {homeStats.map((stat, i) => {
          const Icon = icons[stat.icon];
          return (
            <div
              key={stat.label}
              className={`glass-panel flex flex-col justify-between rounded-xl p-6 ${spanClasses[i] ?? ""}`}
            >
              <Icon className={`mb-4 h-8 w-8 ${iconTone[i] ?? "text-primary"}`} />
              <div>
                <h3 className="font-display text-2xl font-bold text-on-surface md:text-display-sm">
                  {stat.value}
                </h3>
                <p className="mt-1 text-label-sm uppercase tracking-wide text-on-surface-variant">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-center text-label-sm text-on-surface-variant">
        Figures shown are illustrative demo data for this project prototype.
      </p>
    </section>
  );
}
