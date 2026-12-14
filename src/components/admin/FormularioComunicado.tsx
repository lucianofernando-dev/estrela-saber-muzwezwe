"use client";

import { useState } from "react";
import type { Comunicado } from "@/db/schema";
import { criarComunicado, editarComunicado } from "@/actions/comunicados";
import { CATEGORIAS, CATEGORIA_PADRAO } from "@/lib/comunicados";
import { CLASSE_CAMPO, CLASSE_LABEL, CLASSE_SELECT } from "@/lib/estilos";
import { Pencil, Plus, X } from "lucide-react";

interface Props {
  editando: Comunicado | null;
  onConcluirEdicao: () => void;
}

export default function FormularioComunicado({ editando, onConcluirEdicao }: Props) {
  const [erro, setErro] = useState<string | null>(null);

  return (
    <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-[#0A2463] flex items-center gap-2">
          {editando ? (
            <>
              <Pencil className="w-4 h-4 text-[#C81D25]" />
              Editar Comunicado #{editando.id}
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 text-[#C81D25]" />
              Novo Comunicado
            </>
          )}
        </h2>

        {editando && (
          <button
            type="button"
            onClick={onConcluirEdicao}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800"
          >
            <X className="w-4 h-4" /> Cancelar edição
          </button>
        )}
      </div>

      <form
        key={editando ? `edit-${editando.id}` : "novo"}
        action={async (formData) => {
          const resultado = editando
            ? await editarComunicado(editando.id, formData)
            : await criarComunicado(formData);

          if (!resultado.ok) {
            setErro(resultado.erro);
            return;
          }

          setErro(null);
          if (editando) onConcluirEdicao();
        }}
        className="space-y-4"
      >
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="titulo" className={CLASSE_LABEL}>
              Título
            </label>
            <input
              id="titulo"
              name="titulo"
              required
              defaultValue={editando?.titulo ?? ""}
              placeholder="Ex.: Início das aulas práticas de laboratório"
              className={CLASSE_CAMPO}
            />
          </div>

          <div>
            <label htmlFor="categoria" className={CLASSE_LABEL}>
              Categoria
            </label>
            <select
              id="categoria"
              name="categoria"
              defaultValue={editando?.categoria ?? CATEGORIA_PADRAO}
              className={CLASSE_SELECT}
            >
              {CATEGORIAS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="conteudo" className={CLASSE_LABEL}>
            Conteúdo
          </label>
          <textarea
            id="conteudo"
            name="conteudo"
            rows={4}
            required
            defaultValue={editando?.conteudo ?? ""}
            placeholder="Escreva a mensagem do comunicado..."
            className={CLASSE_CAMPO}
          />
        </div>

        {erro && (
          <p role="alert" className="text-sm text-[#C81D25] font-medium">
            {erro}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              name="publicado"
              defaultChecked={editando ? editando.publicado : true}
              className="rounded border-slate-300"
            />
            Publicado (visível no site)
          </label>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-[#0A2463] hover:bg-[#071A47] text-white text-sm font-semibold transition"
          >
            {editando ? "Salvar alterações" : "Publicar comunicado"}
          </button>
        </div>
      </form>
    </section>
  );
}
