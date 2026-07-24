import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-banana/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-b from-banana to-banana-dim text-[#0A0A0E] shadow-[0_0_0_1px_rgba(245,185,66,0.4),0_8px_24px_-8px_rgba(245,185,66,0.55)] hover:shadow-[0_0_0_1px_rgba(245,185,66,0.55),0_10px_30px_-6px_rgba(245,185,66,0.7)] hover:-translate-y-0.5 active:translate-y-0",
        violet:
          "bg-gradient-to-b from-violet to-violet-dim text-white shadow-[0_0_0_1px_rgba(124,92,255,0.4),0_8px_24px_-8px_rgba(124,92,255,0.6)] hover:shadow-[0_0_0_1px_rgba(124,92,255,0.55),0_10px_30px_-6px_rgba(124,92,255,0.75)] hover:-translate-y-0.5",
        outline:
          "border border-border-glass-strong bg-white/[0.02] text-text-primary hover:bg-white/[0.06] hover:border-white/20",
        ghost: "text-text-muted hover:text-text-primary hover:bg-white/[0.06]",
        subtle: "bg-surface-2 text-text-primary hover:bg-surface-3 border border-border-glass",
        destructive: "bg-rose/15 text-rose border border-rose/30 hover:bg-rose/25",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-md",
        default: "h-10 px-4",
        lg: "h-12 px-6 text-base rounded-xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
