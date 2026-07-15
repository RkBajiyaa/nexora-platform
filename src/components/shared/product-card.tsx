import Link from "next/link";
import { Shield, Coins, TrendingUp, ArrowRight, type LucideIcon } from "lucide-react";
import { Product } from "@/data/products";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const icons: Record<string, LucideIcon> = { Shield, Coins, TrendingUp };
const riskVariant = { Low: "risk_low", Medium: "risk_medium", High: "risk_high" } as const;

export function ProductCard({ product }: { product: Product }) {
  const Icon = icons[product.icon];
  return (
    <Card
      className={`relative flex flex-col overflow-hidden p-6 ${
        product.popular ? "border-tertiary/30 shadow-[0_0_30px_rgba(209,188,255,0.08)]" : ""
      }`}
    >
      {product.popular && (
        <span className="absolute right-0 top-0 z-10 rounded-bl-lg bg-tertiary px-4 py-1 text-label-sm font-bold text-on-tertiary shadow-md">
          POPULAR
        </span>
      )}
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <Badge variant={riskVariant[product.risk]}>{product.risk} Risk</Badge>
      </div>

      <h3 className="mt-5 font-display text-headline-lg font-semibold text-on-surface">
        {product.name}
      </h3>
      <p className="mt-1 text-label-md text-on-surface-variant">{product.tagline}</p>
      <p className="mt-4 text-body-md text-on-surface-variant">{product.description}</p>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
        <div>
          <dt className="text-label-sm uppercase tracking-wide text-on-surface-variant">
            Min Investment
          </dt>
          <dd className="mt-1 text-body-md font-medium text-on-surface">{product.minInvestment}</dd>
        </div>
        <div>
          <dt className="text-label-sm uppercase tracking-wide text-on-surface-variant">
            Target APY
          </dt>
          <dd className="mt-1 font-display text-body-md font-semibold text-primary">
            {product.targetApy}
          </dd>
        </div>
        <div>
          <dt className="text-label-sm uppercase tracking-wide text-on-surface-variant">Duration</dt>
          <dd className="mt-1 text-body-md font-medium text-on-surface">{product.duration}</dd>
        </div>
        <div>
          <dt className="text-label-sm uppercase tracking-wide text-on-surface-variant">Rewards</dt>
          <dd className="mt-1 text-body-md font-medium text-on-surface">{product.rewards}</dd>
        </div>
      </dl>

      <Button className="mt-6 w-full" variant="outline" asChild>
        <Link href={`/products#${product.slug}`}>
          View Details <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </Card>
  );
}
