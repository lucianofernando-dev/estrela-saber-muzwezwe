import { cookies } from "next/headers";
import crypto from "node:crypto";

const COOKIE_NAME = "itpsesm_admin_session";
const SETE_DIAS = 60 * 60 * 24 * 7;

function hmacHex(secret: string, mensagem: string) {
  return crypto.createHmac("sha256", secret).update(mensagem).digest("hex");
}

function gerarTokenEsperado() {
  const password = process.env.ADMIN_PASSWORD || "";
  const secret = process.env.ADMIN_SESSION_SECRET || password;
  return hmacHex(secret, password || "invalid");
}

/** Comparação em tempo constante (independente do tamanho das strings). */
function iguaisEmTempoConstante(a: string, b: string) {
  const hash = (v: string) => crypto.createHash("sha256").update(v).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
}

export function senhaAdminValida(senha: string): boolean {
  const correta = process.env.ADMIN_PASSWORD;
  if (!correta) return false;
  return iguaisEmTempoConstante(senha, correta);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!process.env.ADMIN_PASSWORD) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;

  return iguaisEmTempoConstante(token, gerarTokenEsperado());
}

export async function criarSessaoAdmin() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, gerarTokenEsperado(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SETE_DIAS,
  });
}

export async function destruirSessaoAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
