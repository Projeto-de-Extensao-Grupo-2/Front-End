import React from 'react';

export function LocationHero({ isSpeaking, onToggleSpeech }) {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b0c0e] py-12 lg:py-24 border-b border-white/5">
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[380px] bg-primary-container rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-10 w-[360px] h-[360px] bg-amber-500/20 rounded-full blur-[160px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl mb-4">
          <span
            className="material-symbols-outlined text-[18px] text-amber-400"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            location_on
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-wider text-amber-400">
            Tradição na Mooca • São Paulo
          </span>
        </div>

        <h1 className="text-[32px] leading-[40px] md:text-5xl md:leading-[1.15] text-white max-w-3xl font-bold tracking-tight mb-3">
          No coração da Mooca. Fácil de chegar,{' '}
          <span className="hero-accent-text italic font-light">perfeito para ficar.</span>
        </h1>

        <p className="text-[16px] leading-[24px] text-white/70 max-w-2xl mb-6 font-light">
          Ambiente rústico e acolhedor na Rua Padre Raposo. Venha desfrutar de chopp trincando a -2°C e o autêntico sabor da brasa com cortes nobres e petiscos de raiz.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            className="group inline-flex items-center gap-2 h-11 px-4 rounded-lg bg-white/10 border border-white/15 text-white text-[14px] font-semibold hover:bg-white/15 transition-all cursor-pointer"
            onClick={onToggleSpeech}
            type="button"
          >
            <span className="material-symbols-outlined text-[20px] text-amber-400 transition-transform group-hover:scale-110">
              {isSpeaking ? 'pause' : 'volume_up'}
            </span>
            <span>{isSpeaking ? 'Pausar Leitura de Voz' : 'Ouvir Guia de Como Chegar'}</span>
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white/70 text-[11px] font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
            <span>Aberto hoje até o último cliente</span>
          </div>
        </div>
      </div>
    </section>
  );
}
