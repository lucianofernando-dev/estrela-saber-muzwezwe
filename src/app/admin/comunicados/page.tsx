import type { Metadata } from "next";
import { INSTITUTO_INFO } from "@/data/instituto";
import { Suspense } from "react";
import { db } from "@/db";
import { comunicados } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { logoutAdmin } from "@/actions/auth";
import LoginAdminForm from "@/components/LoginAdminForm";
import GestorComunicadosClient from "@/components/GestorComunicadosClient";
import { desc } from "drizzle-orm";
import { LogOut } from "lucide-react";

export const metadata: Metadata = {
  title: `Painel de Comunicados | ${INSTITUTO_INFO.nomeCurto}`,
  robots: { index: false, follow: false },
};

async function AdminConteudo() {
  const autenticado = await isAdminAuthenticated();

  if (!autenticado) {
    return (
      <div className="px-4">
        <LoginAdminForm />
      </div>
    );
  }

  const lista = await db
    .select()
    .from(comunicados)
    .orderBy(desc(comunicados.criadoEm));

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2463]">
            Painel de Comunicados
          </h1>
          <p className="text-sm text-slate-600">
            Crie, edite, oculte ou remova comunicados em tempo real.
          </p>
        </div>

        <form action={logoutAdmin}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </form>
      </div>

      <GestorComunicadosClient inicial={lista} />
    </div>
  );
}

export default function AdminComunicadosPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Suspense
        fallback={
          <div className="max-w-5xl mx-auto py-12 px-4 text-sm text-slate-500">
            Carregando painel...
          </div>
        }
      >
        <AdminConteudo />
      </Suspense>
    </div>
  );
}