import React from 'react';

export function Hero({ onNavigate }) {
  return (
    <section className="relative w-full h-screen min-h-[720px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="Sabor da Brasa e Feijoada Desenrola Bar e Restaurante"
          className="w-full h-full object-cover object-center scale-[1.02] transform duration-1000 ease-out brightness-[0.82] contrast-[1.06]"
          src= 'imagem_institucional.png'
        />
        <div className="hero-overlay-gradient absolute inset-0 backdrop-blur-[0.5px]" />
        <div className="hero-radial-vignette absolute inset-0 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-6 mt-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] text-white/90 font-medium">
            Gastronomia de Brasa &amp; Boteco Autêntico
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold tracking-tight text-white leading-[1.08] max-w-4xl text-balance drop-shadow-2xl">
          O sabor da brasa.<br />
          <span className="hero-accent-text font-light italic">A alma do boteco.</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl font-light tracking-wide leading-relaxed text-balance">
          Culinária autêntica feita no fogo, feijoada premiada, chopp trincando a -2°C e a leveza de bons momentos compartilhados.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
          <a
            className="hero-cta-primary w-full sm:w-auto h-13 px-8 rounded-full text-white text-sm font-semibold tracking-wider transition-all duration-300 flex items-center justify-center gap-3 border border-red-400/30 group"
            href="#cardapio"
          >
            <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">
              restaurant_menu
            </span>
            <span>Acessar Cardápio Digital</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 md:bottom-10 left-0 right-0 z-20 px-6">
        <div className="max-w-5xl mx-auto rounded-2xl md:rounded-full bg-black/40 backdrop-blur-2xl border border-white/15 p-2.5 sm:px-6 sm:py-3 shadow-2xl flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
          <div className="flex items-center gap-6 sm:gap-8 divide-x divide-white/10 text-xs text-white/80 overflow-x-auto w-full md:w-auto py-1">
            <div className="flex items-center gap-2 shrink-0">
              <span className="icon-filled-amber material-symbols-outlined text-amber-400 text-[18px]">
                sports_bar
              </span>
              <span>
                Chopp <strong>-2°C</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 pl-6 sm:pl-8 shrink-0">
              <span className="material-symbols-outlined text-amber-400 text-[18px]">schedule</span>
              <span>
                Aberto todos os dias • a partir das <strong>11h30</strong>
              </span>
            </div>
            <button
              onClick={() => onNavigate('localizacao')}
              className="flex items-center gap-2 pl-6 sm:pl-8 shrink-0 hover:text-amber-400 transition-colors bg-transparent border-0 text-white/80 text-xs cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-amber-400 text-[18px]">pin_drop</span>
              <span>R. Padre Raposo, 424 - Mooca</span>
            </button>
          </div>

          <a
            className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white transition-all"
            href="#cardapio"
          >
            <span className="material-symbols-outlined text-[17px]">qr_code_scanner</span>
            <span>Abrir Cardápio na Mesa</span>
          </a>
        </div>
      </div>
    </section>
  );
}
