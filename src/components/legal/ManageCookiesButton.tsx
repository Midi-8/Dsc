"use client";

import { useConsent } from "@/components/legal/ConsentProvider";

export function ManageCookiesButton({
  label,
  className = "link-sweep text-[14px] text-body hover:text-gold transition-colors duration-300 cursor-pointer text-left",
}: {
  label: string;
  className?: string;
}) {
  const { openPreferences } = useConsent();

  return (
    <button type="button" onClick={openPreferences} className={className}>
      {label}
    </button>
  );
}
