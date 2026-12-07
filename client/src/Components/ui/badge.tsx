import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary/15 text-secondary border border-secondary/20",
        destructive:
          "border-transparent bg-destructive/15 text-destructive border border-destructive/20",
        outline:
          "text-foreground border border-border bg-card/50",
        sunset:
          "border-sunset-500/30 bg-sunset-500/10 text-sunset-500 border",
        amber:
          "border-amber-500/30 bg-amber-500/10 text-amber-500 border",
        cyan:
          "border-cyan-500/30 bg-cyan-500/10 text-cyan-400 border",
        emerald:
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-500 border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

