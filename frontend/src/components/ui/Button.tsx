import { ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn, isExternalHref } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  /** Show the animated arrow. Defaults to true for primary & secondary. */
  arrow?: boolean;
  loading?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & { href: string };
type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition-all duration-300 select-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_10px_32px_-10px_rgba(125,51,255,0.85)] hover:bg-brand-400 hover:shadow-[0_16px_42px_-10px_rgba(125,51,255,0.95)]",
  secondary:
    "border border-white/15 bg-white/[0.04] text-white hover:border-white/30 hover:bg-white/[0.09]",
  ghost: "text-white/75 hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-[3.4rem] px-8 text-base",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    arrow = variant !== "ghost",
    loading = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);

  const content = (
    <>
      {variant === "primary" && (
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 ease-out group-hover:left-[130%] group-hover:opacity-100" />
        </span>
      )}
      <span className="relative inline-flex items-center gap-2">
        {loading && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
        {children}
        {arrow && !loading && (
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        )}
      </span>
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    if (isExternalHref(href)) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps} disabled={buttonProps.disabled || loading}>
      {content}
    </button>
  );
}
