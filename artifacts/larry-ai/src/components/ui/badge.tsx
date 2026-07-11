import React from "react";
import { cn } from "@/lib/utils";

export const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'secondary' | 'outline' | 'larry' | 'sensei' | 'hassan' | 'drneo' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          {
            "border-transparent bg-primary text-primary-foreground": variant === "default",
            "border-transparent bg-secondary text-secondary-foreground": variant === "secondary",
            "border border-input text-foreground": variant === "outline",
            "border-transparent bg-larry/10 text-larry": variant === "larry",
            "border-transparent bg-sensei/10 text-sensei": variant === "sensei",
            "border-transparent bg-hassan/10 text-hassan": variant === "hassan",
            "border-transparent bg-drneo/10 text-drneo": variant === "drneo",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
