import type { Metadata } from "next";
import { INSTITUTO_INFO } from "@/data/instituto";
import LabCarousel from "@/components/LabCarousel";

export const metadata: Metadata = {
  title: `Laboratórios | ${INSTITUTO_INFO.nomeCurto}`,
  description: `Estrutura e equipamentos dos laboratórios do ${INSTITUTO_INFO.nomeCompleto}.`,
};

export default function LaboratorioPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Nossos Laboratórios</h1>
        <p className="text-slate-600 mt-2">
          Conheça a estrutura e os equipamentos disponíveis para aulas práticas e pesquisa.
        </p>
      </div>

      {/* Passa automaticamente a cada 4 segundos (4000ms) */}
      <LabCarousel autoPlayInterval={4000} />
    </div>
  );
}
