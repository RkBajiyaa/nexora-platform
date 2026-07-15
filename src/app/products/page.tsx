import type { Metadata } from "next";
import Link from "next/link";
import { LineChart, Scale, Landmark, ShieldCheck, Lock, FileCheck2, SlidersHorizontal, ArrowRight, type LucideIcon } from "lucide-react";
import { products, investmentPhilosophy, riskControls, howToInvestSteps, type Product } from "@/data/products";
import { productsStats } from "@/data/stats";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Products | Nexora",
  description: "Explore Nexora's managed digital asset yield products across low, medium, and high risk tiers.",
};

const philosophyIcons: Record<string, LucideIcon> = { LineChart, Scale, Landmark };
const riskIcons: Record<string, LucideIcon> = { ShieldCheck, Lock, FileCheck2, SlidersHorizontal };

function ComparisonTable({ items }: { items: Product[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-white/10">
      <table className="w-full min-w-[640px] text-left">
        <thead>
          <tr className="border-b border-white/10 bg-surface-container">
            {["Product", "Risk Level", "Min Investment", "Target APY", "Duration", ""].map((h) => (
              <th
                key={h}
                className="px-5 py-4 text-label-sm font-semibold uppercase tracking-wide text-on-surface-variant"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.slug} id={p.slug} className="border-b border-white/5 last:border-0">
              <td className="px-5 py-4 text-body-md font-medium text-on-surface">{p.name}</td>
              <td className="px-5 py-4 text-body-md text-on-surface-variant">{p.risk}</td>
              <td className="px-5 py-4 text-body-md text-on-surface-variant">{p.minInvestment}</td>
              <td className="px-5 py-4 font-display text-body-md font-semibold text-primary">
                {p.targetApy}
              </td>
              <td className="px-5 py-4 text-body-md text-on-surface-variant">{p.duration}</td>
              <td className="px-5 py-4">
                <Button size="sm" variant="outline">
                  Invest
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-white/5">
        <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-16">
          <SectionHeading
            align="left"
            eyebrow="Investment Opportunities"
            title="Managed yield products, by risk tier"
            description="Three products spanning stablecoin, staking, and actively managed strategies. Each is clearly labelled with its risk level, target rate, and terms."
            className="mx-0"
          />
          <div className="mt-10 flex flex-wrap gap-8">
            {productsStats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-bold text-on-surface">{s.value}</p>
                <p className="text-label-sm text-on-surface-variant">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-surface-container-lowest">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
          <SectionHeading
            eyebrow="Approach"
            title="Our investment philosophy"
            description="Documented, risk-tiered, and reviewable — not discretionary calls made behind closed doors."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {investmentPhilosophy.map((item) => {
              const Icon = philosophyIcons[item.icon];
              return (
                <Card key={item.title} className="p-6">
                  <Icon className="h-6 w-6 text-primary" />
                  <h3 className="mt-5 font-display text-base font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
        <SectionHeading align="left" eyebrow="Comparison" title="Fund comparison" className="mx-0" />
        <div className="mt-10">
          <ComparisonTable items={products} />
        </div>
      </section>

      <section className="border-y border-white/5 bg-surface-container-lowest">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
          <SectionHeading
            eyebrow="Risk Management"
            title="How we manage risk"
            description="Capital security is treated as a first-class requirement, not an afterthought."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {riskControls.map((item) => {
              const Icon = riskIcons[item.icon];
              return (
                <div key={item.title} className="glass-panel rounded-xl p-6">
                  <Icon className="h-6 w-6 text-primary" />
                  <h3 className="mt-4 font-display text-base font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-body-md text-on-surface-variant">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
        <SectionHeading eyebrow="Get Started" title="How to invest" />
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-3">
          {howToInvestSteps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-display text-lg font-bold text-primary">
                {step.step}
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-on-surface">
                {step.title}
              </h3>
              <p className="mt-2 text-body-md text-on-surface-variant">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button size="lg" asChild>
            <Link href="/contact">
              Start Investing <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
