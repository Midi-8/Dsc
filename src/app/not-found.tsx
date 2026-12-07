import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-cream text-ink flex items-center justify-center px-6">
      <div className="max-w-lg text-center space-y-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold font-medium tabular-nums">
          404 · DSC Têxteis
        </p>
        <h1 className="font-serif text-[44px] sm:text-[56px] leading-[1.05] text-ink">
          Página não encontrada.
        </h1>
        <p className="text-[15px] text-body font-light leading-relaxed">
          O endereço solicitado não existe ou foi movido. Regresse à página inicial para continuar a navegar.
        </p>
        <div className="pt-2">
          <Link
            href="/pt"
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-ink text-white text-[12px] uppercase tracking-[0.12em] hover:bg-gold transition-colors duration-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao início</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
