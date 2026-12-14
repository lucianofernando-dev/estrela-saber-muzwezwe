"use client";

import { useState } from "react";
import type { Comunicado } from "@/db/schema";
import { alternarPublicacao, apagarComunicado } from "@/actions/comunicados";
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";

interface Props {
  item: Comunicado;
  onEditar: (item: Comunicado) => void;
}

export default function ComunicadoAdminItem({ item, onEditar }: Props) {
  const [erro, setErro] = useState<string | null>(null);

  async function executar(acao: () => Promise<{ ok: boolean; erro?: string }>) {
    const resultado = await acao();
    setErro(resultado.ok ? null : (resultado.erro ?? null));
  }

  return (
    <article className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold uppercase px-2 py-0.5 rounded bg-[#0A2463]/10 text-[#0A2463]">
            {item.categoria}
          </span>
          <span
            className={`font-semibold px-2 py-0.5 rounded ${
              item.publicado
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {item.publicado ? "Publicado" : "Oculto"}
          </span>
          <span className="text-slate-400">
            {new Date(item.criadoEm).toLocaleDateString("pt-AO")}
          </span>
        </div>

        <h3 className="text-base font-bold text-slate-900">{item.titulo}</h3>
        <p className="text-sm text-slate-600 whitespace-pre-line">{item.conteudo}</p>

        {erro && (
          <p role="alert" className="text-sm text-[#C81D25] font-medium">
            {erro}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onEditar(item)}
          aria-label="Editar comunicado"
          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
        >
          <Pencil className="w-4 h-4" />
        </button>

        <form
          action={() => executar(() => alternarPublicacao(item.id, item.publicado))}
        >
          <button
            type="submit"
            aria-label={item.publicado ? "Ocultar comunicado" : "Publicar comunicado"}
            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
          >
            {item.publicado ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </form>

        <form
          action={() => executar(() => apagarComunicado(item.id))}
        >
          <button
            type="submit"
            aria-label="Apagar comunicado"
            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-[#C81D25] hover:border-[#C81D25]/30 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </form>
      </div>
    </article>
  );
}
