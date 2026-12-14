import Link from "next/link";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { INSTITUTO_INFO } from "@/data/instituto";

export default function ContactoSection() {
  return (
    <section
      aria-label="Informações de contacto e localização"
      className="max-w-6xl mx-auto pt-4 pb-16 px-4 sm:px-6"
    >
      <div className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2.5 text-sm text-[var(--brand-text-muted)]">
          <p className="text-base font-extrabold text-[var(--brand-primary)]">
            Atendimento e Localização
          </p>
          <p className="flex items-center gap-2.5">
            <FaMapMarkerAlt
              className="w-4 h-4 shrink-0 text-[var(--brand-accent)]"
              aria-hidden="true"
            />
            <span>
              <strong className="text-[var(--brand-text)]">Endereço:</strong>{" "}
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

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/sobre"
            className="px-5 py-2.5 rounded-lg text-sm font-bold border border-[var(--brand-border)] text-[var(--brand-primary)] hover:bg-[var(--brand-surface-muted)] transition-colors"
          >
            Missão, Visão e Valores
          </Link>
          <Link
            href="/inscricoes"
            className="px-5 py-2.5 rounded-lg text-sm font-bold bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white transition-colors"
          >
            Estado das Inscrições
          </Link>
        </div>
      </div>
    </section>
  );
}
