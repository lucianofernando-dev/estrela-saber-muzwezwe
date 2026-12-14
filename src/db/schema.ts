import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const comunicados = pgTable("comunicados", {
  id: serial("id").primaryKey(),
  titulo: text("titulo").notNull(),
  conteudo: text("conteudo").notNull(),
  categoria: text("categoria").default("Académico").notNull(),
  publicado: boolean("publicado").default(true).notNull(),
  criadoEm: timestamp("criado_em").defaultNow().notNull(),
});

export type Comunicado = typeof comunicados.$inferSelect;