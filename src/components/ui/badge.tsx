import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-label-sm font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "border-primary/30 bg-primary/10 text-primary",
        secondary: "border-secondary-container/40 bg-secondary-container/15 text-secondary",
        outline: "border-outline-variant bg-transparent text-on-surface-variant",
        risk_low: "border-primary/30 bg-primary/10 text-primary",
        risk_medium: "border-secondary-container/40 bg-secondary-container/15 text-secondary",
        risk_high: "border-error/30 bg-error/10 text-error",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
