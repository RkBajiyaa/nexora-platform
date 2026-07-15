import { howItWorksSteps } from "@/data/security";
import { SectionHeading } from "@/components/shared/section-heading";

export function HowItWorks() {
  return (
    <section className="border-y border-white/5 bg-surface-container-lowest">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-16">
        <SectionHeading
          eyebrow="Getting Started"
          title="From onboarding to your first payout"
          description="Four steps, each with a clear purpose."
        />
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step, i) => (
            <div key={step.step} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-display text-lg font-bold text-primary">
                {step.step}
              </div>
              <h3 className="mt-5 font-display text-base font-semibold text-on-surface">
                {step.title}
              </h3>
              <p className="mt-2 text-body-md text-on-surface-variant">{step.description}</p>
              {i < howItWorksSteps.length - 1 && (
                <div className="absolute right-[-16px] top-6 hidden h-px w-8 bg-outline-variant lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
