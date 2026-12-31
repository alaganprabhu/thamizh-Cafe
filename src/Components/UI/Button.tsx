import { ArrowUpRight } from "lucide-react";
import type { ReactNode,ButtonHTMLAttributes  } from "react";

// Reusable button. href kuduthaa <a>, illana <button>.
type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "dark" | "outline";
  arrow?: boolean; // ↗ icon kaattanuma
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variants = {
  primary: "bg-primary text-primary-foreground",
  dark: "bg-espresso text-cream",
  outline: "border border-cream/40 text-hero-foreground",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  arrow = false,
  className = "",
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-bold transition hover:-translate-y-0.5 ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {arrow && <ArrowUpRight size={14} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}