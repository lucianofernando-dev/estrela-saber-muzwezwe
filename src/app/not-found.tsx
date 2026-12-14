import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import PaginaAviso from "@/components/PaginaAviso";
import { INSTITUTO_INFO } from "@/data/instituto";

export const metadata: Metadata = {
  title: `Página não encontrada | ${INSTITUTO_INFO.nomeCurto}`,
};

export default function NotFound() {
  return (
    <PaginaAviso
      icon={FaSearch}
      rotulo="Erro 404"
      titulo="Página não encontrada"
      descricao="O endereço que tentou aceder não existe ou foi movido."
    >
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white transition-colors"
      >
        <FaArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Voltar ao Início</span>
      </Link>
    </PaginaAviso>
  );
}
