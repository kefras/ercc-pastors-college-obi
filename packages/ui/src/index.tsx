import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const base = "inline-flex min-h-11 items-center justify-center rounded-sm px-5 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50";
  const styles = variant === "primary"
    ? "bg-navy text-white hover:bg-royal"
    : "border border-navy text-navy hover:bg-slate-50";
  return <button className={`${base} ${styles} ${className}`} {...props}>{children}</button>;
}