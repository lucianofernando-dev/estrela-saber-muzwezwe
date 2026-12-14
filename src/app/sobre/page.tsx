import type { Metadata } from "next";
import { FaBullseye, FaCheckCircle, FaEye, FaStar } from "react-icons/fa";
import { IDENTIDADE_INSTITUCIONAL, INSTITUTO_INFO } from "@/data/instituto";

export const metadata: Metadata = {
  title: `Sobre Nós | ${INSTITUTO_INFO.nomeCurto}`,
  description: `Missão, Visão e Valores do ${INSTITUTO_INFO.nomeCompleto}.`,
};

export default function SobrePage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 space-y-8">
      <section className="bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary-dark)] text-white rounded-2xl p-8 sm:p-10 shadow-md">
        <span className="inline-block bg-[var(--brand-accent)] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
          Identidade Institucional
        </span>
        <h1 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight">
          {INSTITUTO_INFO.nomeCompleto}
        </h1>
        <p className="mt-2 text-blue-100 text-sm sm:text-base font-medium">
          {INSTITUTO_INFO.lema}
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-2xl p-7 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-[var(--brand-accent)]">
              <FaBullseye className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-[var(--brand-primary)]">
              Missão
            </h2>
          </div>
          <p className="text-[var(--brand-text)] leading-relaxed">
            {IDENTIDADE_INSTITUCIONAL.missao}
          </p>
        </article>

        <article className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-2xl p-7 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--brand-primary)]">
              <FaEye className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-[var(--brand-primary)]">
              Visão
            </h2>
          </div>
          <p className="text-[var(--brand-text)] leading-relaxed">
            {IDENTIDADE_INSTITUCIONAL.visao}
          </p>
        </article>
      </section>

      <section className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-2xl p-7 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-[var(--brand-accent)]">
            <FaStar className="w-5 h-5" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-extrabold uppercase tracking-wide text-[var(--brand-primary)]">
            Valores
          </h2>
        </div>

        <ul className="grid gap-3.5 sm:grid-cols-2">
          {IDENTIDADE_INSTITUCIONAL.valores.map((valor) => (
            <li
              key={valor}
              className="flex items-start gap-3 bg-[var(--brand-surface-muted)] border border-[var(--brand-border)] rounded-xl p-4 text-sm text-[var(--brand-text)] leading-relaxed"
            >
              <FaCheckCircle
                className="mt-0.5 w-4 h-4 shrink-0 text-[var(--brand-accent)]"
                aria-hidden="true"
              />
              <span>{valor}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}