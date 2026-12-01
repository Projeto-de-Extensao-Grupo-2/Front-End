import React from 'react';

const PILLARS = [
  {
    id: 'carnes',
    icon: 'local_fire_department',
    iconBgClass: 'bg-red-950/60 border-red-500/30 text-red-400',
    title: 'Carnes & Brasa',
    description:
      'Picanha nobre na chapa quente, costela lenta no bafo de 12 horas e torresmo crocante enrolado à pururuca.',
    ctaText: 'Ver opções',
    ctaIcon: 'arrow_forward',
    href: '#cardapio',
    targetPage: null,
  },
  {
    id: 'feijoada',
    icon: 'skillet',
    iconBgClass: 'bg-amber-950/60 border-amber-500/30 text-amber-400',
    title: 'Feijoada Tradicional',
    description:
      'A receita mais aclamada da casa com couve fininha na manteiga, farofa artesanal, laranja e arroz soltinho.',
    ctaText: 'Pedir na mesa',
    ctaIcon: 'arrow_forward',
    href: '#cardapio',
    targetPage: null,
  },
  {
    id: 'contato',
    sectionId: 'contato',
    icon: 'location_on',
    iconBgClass: 'bg-amber-950/60 border-amber-500/30 text-amber-400',
    title: 'Contato & Localização',
    description:
      'Atendimento por ordem de chegada (não fazemos reservas). Venha viver bons momentos no coração da Mooca.',
    ctaText: 'Como chegar e rotas',
    ctaIcon: 'arrow_forward',
    href: '#localizacao',
    targetPage: 'localizacao',
  },
];

export function ExperienceSection({ onNavigate }) {
  return (
    <section className="experience-section relative py-24 px-6 md:px-12 border-t border-white/5" id="experiencia">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">
              Desenrola Lounge &amp; Gastronomia
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-2">
              Feito na brasa. Servido com alma.
            </h2>
          </div>
          <p className="text-white/60 max-w-md text-sm md:text-base font-light">
            Cortes selecionados com maturação perfeita, feijoada completa com acompanhamentos tradicionais e drinks autorais pensados para celebrar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="cardapio">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              id={pillar.sectionId}
              className="pillar-card group relative rounded-3xl p-8 backdrop-blur-xl hover:border-white/25 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-6 group-hover:scale-105 transition-transform ${pillar.iconBgClass}`}
              >
                <span className="material-symbols-outlined text-[24px]">{pillar.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{pillar.title}</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed mb-6">
                {pillar.description}
              </p>
              {pillar.targetPage ? (
                <button
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-amber-400 hover:text-amber-300 uppercase bg-transparent border-0 cursor-pointer p-0"
                  onClick={() => onNavigate(pillar.targetPage)}
                  type="button"
                >
                  <span>{pillar.ctaText}</span>
                  <span className="material-symbols-outlined text-[16px]">{pillar.ctaIcon}</span>
                </button>
              ) : (
                <a
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-amber-400 hover:text-amber-300 uppercase"
                  href={pillar.href}
                >
                  <span>{pillar.ctaText}</span>
                  <span className="material-symbols-outlined text-[16px]">{pillar.ctaIcon}</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
