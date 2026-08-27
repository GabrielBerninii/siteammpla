import type { AnchorHTMLAttributes, ReactNode } from "react";
import { SmoothAnchor } from "@/components/ui/SmoothAnchor";

type ButtonProps = {
  children: ReactNode;
  className?: string;
  href: string;
  variant?: "accent" | "light";
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href">;

export function Button({ children, className = "", href, variant = "accent", ...props }: ButtonProps) {
  return (
    <SmoothAnchor className={`button button-${variant} ${className}`} href={href} {...props}>
      {children}
    </SmoothAnchor>
  );
}
