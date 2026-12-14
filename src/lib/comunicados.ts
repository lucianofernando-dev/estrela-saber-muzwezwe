export const CATEGORIAS = ["Académico", "Inscrições", "Urgente"] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export const CATEGORIA_PADRAO: Categoria = "Académico";

export function normalizarCategoria(valor: string): Categoria {
  return (CATEGORIAS as readonly string[]).includes(valor)
    ? (valor as Categoria)
    : CATEGORIA_PADRAO;
}

export type ResultadoAcao = { ok: true } | { ok: false; erro: string };
