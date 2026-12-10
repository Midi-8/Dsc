import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Unified DSC pill CTA button with living multi-tone orange hover.
 */
export function EditorialLink({
  href,
  label,
  variant = "primary",
  className = "",
}: {
  href: string;
  label: string;
  variant?: "primary" | "muted";
  className?: string;
}) {
  const isMuted = variant === "muted";

  return (
    <Link
      href={href}
      className={`btn-dsc-orange group inline-flex items-center gap-2 sm:gap-2.5 px-4.5 py-2.5 sm:px-6 sm:py-3 rounded-full text-[12px] sm:text-[13px] font-medium tracking-[0.015em] ${
        isMuted
          ? "bg-white text-ink border border-ink/15"
          : "bg-ink text-white"
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowRight
        className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-[translate] duration-300 ease-out group-hover:translate-x-1"
        strokeWidth={1.7}
      />
    </Link>
  );
}
