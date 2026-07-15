import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shared/product-card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";

export function ProductsPreview() {
  return (
    <section className="border-t border-white/5 bg-surface-container-lowest">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Yield Instruments"
            title="Products across three risk tiers"
            description="Each product states its target rate, minimum investment, and lock-up terms up front."
            className="mx-0"
          />
          <Button variant="ghost" asChild>
            <Link href="/products">
              Explore All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
