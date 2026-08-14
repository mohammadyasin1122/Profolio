"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "./motion-primitives";

type Variant = "solid" | "outline";

const base =
  "group relative inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-200 min-h-[44px]";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-bg hover:bg-accent hover:text-accent-ink",
  outline:
    "border border-line bg-transparent text-ink hover:border-ink/40 hover:bg-bg-inset",
};

export function ActionLink({
  href,
  children,
  variant = "solid",
  className = "",
  icon,
  external,
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
      whileHover={reduce ? undefined : { y: -2 }}
      whileTap={reduce ? undefined : { y: 0, scale: 0.98 }}
      transition={{ duration: 0.25, ease: EASE }}
    >
      {children}
      {icon ?? <ArrowIcon />}
    </motion.a>
  );
}

export function ArrowIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-0.5"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-y-0.5"
    >
      <path d="M12 3v12M7 11l5 5 5-5M4 21h16" />
    </svg>
  );
}
