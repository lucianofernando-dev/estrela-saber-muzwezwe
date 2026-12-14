"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FaBars,
  FaHome,
  FaInfoCircle,
  FaTimes,
  FaUserPlus,
} from "react-icons/fa";
import { INSTITUTO_INFO } from "@/data/instituto";
import Image from "next/image";

const NAV_ITEMS = [
  { href: "/", label: "Início", icon: FaHome },
  { href: "/sobre", label: "Sobre", icon: FaInfoCircle },
];

type Variante = "desktop" | "mobile";

const ESTILOS = {
  desktop: {
    item: "inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-semibold transition-colors",
    cta: "ml-1 inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold bg-[#C81D25] hover:bg-[#A6161D] text-white transition-colors shadow-sm",
  },
  mobile: {
    item: "flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors",
    cta: "flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-bold bg-[#C81D25] hover:bg-[#A6161D] text-white transition-colors",
  },
} as const;

const ITEM_ATIVO = "bg-white text-[#0A2463]";
const ITEM_INATIVO = "text-blue-50 hover:bg-white/10";

interface NavLinksProps {
  variante: Variante;
  pathname: string;
  onNavegar?: () => void;
}

function NavLinks({ variante, pathname, onNavegar }: NavLinksProps) {
  const estilos = ESTILOS[variante];

  return (
    <>
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavegar}
            className={`${estilos.item} ${active ? ITEM_ATIVO : ITEM_INATIVO}`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}

      <Link href="/inscricoes" onClick={onNavegar} className={estilos.cta}>
        <FaUserPlus className="w-4 h-4" aria-hidden="true" />
        <span>Inscrições</span>
      </Link>
    </>
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const [menuAberto, setMenuAberto] = useState(false);
  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0A2463] text-white shadow-md border-b-2 border-[#C81D25]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" onClick={fecharMenu} className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white p-0.5 shadow-sm shrink-0 overflow-hidden">
            <Image
              src="/muzwezwe.png"
              alt="Logo do Instituto"
              width={36}
              height={36}
              className="w-full h-full object-contain"
            />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-wide uppercase">
              {INSTITUTO_INFO.nomeCurto}
            </span>
            <span className="block text-[11px] text-blue-100">
              Instituto Técnico Privado de Saúde
            </span>
          </div>
        </Link>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação principal" className="hidden sm:flex items-center gap-3">
          <NavLinks variante="desktop" pathname={pathname} />
        </nav>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto((prev) => !prev)}
          className="sm:hidden inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 transition-colors"
        >
          {menuAberto ? (
            <FaTimes className="w-5 h-5" aria-hidden="true" />
          ) : (
            <FaBars className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Menu Mobile */}
      {menuAberto && (
        <nav
          aria-label="Navegação móvel"
          className="sm:hidden bg-[#071A47] border-t border-white/10 px-4 py-3 space-y-1.5"
        >
          <NavLinks variante="mobile" pathname={pathname} onNavegar={fecharMenu} />
        </nav>
      )}
    </header>
  );
}
