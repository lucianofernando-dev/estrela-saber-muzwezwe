import { db } from "@/db";
import { comunicados } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export default async function ComunicadosLista({ limite }: { limite?: number }) {
  const consulta = db
    .select()
    .from(comunicados)
    .where(eq(comunicados.publicado, true))
    .orderBy(desc(comunicados.criadoEm));

  const lista = limite ? await consulta.limit(limite) : await consulta;

  if (lista.length === 0) {
    return (
      <p className="text-sm text-slate-500 bg-white p-6 rounded-2xl border border-slate-200">
        Nenhum comunicado disponível de momento.
      </p>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {lista.map((item) => (
        <article
          key={item.id}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1"
        >
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold uppercase px-2 py-0.5 rounded bg-[#0A2463]/10 text-[#0A2463]">
              {item.categoria}
            </span>
            <span className="text-slate-400">
              {new Date(item.criadoEm).toLocaleDateString("pt-AO")}
            </span>
          </div>

          <h3 className="text-base font-bold text-slate-900">{item.titulo}</h3>
          <p className="text-sm text-slate-600 whitespace-pre-line">{item.conteudo}</p>
        </article>
      ))}
    </div>
  );
}
