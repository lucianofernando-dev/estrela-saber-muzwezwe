import ComunicadosRecentes from "@/components/home/ComunicadosRecentes";
import ContactoSection from "@/components/home/ContactoSection";
import CursosSection from "@/components/home/CursosSection";
import DiferenciaisSection from "@/components/home/DiferenciaisSection";
import Hero from "@/components/home/Hero";
import LaboratoriosSection from "@/components/home/LaboratoriosSection";
import WifiBadge from "@/components/home/WifiBadge";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <WifiBadge />
      <CursosSection />
      <DiferenciaisSection />
      <LaboratoriosSection />
      <ComunicadosRecentes />
      <ContactoSection />
    </div>
  );
}
