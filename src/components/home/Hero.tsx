import Link from "next/link";
import { FaArrowRight, FaUserPlus } from "react-icons/fa";
import { INSTITUTO_INFO } from "@/data/instituto";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[540px] sm:min-h-[600px] flex items-center text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: "url('/images/instituto-hero.jpg')",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#072861]/95 via-[#0B3B8C]/80 to-[#072861]/50"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full py-20 px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center bg-[var(--brand-accent)] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-5 shadow-sm">
            {INSTITUTO_INFO.lema}
          </span>

          <h1
            id="hero-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight drop-shadow-sm"
          >
            {INSTITUTO_INFO.nomeCompleto}
          </h1>

          <p className="mt-4 text-blue-50 text-base sm:text-lg leading-relaxed max-w-2xl">
            Formação técnico-profissional em saúde pautada pelo rigor
            académico, prática supervisionada e respeito pela dignidade humana.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/sobre"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-bold text-sm bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-white transition-colors shadow-md"
            >
              <span>Conheça o Instituto</span>
              <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <Link
              href="/inscricoes"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-bold text-sm bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white transition-colors"
            >
              <FaUserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Inscrições e Matrículas</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
