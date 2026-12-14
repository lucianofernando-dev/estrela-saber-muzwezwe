import Link from "next/link";
import LabCarousel from "@/components/LabCarousel";

export default function LaboratoriosSection() {
  return (
    <section
      aria-labelledby="laboratorios-heading"
      className="max-w-6xl mx-auto py-10 px-4 sm:px-6"
    >
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[var(--brand-accent)]">
            Infraestrutura
          </span>
          <h2
            id="laboratorios-heading"
            className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[var(--brand-primary)]"
          >
            Nossos Laboratórios
          </h2>
        </div>
        <Link
          href="/lab"
          className="text-sm font-semibold text-[#C81D25] hover:underline"
        >
          Ver todos
        </Link>
      </div>

      <LabCarousel autoPlayInterval={4000} />
    </section>
  );
}
