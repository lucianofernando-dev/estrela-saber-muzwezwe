import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import NavBar from "../components/nav-bar";
import Footer from "../components/footer";
import { INSTITUTO_INFO } from "@/data/instituto";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${INSTITUTO_INFO.nomeCurto} | Instituto Técnico Privado de Saúde`,
  description: `${INSTITUTO_INFO.lema} — ${INSTITUTO_INFO.nomeCompleto}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className={`${jakarta.className} antialiased min-h-screen flex flex-col`}>
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}