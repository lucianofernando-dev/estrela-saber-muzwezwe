import { DIFERENCIAIS } from "@/data/instituto";

export default function DiferenciaisSection() {
  return (
    <section
      aria-labelledby="pilares-heading"
      className="max-w-6xl mx-auto py-10 px-4 sm:px-6"
    >
      <div className="mb-8">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[var(--brand-accent)]">
          Compromisso Institucional
        </span>
        <h2
          id="pilares-heading"
          className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[var(--brand-primary)]"
        >
          Porquê Escolher o Instituto
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {DIFERENCIAIS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.id}
              className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-xl p-6 shadow-sm"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[var(--brand-accent)] mb-4">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[var(--brand-primary)]">
                {item.titulo}
              </h3>
              <p className="mt-2 text-sm text-[var(--brand-text-muted)] leading-relaxed">
                {item.descricao}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
