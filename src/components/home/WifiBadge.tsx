import { FaWifi } from "react-icons/fa";
import { INSTITUTO_INFO } from "@/data/instituto";

export default function WifiBadge() {
  return (
    <div className="max-w-6xl mx-auto pt-16 pb-5 px-2 sm:px-3">
      <aside
        aria-label="Benefício de conectividade"
        className="inline-flex items-center gap-2 bg-[var(--brand-primary)] text-white px-4 py-3 rounded-xl shadow-sm shrink-0 self-start md:self-auto"
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-accent)] text-white">
          <FaWifi className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <span className="block text-xs font-extrabold uppercase tracking-wide">
            {INSTITUTO_INFO.wifiBeneficio.titulo}
          </span>
          <span className="block text-xs text-blue-100 mt-0.5">
            {INSTITUTO_INFO.wifiBeneficio.subtitulo}
          </span>
        </div>
      </aside>
    </div>
  );
}
