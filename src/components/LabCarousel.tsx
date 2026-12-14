"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { LAB_IMAGES } from "@/data/laboratorios";

interface LabCarouselProps {
  autoPlayInterval?: number;
}

export default function LabCarousel({ autoPlayInterval = 4000 }: LabCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === LAB_IMAGES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? LAB_IMAGES.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isPlaying, autoPlayInterval, nextSlide]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Galeria de fotos do laboratório"
      className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200 group"
    >
      {/* Container dos Slides */}
      <div
        className="flex transition-transform duration-700 ease-out h-[380px] sm:h-[480px] md:h-[540px]"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {LAB_IMAGES.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0 relative bg-slate-100">
            <img
              src={slide.src}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Gradiente e Legenda */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-1">
                Ambiente {slide.id} de {LAB_IMAGES.length}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-tight">
                {slide.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-200 mt-1 max-w-2xl">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Botão Anterior */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Imagem anterior"
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/85 text-slate-800 shadow-md hover:bg-white transition opacity-0 group-hover:opacity-100 focus:opacity-100"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Botão Próximo */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Próxima imagem"
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/85 text-slate-800 shadow-md hover:bg-white transition opacity-0 group-hover:opacity-100 focus:opacity-100"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Controle de Play/Pause */}
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? "Pausar apresentação" : "Iniciar apresentação"}
        className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition backdrop-blur-sm"
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>

      {/* Indicadores (Dots) */}
      <div className="absolute bottom-4 right-6 flex items-center gap-1.5 z-10">
        {LAB_IMAGES.map((slide) => (
          <button
            type="button"
            key={slide.id}
            onClick={() => setCurrentIndex(slide.id - 1)}
            aria-label={`Ir para imagem ${slide.id}`}
            className={`h-2 rounded-full transition-all ${
              currentIndex === slide.id - 1
                ? "w-6 bg-sky-400"
                : "w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
