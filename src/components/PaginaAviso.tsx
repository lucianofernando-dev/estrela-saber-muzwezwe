import type { ReactNode } from "react";
import type { IconType } from "react-icons";

interface PaginaAvisoProps {
  icon: IconType;
  rotulo: string;
  titulo: string;
  descricao: string;
  children?: ReactNode;
}

/** Cartão central usado por not-found, error e global-error (mesmo estilo da página de inscrições). */
export default function PaginaAviso({
  icon: Icon,
  rotulo,
  titulo,
  descricao,
  children,
}: PaginaAvisoProps) {
  return (
    <section className="max-w-3xl mx-auto py-16 px-4 sm:px-6">
      <div className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-2xl p-8 sm:p-10 shadow-sm text-center">
        <span className="inline-flex items-center gap-2 bg-[var(--brand-accent)] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{rotulo}</span>
        </span>

        <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold text-[var(--brand-primary)]">
          {titulo}
        </h1>

        <p className="mt-2 text-sm text-[var(--brand-text-muted)] leading-relaxed">
          {descricao}
        </p>

        {children && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
        )}
      </div>
    </section>
  );
}
