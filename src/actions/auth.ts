"use server";

import {
  criarSessaoAdmin,
  destruirSessaoAdmin,
  senhaAdminValida,
} from "@/lib/auth";
import { redirect } from "next/navigation";

const DESTINO_ADMIN = "/admin/comunicados";

export async function loginAdmin(
  _prevState: { error?: string } | null,
  formData: FormData
) {
  const senha = String(formData.get("senha") || "");

  if (!senhaAdminValida(senha)) {
    return { error: "Senha administrativa inválida." };
  }

  await criarSessaoAdmin();
  redirect(DESTINO_ADMIN);
}

export async function logoutAdmin() {
  await destruirSessaoAdmin();
  redirect(DESTINO_ADMIN);
}
