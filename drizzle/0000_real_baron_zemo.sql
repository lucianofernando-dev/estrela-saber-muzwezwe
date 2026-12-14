CREATE TABLE "comunicados" (
	"id" serial PRIMARY KEY NOT NULL,
	"titulo" text NOT NULL,
	"conteudo" text NOT NULL,
	"categoria" text DEFAULT 'Académico' NOT NULL,
	"publicado" boolean DEFAULT true NOT NULL,
	"criado_em" timestamp DEFAULT now() NOT NULL
);
