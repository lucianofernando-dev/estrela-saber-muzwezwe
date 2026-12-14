import type { Metadata } from "next";
import { INSTITUTO_INFO } from "@/data/instituto";
import { Suspense } from "react";
import ComunicadosLista from "@/components/ComunicadosLista";
import ComunicadosSkeleton from "@/components/ComunicadosSkeleton";

export const metadata: Metadata = {
  title: `Comunicados | ${INSTITUTO_INFO.nomeCurto}`,
  description: `Avisos académicos, inscrições e informações importantes do ${INSTITUTO_INFO.nomeCompleto}.`,
};

export default function ComunicadosPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-[#0A2463] mb-2">
          Comunicados
        </h1>
        <p className="text-slate-600 mb-8">
          Avisos académicos, inscrições e informações importantes do instituto.
        </p>

        <Suspense fallback={<ComunicadosSkeleton />}>
          <ComunicadosLista />
        </Suspense>
      </div>
    </div>
  );
}
