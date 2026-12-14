import Link from "next/link";
import { Suspense } from "react";
import ComunicadosLista from "@/components/ComunicadosLista";
import ComunicadosSkeleton from "@/components/ComunicadosSkeleton";

export default function ComunicadosRecentes() {
  return (
    <section className="max-w-5xl mx-auto py-12 px-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#0A2463]">Últimos Comunicados</h2>
          <p className="text-sm text-slate-600">Atualizações recentes da instituição</p>
        </div>
        <Link
          href="/comunicados"
          className="text-sm font-semibold text-[#C81D25] hover:underline"
        >
          Ver todos
        </Link>
      </div>

      <Suspense fallback={<ComunicadosSkeleton />}>
        <ComunicadosLista limite={4} />
      </Suspense>
    </section>
  );
}
