import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium font-mono tracking-tight",
  {
    variants: {
      variant: {
        default: "border-border-glass-strong bg-white/[0.04] text-text-muted",
        banana: "border-banana/30 bg-banana/10 text-banana",
        violet: "border-violet/30 bg-violet/10 text-[#B7A6FF]",
        mint: "border-mint/30 bg-mint/10 text-mint",
        rose: "border-rose/30 bg-rose/10 text-rose",
        sky: "border-sky/30 bg-sky/10 text-sky",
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
