"use client";

import "./globals.css";
import { FaExclamationTriangle, FaRedo } from "react-icons/fa";
import PaginaAviso from "@/components/PaginaAviso";

// Substitui o layout raiz quando o próprio layout falha (sem NavBar/Footer).
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="pt">
      <body>
        <PaginaAviso
          icon={FaExclamationTriangle}
          rotulo="Algo correu mal"
          titulo="O site está temporariamente indisponível"
          descricao="Ocorreu um erro inesperado. Tente novamente dentro de instantes."
        >
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white transition-colors"
          >
            <FaRedo className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tentar novamente</span>
          </button>
        </PaginaAviso>
      </body>
    </html>
  );
}
