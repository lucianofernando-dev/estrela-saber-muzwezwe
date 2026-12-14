import { CURSOS } from "@/data/instituto";

export default function CursosSection() {
  return (
    <section
      aria-labelledby="cursos-heading"
      className="max-w-6xl mx-auto pt-16 pb-10 px-4 sm:px-6"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 pb-8 border-b border-[var(--brand-border)]">
        <div>
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[var(--brand-accent)]">
            Oferta Formativa
          </span>
          <h2
            id="cursos-heading"
            className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[var(--brand-primary)]"
          >
            Nossos Cursos
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--brand-text-muted)] max-w-2xl">
            Cursos técnicos desenhados para capacitar profissionais competentes
            e éticos para as unidades e serviços de saúde.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CURSOS.map((curso) => {
          const Icon = curso.icon;
          return (
            <article
              key={curso.id}
              className="group bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-xl p-6 shadow-sm hover:shadow-md hover:border-[var(--brand-primary)]/40 transition-all"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[var(--brand-primary)] group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-text-muted)] bg-[var(--brand-surface-muted)] px-2.5 py-1 rounded-md">
                  {curso.area}
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[var(--brand-primary)]">
                {curso.nome}
              </h3>

              <p className="mt-2 text-sm text-[var(--brand-text-muted)] leading-relaxed">
                {curso.descricao}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
