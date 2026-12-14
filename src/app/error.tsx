"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FaArrowLeft, FaExclamationTriangle, FaRedo } from "react-icons/fa";
import PaginaAviso from "@/components/PaginaAviso";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PaginaAviso
      icon={FaExclamationTriangle}
      rotulo="Algo correu mal"
      titulo="Não foi possível carregar esta página"
      descricao="Ocorreu um erro inesperado. Tente novamente; se o problema persistir, volte mais tarde."
    >
      <button
        type="button"
        onClick={reset}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white transition-colors"
      >
        <FaRedo className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Tentar novamente</span>
      </button>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-[var(--brand-border)] text-[var(--brand-primary)] hover:bg-[var(--brand-surface-muted)] transition-colors"
      >
        <FaArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Voltar ao Início</span>
      </Link>
    </PaginaAviso>
  );
}
