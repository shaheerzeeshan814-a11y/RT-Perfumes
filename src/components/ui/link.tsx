"use strict";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "default" | "rose" | "ghost";
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default:
        "text-ivory hover:text-rose-gold transition-colors underline-offset-4 decoration-underline decoration-rose-gold/30 hover:decoration-rose-gold",
      rose:
        "text-rose-gold hover:text-champagne transition-colors underline-offset-4 decoration-underline decoration-rose-gold hover:decoration-champagne",
      ghost:
        "text-champagne/60 hover:text-ivory transition-colors",
    };

    return (
      <a
        ref={ref}
        className={cn(
          "font-body text-sm tracking-tight",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Link.displayName = "Link";

export { Link };
