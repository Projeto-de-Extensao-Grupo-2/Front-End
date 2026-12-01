import React from 'react';

export function NeighborhoodBanner() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
      <div className="pillar-card relative rounded-2xl overflow-hidden p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-amber-400">
            <span className="material-symbols-outlined text-[20px]">storefront</span>
            <span className="text-[12px] font-bold uppercase tracking-wider">
              Mooca: Patrimônio e Hospitalidade
            </span>
          </div>
          <h3 className="text-[24px] leading-[32px] text-white font-bold">
            Um dos bairros mais autênticos e acolhedores do Brasil.
          </h3>
          <p className="text-[14px] text-white/65 leading-relaxed font-light">
            O Desenrola homenageia a memória operária e gastronômica da Mooca com ambiente que preserva tijolos aparentes, acolhimento caloroso e pratos fartos que celebram a mesa farta e as amizades duradouras.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
          <a
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full hero-cta-primary text-white text-[14px] font-semibold transition-all shadow"
            href="tel:1127297354"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
            Ligar para o Desenrola
          </a>
          <a
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white/10 border border-white/15 text-white text-[14px] font-semibold hover:bg-white/15 transition-colors"
            href="https://maps.google.com/?q=R.+Padre+Raposo,+424+-+Mooca,+Sao+Paulo+-+SP"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[20px] text-amber-400">near_me</span>
            Iniciar Rota
          </a>
        </div>
      </div>
    </section>
  );
}
