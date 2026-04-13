import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary-600 text-primary-50 hover:bg-primary-500",
        success:
          "border-transparent bg-accent-primary/20 text-accent-primary border border-accent-primary/50",
        info:
          "border-transparent bg-accent-secondary/20 text-accent-secondary border border-accent-secondary/50",
        warning:
          "border-transparent bg-accent-tertiary/20 text-accent-tertiary border border-accent-tertiary/50",
        danger:
          "border-transparent bg-accent-danger/20 text-accent-danger border border-accent-danger/50",
        outline: "text-primary-50 border border-primary-500",
        premium:
          "border-transparent bg-accent-purple/20 text-accent-purple border border-accent-purple/50",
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
