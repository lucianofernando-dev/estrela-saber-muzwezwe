"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/actions/auth";
import { CLASSE_CAMPO, CLASSE_LABEL } from "@/lib/estilos";
import { Lock } from "lucide-react";

export default function LoginAdminForm() {
  const [state, formAction, isPending] = useActionState(loginAdmin, null);

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="p-2 rounded-lg bg-[#0A2463]/10 text-[#0A2463]">
          <Lock className="w-5 h-5" />
        </span>
        <div>
          <h1 className="text-lg font-bold text-[#0A2463]">Área Administrativa</h1>
          <p className="text-xs text-slate-500">Gestão de comunicados em produção</p>
        </div>
      </div>

      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="senha" className={CLASSE_LABEL}>
            Senha administrativa
          </label>
          <input
            id="senha"
            name="senha"
            type="password"
            required
            placeholder="Digite a senha"
            className={CLASSE_CAMPO}
          />
        </div>

        {state?.error && (
          <p className="text-sm text-[#C81D25] font-medium">{state.error}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-2.5 rounded-lg bg-[#0A2463] hover:bg-[#071A47] disabled:opacity-60 text-white font-semibold text-sm transition"
        >
          {isPending ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
