import React from 'react';

const TRANSIT_OPTIONS = [
  {
    id: 'carro',
    icon: 'directions_car',
    iconBg: 'bg-red-950/60 border-red-500/30 text-red-400',
    subtitle: 'Acesso Automotivo',
    title: 'De Carro',
    description: (
      <>
        Vindo pela <strong className="text-white">Radial Leste</strong> ou descendo pela{' '}
        <strong className="text-white">Av. Paes de Barros</strong>, acerte o trajeto entrando direto na Rua da Mooca ou Rua Visconde de Inhomerim.
      </>
    ),
    bullets: [
      { icon: 'check_circle', text: 'Vagas em rua residencial com vigia local' },
      { icon: 'check_circle', text: 'Estacionamentos conveniados a menos de 100m' },
    ],
    footerLabel: 'Tempo da Av. Paulista:',
    footerValue: '~15 a 20 min',
  },
  {
    id: 'metro',
    icon: 'train',
    iconBg: 'bg-amber-950/60 border-amber-500/30 text-amber-400',
    subtitle: 'Transporte Sobre Trilhos',
    title: 'Metrô & CPTM',
    description: (
      <>
        Desça na estação <strong className="text-white">Bresser-Mooca</strong> (Linha 3-Vermelha) ou estação{' '}
        <strong className="text-white">Juventus-Mooca</strong> (Linha 10-Turquesa da CPTM).
      </>
    ),
    bullets: [
      { icon: 'directions_walk', text: '6 a 8 minutos de corrida rápida de aplicativo' },
      { icon: 'directions_bus', text: 'Linhas de ônibus municipais passam na Rua da Mooca' },
    ],
    footerLabel: 'Distância das Estações:',
    footerValue: '~1.8 km',
  },
  {
    id: 'app',
    icon: 'local_taxi',
    iconBg: 'bg-amber-950/60 border-amber-500/30 text-amber-400',
    subtitle: 'Embarque & Desembarque',
    title: 'Uber & 99',
    description: (
      <>
        Coloque no seu app o destino direto:{' '}
        <strong className="text-white">Desenrola Bar &amp; Restaurante</strong> ou digite{' '}
        <strong className="text-white">Rua Padre Raposo, 424</strong>.
      </>
    ),
    bullets: [
      { icon: 'pin_drop', text: 'Parada plana em calçada ampla e iluminada' },
      { icon: 'shield', text: 'Ponto seguro e monitorado para espera ao sair' },
    ],
    footerLabel: 'Desembarque:',
    footerValue: 'Em frente ao Bar',
  },
];

export function TransitGuide() {
  return (
    <section className="w-full bg-[#0b0c0e] py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <span className="text-[12px] uppercase tracking-[0.25em] text-amber-500 font-semibold">
              Rotas &amp; Acessibilidade
            </span>
            <h2 className="text-[32px] leading-[40px] text-white font-bold tracking-tight mt-1">
              Como Chegar ao Desenrola
            </h2>
          </div>
          <p className="text-[14px] text-white/60 max-w-md mt-2 md:mt-0 font-light">
            Escolha o seu meio de transporte favorito. O restaurante possui acesso facilitado pelas principais vias expressas e corredores da Zona Leste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRANSIT_OPTIONS.map((item) => (
            <div
              key={item.id}
              className="pillar-card p-6 rounded-2xl flex flex-col justify-between hover:border-white/25 transition-all"
            >
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-2xl border ${item.iconBg} flex items-center justify-center`}>
                  <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                </div>
                <div>
                  <span className="text-[11px] font-medium text-white/50 uppercase tracking-wider">
                    {item.subtitle}
                  </span>
                  <h3 className="text-[20px] leading-[28px] text-white font-bold mt-1">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[14px] text-white/65 leading-relaxed font-light">
                  {item.description}
                </p>
                <ul className="space-y-2 pt-2 text-white/65 text-[12px]">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-amber-400 text-[18px]">
                        {bullet.icon}
                      </span>
                      <span>{bullet.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-white">
                <span className="text-[11px] font-medium text-white/55">{item.footerLabel}</span>
                <span className="text-[12px] font-bold text-amber-400">{item.footerValue}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
