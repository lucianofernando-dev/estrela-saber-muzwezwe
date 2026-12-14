import Link from "next/link";
import { Suspense } from "react";
import { FaClinicMedical, FaMapMarkerAlt, FaPhoneAlt, FaWifi } from "react-icons/fa";
import { CURSOS, INSTITUTO_INFO } from "@/data/instituto";
import CurrentYear from "./current-year";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[var(--brand-primary-dark)] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 grid gap-8 md:grid-cols-3">
        {/* Coluna 1: Identidade */}
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--brand-primary)]">
              <FaClinicMedical className="w-5 h-5" aria-hidden="true" />
           <Image
                         src="/logo-branco.png"
                         alt="Logo do Instituto"
                         width={36}
                         height={36}
                         className="w-full h-full object-contain"
                       />
            </span>
            <span className="font-extrabold text-base tracking-wide uppercase">
              {INSTITUTO_INFO.nomeCurto}
            </span>
          </div>
          <p className="mt-3 text-sm text-blue-100 leading-relaxed">
            {INSTITUTO_INFO.nomeCompleto}
          </p>
          <p className="mt-2 text-xs font-semibold text-blue-200">
            “{INSTITUTO_INFO.lema}”
          </p>
        </div>

        {/* Coluna 2: Cursos e Links */}
        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-200">
            Nossos Cursos
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-blue-100">
            {CURSOS.map((curso) => (
              <li key={curso.id}>{curso.nome}</li>
            ))}
          </ul>
          <div className="mt-4 flex gap-4 text-xs font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-white text-blue-200">
              Início
            </Link>
            <Link href="/sobre" className="hover:text-white text-blue-200">
              Sobre
            </Link>
            <Link href="/inscricoes" className="hover:text-white text-blue-200">
              Inscrições
            </Link>
          </div>
        </div>

        {/* Coluna 3: Contactos e Wi-Fi */}
        <div className="space-y-3 text-sm text-blue-100">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-200">
            Contactos e Localização
          </h2>
          <p className="flex items-start gap-2.5">
            <FaMapMarkerAlt
              className="w-4 h-4 mt-0.5 shrink-0 text-[var(--brand-accent)]"
              aria-hidden="true"
            />
            <span>{INSTITUTO_INFO.endereco}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <FaPhoneAlt
              className="w-4 h-4 shrink-0 text-blue-300"
              aria-hidden="true"
            />
            <a href={INSTITUTO_INFO.telefoneHref} className="hover:underline">
              {INSTITUTO_INFO.telefone}
            </a>
          </p>
          <p className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold text-white">
            <FaWifi className="w-3.5 h-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
            <span>{INSTITUTO_INFO.wifiBeneficio.titulo}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-blue-200">
        ©{" "}
        <Suspense fallback={<span>2026</span>}>
          <CurrentYear fallbackYear={2026} />
        </Suspense>{" "}
        {INSTITUTO_INFO.nomeCompleto}. Todos os direitos reservados.
      </div>
    </footer>
  );
}