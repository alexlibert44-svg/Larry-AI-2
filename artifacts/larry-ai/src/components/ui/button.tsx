import { cn } from "@/lib/utils";
import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'larry' | 'sensei' | 'hassan' | 'drneo';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
          {
            "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm": variant === "default",
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground": variant === "outline",
            "hover:bg-accent hover:text-accent-foreground": variant === "ghost",
            "bg-larry text-white hover:bg-larry/90 shadow-sm": variant === "larry",
            "bg-sensei text-white hover:bg-sensei/90 shadow-sm": variant === "sensei",
            "bg-hassan text-white hover:bg-hassan/90 shadow-sm": variant === "hassan",
            "bg-drneo text-white hover:bg-drneo/90 shadow-sm": variant === "drneo",
            
            "h-9 px-4 py-2": size === "md",
            "h-8 px-3 text-xs": size === "sm",
            "h-11 px-8 text-base rounded-2xl": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
