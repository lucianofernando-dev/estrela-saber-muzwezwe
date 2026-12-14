"use server";

import { db } from "@/db";
import { comunicados } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { normalizarCategoria, type ResultadoAcao } from "@/lib/comunicados";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

const ERRO_SESSAO = "Sessão expirada. Entre novamente na área administrativa.";
const ERRO_CAMPOS = "Preencha o título e o conteúdo do comunicado.";
const ERRO_GENERICO = "Não foi possível concluir a operação. Tente novamente.";

function revalidarPaginas() {
  revalidatePath("/");
  revalidatePath("/comunicados");
  revalidatePath("/admin/comunicados");
}

/**
 * Valida a sessão, executa a operação e revalida as páginas.
 * `operacao` devolve uma mensagem de validação ou `null` em caso de sucesso.
 */
async function executar(
  operacao: () => Promise<string | null>
): Promise<ResultadoAcao> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, erro: ERRO_SESSAO };
  }

  try {
    const erro = await operacao();
    if (erro) return { ok: false, erro };

    revalidarPaginas();
    return { ok: true };
  } catch (e) {
    console.error("[comunicados]", e);
    return { ok: false, erro: ERRO_GENERICO };
  }
}

/** Lê e valida o formulário; devolve null se título/conteúdo estiverem vazios. */
function lerFormulario(formData: FormData) {
  const texto = (campo: string) => String(formData.get(campo) || "").trim();

  const titulo = texto("titulo");
  const conteudo = texto("conteudo");
  if (!titulo || !conteudo) return null;

  return {
    titulo,
    conteudo,
    categoria: normalizarCategoria(texto("categoria")),
    publicado: formData.get("publicado") === "on",
  };
}

export async function criarComunicado(formData: FormData) {
  return executar(async () => {
    const dados = lerFormulario(formData);
    if (!dados) return ERRO_CAMPOS;

    await db.insert(comunicados).values(dados);
    return null;
  });
}

export async function editarComunicado(id: number, formData: FormData) {
  return executar(async () => {
    const dados = lerFormulario(formData);
    if (!dados) return ERRO_CAMPOS;

    await db.update(comunicados).set(dados).where(eq(comunicados.id, id));
    return null;
  });
}

export async function alternarPublicacao(id: number, publicadoAtual: boolean) {
  return executar(async () => {
    await db
      .update(comunicados)
      .set({ publicado: !publicadoAtual })
      .where(eq(comunicados.id, id));
    return null;
  });
}

export async function apagarComunicado(id: number) {
  return executar(async () => {
    await db.delete(comunicados).where(eq(comunicados.id, id));
    return null;
  });
}
