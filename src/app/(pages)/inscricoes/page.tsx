import type { Metadata } from "next";
import Link from "next/link";
import {
  FaArrowLeft,
  FaCalendarTimes,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { INSTITUTO_INFO } from "@/data/instituto";

export const metadata: Metadata = {
  title: `Inscrições | ${INSTITUTO_INFO.nomeCurto}`,
  description: `Estado das inscrições e matrículas no ${INSTITUTO_INFO.nomeCompleto}.`,
};

export default function InscricoesPage() {
  return (
    <section className="max-w-3xl mx-auto py-16 px-4 sm:px-6">
      <div className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-2xl p-8 sm:p-10 shadow-sm text-center">
        <span className="inline-flex items-center gap-2 bg-[var(--brand-accent)] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
          <FaCalendarTimes className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Aviso Institucional</span>
        </span>

        <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold text-[var(--brand-primary)]">
          Inscrições e Matrículas
        </h1>

        <div className="mt-6 bg-[var(--brand-surface-muted)] border-l-4 border-[var(--brand-accent)] rounded-r-xl p-5 text-left">
          <p className="font-bold text-[var(--brand-primary)] text-base">
            As inscrições não estão disponíveis neste momento.
          </p>
          <p className="mt-1.5 text-sm text-[var(--brand-text-muted)] leading-relaxed">
            O período de inscrições e matrículas encontra-se temporariamente
            encerrado. Acompanhe os canais oficiais do{" "}
            {INSTITUTO_INFO.nomeCompleto} para novas datas de abertura.
          </p>
        </div>

        <div className="mt-6 text-sm text-[var(--brand-text-muted)] space-y-2 inline-block text-left">
          <p className="flex items-center gap-2.5">
            <FaMapMarkerAlt
              className="w-4 h-4 shrink-0 text-[var(--brand-accent)]"
              aria-hidden="true"
            />
            <span>
              <strong className="text-[var(--brand-text)]">Localização:</strong>{" "}
              {INSTITUTO_INFO.endereco}
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <FaPhoneAlt
              className="w-4 h-4 shrink-0 text-[var(--brand-primary)]"
              aria-hidden="true"
            />
            <span>
              <strong className="text-[var(--brand-text)]">Contacto:</strong>{" "}
              <a href={INSTITUTO_INFO.telefoneHref} className="hover:underline">
                {INSTITUTO_INFO.telefone}
              </a>
            </span>
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white transition-colors"
          >
            <FaArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Voltar ao Início</span>
          </Link>
          <Link
            href="/sobre"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-[var(--brand-border)] text-[var(--brand-primary)] hover:bg-[var(--brand-surface-muted)] transition-colors"
          >
            <FaInfoCircle className="w-4 h-4" aria-hidden="true" />
            <span>Conhecer o Instituto</span>
          </Link>
        </div>
      </div>
    </section>
  );
}