import { ImageIcon } from "lucide-react";

/**
 * Espaço reservado para fotografia.
 * Preenche o contentor pai (que deve ser `relative`) e indica qual a foto prevista.
 */
export function ImagePlaceholder({
  label,
  hint,
  tone = "light",
  className = "",
}: {
  label: string;
  hint?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div
      role="img"
      aria-label={label}
      className={`absolute inset-0 flex items-center justify-center ${
        dark ? "bg-[#122940] text-white/50" : "bg-stone text-ink/40"
      } ${className}`}
      style={{
        backgroundImage: `repeating-linear-gradient(135deg, ${
          dark ? "rgba(255,255,255,0.035)" : "rgba(17,24,34,0.04)"
        } 0 1px, transparent 1px 18px)`,
      }}
    >
      <div
        className={`flex flex-col items-center gap-2.5 px-6 py-5 text-center border border-dashed ${
          dark ? "border-white/20" : "border-ink/20"
        }`}
      >
        <ImageIcon className="w-6 h-6" strokeWidth={1.2} aria-hidden="true" />
        <span className="text-[11px] uppercase tracking-[0.18em] font-medium">
          {label}
        </span>
        {hint && <span className="text-[11px] font-light">{hint}</span>}
      </div>
    </div>
  );
}
