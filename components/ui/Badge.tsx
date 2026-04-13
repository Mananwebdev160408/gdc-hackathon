import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-muted text-muted-foreground",
        success:
          "bg-accent-primary/10 text-accent-primary border border-accent-primary/20",
        info:
          "bg-accent-secondary/10 text-accent-secondary border border-accent-secondary/20",
        warning:
          "bg-accent-tertiary/10 text-accent-tertiary border border-accent-tertiary/20",
        danger:
          "bg-accent-danger/10 text-accent-danger border border-accent-danger/20",
        outline: "text-foreground border border-border",
        premium:
          "bg-accent-secondary/10 text-accent-secondary border border-accent-secondary/30 font-bold uppercase tracking-widest text-[10px]",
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
