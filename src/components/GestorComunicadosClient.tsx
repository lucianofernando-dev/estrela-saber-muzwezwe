"use client";

import { useState } from "react";
import type { Comunicado } from "@/db/schema";
import ComunicadoAdminItem from "./admin/ComunicadoAdminItem";
import FormularioComunicado from "./admin/FormularioComunicado";

export default function GestorComunicadosClient({
  inicial,
}: {
  inicial: Comunicado[];
}) {
  const [editando, setEditando] = useState<Comunicado | null>(null);

  return (
    <div className="space-y-8">
      <FormularioComunicado
        editando={editando}
        onConcluirEdicao={() => setEditando(null)}
      />

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-800">
          Comunicados ({inicial.length})
        </h2>

        {inicial.length === 0 ? (
          <p className="text-sm text-slate-500 bg-white p-6 rounded-2xl border border-slate-200">
            Nenhum comunicado cadastrado ainda.
          </p>
        ) : (
          inicial.map((item) => (
            <ComunicadoAdminItem key={item.id} item={item} onEditar={setEditando} />
          ))
        )}
      </section>
    </div>
  );
}
