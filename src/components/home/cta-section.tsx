import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
      <div className="ambient-glow relative overflow-hidden rounded-xl border border-white/10 bg-surface-container px-8 py-16 text-center md:px-16">
        <h2 className="font-display text-display-sm font-bold text-on-surface">
          Ready to see the full picture?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-body-lg text-on-surface-variant">
          Browse our products, read the risk disclosures, and reach out with questions before you
          commit any capital.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/products">
              View Products <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="ghost" asChild>
            <Link href="/contact">Talk to Support</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
