import { useState } from 'react';
import '../styles/dashboardExecutiva.css';

const CARD_CLASS = 'rounded-xl bg-white p-5 shadow-sm lg:p-6';

const METRICS = [
  {
    label: 'Vendas Totais',
    value: 'R$ 30.870',
    cents: ',00',
    metaLabel: 'Meta:',
    metaValue: 'R$ 30.500',
    change: '+1,18%',
    changeIcon: 'arrow_upward',
    icon: 'payments',
    valueClass: 'text-[#15803d]',
    centsClass: 'text-[#15803d]/80',
    iconBg: 'bg-[#f3f3f5]',
  },
  {
    label: 'Despesas Operacionais',
    value: 'R$ 17.665',
    cents: ',00',
    metaLabel: 'Orçado:',
    metaValue: 'R$ 19.000',
    change: '-7,18% econ.',
    changeIcon: 'savings',
    icon: 'receipt_long',
    valueClass: 'text-[#15803d]',
    centsClass: 'text-[#15803d]/80',
    iconBg: 'bg-[#f3f3f5]',
  },
  {
    label: 'Lucro Líquido',
    value: 'R$ 13.235',
    cents: ',00',
    metaLabel: 'Meta:',
    metaValue: 'R$ 11.500',
    change: '+15,09%',
    changeIcon: 'arrow_upward',
    icon: 'trending_up',
    valueClass: 'text-[#16a34a]',
    centsClass: 'text-[#16a34a]/80',
    iconBg: 'bg-[#620006]/10',
  },
  {
    label: 'Margem Líquida',
    value: '42,9%',
    cents: '',
    metaLabel: 'Meta:',
    metaValue: '37,7%',
    change: '+5,17% p.p.',
    changeIcon: 'arrow_upward',
    icon: 'pie_chart',
    valueClass: 'text-[#15803d]',
    centsClass: '',
    iconBg: 'bg-[#f3f3f5]',
  },
];

const PERFORMANCE = [
  {
    title: 'Vendas',
    value: 'R$ 30.870',
    reference: '| Meta: R$ 30.500',
    badge: '+1,2%',
    badgeIcon: 'arrow_upward',
    width: '100%',
    footerLeft: 'Atingimento: 101,2%',
    footerRight: 'Acima da meta estabelecida (Excelente)',
    footerIcon: 'check_circle',
  },
  {
    title: 'Despesas Operacionais',
    value: 'R$ 17.665',
    reference: '| Teto: R$ 19.000',
    badge: '-7,0% econ.',
    badgeIcon: 'savings',
    width: '92.9%',
    footerLeft: 'Consumo do teto: 92,9%',
    footerRight: 'Dentro do orçamento previsto (Economia confirmada)',
    footerIcon: 'check_circle',
  },
  {
    title: 'Lucro Consolidado',
    value: 'R$ 13.235',
    reference: '| Meta: R$ 11.500',
    badge: '+15,1%',
    badgeIcon: 'trending_up',
    width: '100%',
    footerLeft: 'Atingimento: 115,1%',
    footerRight: 'Superávit operacional confirmado (Positivo)',
    footerIcon: 'verified',
  },
];

const DISHES = [
  {
    rank: '1º',
    badgeClass: 'dash-rank-badge--gold',
    title: 'Bobó de Camarão Especial',
    description: 'Prato principal tradicional • Camarões Rosa frescos',
    orders: 12,
    highlight: true,
  },
  {
    rank: '2º',
    badgeClass: 'dash-rank-badge--silver',
    title: 'Pato no Tucupi Regional',
    description: 'Especialidade da casa • Jambu e redução de tucupi',
    orders: 9,
    highlight: false,
  },
  {
    rank: '3º',
    badgeClass: 'dash-rank-badge--bronze',
    title: 'Petiscos de Boteco & Torresmo de Rolo',
    description: 'Petisco clássico da brasa • Torresmo crocante e limão cravo',
    orders: 3,
    highlight: false,
  },
];

const FEEDBACKS = [
  {
    table: 'Mesa 4 • Consumidor A',
    rating: 4,
    comment:
      '"Comida farta e tempero muito bom! O Bobó estava divino, apenas o café pós-almoço demorou um pouco."',
    footer: 'Turno Almoço • Mesa atendida por Lucas M.',
  },
  {
    table: 'Mesa 9 • Consumidor B',
    rating: 5,
    comment:
      '"Experiência requintada, carta de vinhos impecável. O atendimento de salão foi muito atencioso."',
    footer: 'Turno Jantar • Mesa atendida por Juliana S.',
  },
];

const PERIODS = ['Hoje', 'Semana', 'Mês Vigente (Ativo)', 'Ano / Consolidado'];

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

function getShiftLabel() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = now.toLocaleDateString('pt-BR', { month: 'long' });
  const monthLabel = month.charAt(0).toUpperCase() + month.slice(1);
  const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return `${day} de ${monthLabel} • ${time} • Turno Noite`;
}

function Stars({ rating, size = 18 }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-0.5 text-[#F59E0B]">
      {[0, 1, 2, 3, 4].map((index) => {
        const isFull = index < fullStars;
        const isHalf = index === fullStars && hasHalfStar;

        return (
          <span
            className={`material-symbols-outlined ${isFull || isHalf ? 'dash-star-filled' : ''}`}
            key={index}
            style={{ fontSize: `${size}px` }}
          >
            {isHalf ? 'star_half' : 'star'}
          </span>
        );
      })}
    </div>
  );
}

export function DashboardExecutivaPage({ session, onLogout, onNavigate, onFlash }) {
  const [activePeriod, setActivePeriod] = useState(2);
  const [lastUpdated, setLastUpdated] = useState('há 8 minutos');

  const handleComingSoon = (moduleName) => {
    onFlash?.(
      `O módulo ${moduleName} está em migração para o novo portal. A Dashboard de Gestão já está disponível.`,
      'info'
    );
  };

  const handleRefresh = () => {
    setLastUpdated('agora mesmo');
    onFlash?.('Painel executivo atualizado com os dados mais recentes.', 'success');
  };

  return (
    <div className="min-h-screen bg-[#f9f9fb] font-sans text-[#1a1c1d] antialiased">
      <header className="fixed top-0 z-50 w-full bg-white/90 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8">
          <button
            className="flex shrink-0 items-center gap-3 bg-transparent p-0 text-left"
            onClick={() => onNavigate('home')}
            title="Voltar ao site"
            type="button"
          >
            <span className="flex h-8 w-[52px] shrink-0 items-center justify-center overflow-hidden rounded bg-[#f4efe6] p-0.5">
              <img
                alt="Logo Desenrola Bar & Restaurante"
                className="h-full w-full object-contain"
                src="/logo_desenrola.png"
              />
            </span>
            <span className="hidden text-[15px] font-bold tracking-tight text-[#1a1c1d] sm:inline">
              Desenrola Bar &amp; Restaurante
            </span>
          </button>

          <nav className="hidden items-center gap-1 xl:flex">
            <button
              aria-current="page"
              className="rounded-lg bg-[#841818] px-4 py-2 text-[12px] font-bold text-white shadow-sm"
              type="button"
            >
              Dashboard de Gestão
            </button>
            {['Previsão de Estoque', 'Cadastro de Pratos', 'Controle de Fiado'].map((item) => (
              <button
                className="rounded-lg px-4 py-2 text-[12px] font-semibold text-[#58413f] transition-all hover:bg-[#e8e8ea] hover:text-[#1a1c1d]"
                key={item}
                onClick={() => handleComingSoon(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden flex-col text-right md:flex">
              <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#58413f]">
                {getShiftLabel()}
              </span>
              <span className="text-[11px] font-medium text-[#1a1c1d]">
                {session?.nome || 'Equipe'} / {session?.cargoLabel || session?.cargo || 'Gerência'}
              </span>
            </div>

            <button
              aria-label="Sair do portal"
              className="dash-no-print flex h-8 items-center gap-1.5 rounded-full border border-[#dfbfbc] px-2.5 text-[10.5px] font-semibold text-[#620006] transition-colors hover:bg-[#ffdad6]"
              onClick={onLogout}
              title="Sair do portal"
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]">logout</span>
              <span className="hidden sm:inline">Sair</span>
            </button>

            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#620006] shadow-sm">
              <span className="material-symbols-outlined text-[18px] text-white">person</span>
            </span>
          </div>
        </div>
      </header>

      <main className="w-full flex-1 bg-[#f9f9fb] pt-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 md:px-8">
          <div className="flex flex-col">
            <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <h1 className="text-[26px] font-bold tracking-tight text-[#1a1c1d] sm:text-[32px]">
                  Dashboard de Gestão Executiva
                </h1>
                <p className="mt-1 text-[13px] text-[#58413f]">
                  Acompanhamento consolidado de vendas, despesas, margem e satisfação do cliente.
                </p>
              </div>

              <div className="dash-no-print flex items-center gap-1 self-start rounded-xl bg-[#f3f3f5] p-1.5 shadow-sm lg:self-auto">
                {PERIODS.map((period, index) => (
                  <button
                    className={`rounded-lg px-4 py-2 text-[11.5px] font-semibold transition-all ${
                      activePeriod === index
                        ? 'bg-[#620006] text-white shadow-sm'
                        : 'text-[#58413f] hover:bg-[#eeeef0] hover:text-[#1a1c1d]'
                    }`}
                    key={period}
                    onClick={() => setActivePeriod(index)}
                    type="button"
                  >
                    {period}
                  </button>
                ))}
                <div className="mx-1 h-6 w-px bg-[#e2e2e4]" />
                <button
                  className="rounded-lg p-2 text-[#58413f] transition-all hover:bg-[#eeeef0] hover:text-[#1a1c1d]"
                  onClick={() => onFlash?.('Relatório gerencial preparado para exportação.', 'info')}
                  title="Exportar Relatório Gerencial"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">download</span>
                </button>
              </div>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {METRICS.map((metric) => (
                <div
                  className="group relative overflow-hidden rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                  key={metric.label}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#58413f]">
                        {metric.label}
                      </span>
                      <div className="mt-2 flex items-baseline gap-0">
                        <span className={`text-[24px] font-bold ${metric.valueClass}`}>
                          {metric.value}
                        </span>
                        {metric.cents ? (
                          <span className={`text-[12px] font-medium ${metric.centsClass}`}>
                            {metric.cents}
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg text-[#620006] transition-colors group-hover:bg-[#620006] group-hover:text-white ${metric.iconBg}`}
                    >
                      <span className="material-symbols-outlined text-[22px]">{metric.icon}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-lg bg-[#f3f3f5]/70 px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-[#58413f]">{metric.metaLabel}</span>
                      <span className="text-[11.5px] font-semibold text-[#1a1c1d]">
                        {metric.metaValue}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#004f1f]/15 px-2 py-0.5 text-[10px] font-semibold text-[#004f1f]">
                      <span className="material-symbols-outlined text-[13px]">
                        {metric.changeIcon}
                      </span>
                      {metric.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="flex flex-col gap-6 lg:col-span-7">
                <div className={CARD_CLASS}>
                  <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#58413f]">
                        Performance Orçamentária
                      </span>
                      <h2 className="text-[20px] font-semibold text-[#1a1c1d]">
                        Realizado vs Meta Mensal
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#004f1f]/10 px-3 py-1.5 text-[11px] font-semibold text-[#004f1f] sm:self-auto">
                      <span className="material-symbols-outlined text-[18px]">verified</span>
                      Resultado no Alvo: Excelente
                    </span>
                  </div>

                  <div className="space-y-6">
                    {PERFORMANCE.map((item) => (
                      <div key={item.title}>
                        <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                          <span className="text-[15px] font-semibold text-[#1a1c1d]">
                            {item.title}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[13px] font-bold text-[#15803d]">{item.value}</span>
                            <span className="text-[11px] text-[#58413f]">{item.reference}</span>
                            <span className="ml-1 inline-flex items-center gap-0.5 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[10px] font-semibold text-[#15803d]">
                              <span className="material-symbols-outlined text-[13px]">
                                {item.badgeIcon}
                              </span>
                              {item.badge}
                            </span>
                          </div>
                        </div>
                        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#dcfce7]">
                          <div className="dash-progress-fill" style={{ width: item.width }} />
                        </div>
                        <div className="mt-1.5 flex flex-col justify-between gap-1 text-[10.5px] text-[#58413f] sm:flex-row sm:items-center">
                          <span>{item.footerLeft}</span>
                          <span className="flex items-center gap-1 font-semibold text-[#15803d]">
                            <span className="material-symbols-outlined text-[14px]">
                              {item.footerIcon}
                            </span>
                            {item.footerRight}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={CARD_CLASS}>
                  <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#58413f]">
                        Histórico Gerencial
                      </span>
                      <h2 className="text-[20px] font-semibold text-[#1a1c1d]">
                        Fluxo de Caixa Anual (Jan - Dez)
                      </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#dcfce7] px-2.5 py-1 text-[10px] font-semibold text-[#15803d]">
                        <span className="material-symbols-outlined text-[14px]">trending_up</span>
                        Pico Sazonal: <strong>Julho (+18,4%)</strong>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#fee2e2] px-2.5 py-1 text-[10px] font-semibold text-[#dc2626]">
                        <span className="material-symbols-outlined text-[14px]">warning</span>
                        Atenção: <strong>Nov (Prejuízo)</strong>
                      </span>
                    </div>
                  </div>

                  <div className="relative w-full pt-4">
                    <div className="h-56 w-full">
                      <svg
                        className="h-full w-full overflow-visible"
                        preserveAspectRatio="none"
                        viewBox="0 0 650 180"
                      >
                        <defs>
                          <linearGradient id="positiveFlowGradient" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#15803d" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#15803d" stopOpacity="0.02" />
                          </linearGradient>
                          <linearGradient id="negativeFlowGradient" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.05" />
                            <stop offset="100%" stopColor="#dc2626" stopOpacity="0.35" />
                          </linearGradient>
                        </defs>

                        <line
                          stroke="#eeeef0"
                          strokeDasharray="4 4"
                          strokeWidth="1"
                          x1="0"
                          x2="650"
                          y1="30"
                          y2="30"
                        />
                        <line
                          stroke="#eeeef0"
                          strokeDasharray="4 4"
                          strokeWidth="1"
                          x1="0"
                          x2="650"
                          y1="75"
                          y2="75"
                        />
                        <line
                          stroke="#94a3b8"
                          strokeDasharray="3 3"
                          strokeWidth="1.5"
                          x1="0"
                          x2="650"
                          y1="130"
                          y2="130"
                        />
                        <text
                          fill="#64748b"
                          fontFamily="Plus Jakarta Sans"
                          fontSize="10"
                          fontWeight="600"
                          x="6"
                          y="126"
                        >
                          Linha Base: R$ 0,00
                        </text>

                        <path
                          d="M 0,130 L 0,110 C 50,105 70,95 110,96 C 150,97 170,82 220,74 C 270,66 300,55 340,24 C 380,48 410,60 460,65 C 510,70 540,95 565,130 Z"
                          fill="url(#positiveFlowGradient)"
                        />
                        <path
                          d="M 565,130 C 580,150 592,165 605,160 C 618,155 628,142 635,130 Z"
                          fill="url(#negativeFlowGradient)"
                        />
                        <path
                          d="M 635,130 C 640,122 645,115 650,112 L 650,130 Z"
                          fill="url(#positiveFlowGradient)"
                        />

                        <path
                          d="M 0,110 C 50,105 70,95 110,96 C 150,97 170,82 220,74 C 270,66 300,55 340,24 C 380,48 410,60 460,65 C 510,70 540,95 565,130"
                          fill="none"
                          stroke="#15803d"
                          strokeLinecap="round"
                          strokeWidth="3.5"
                        />
                        <path
                          d="M 565,130 C 580,150 592,165 605,160 C 618,155 628,142 635,130"
                          fill="none"
                          stroke="#dc2626"
                          strokeLinecap="round"
                          strokeWidth="3.5"
                        />
                        <path
                          d="M 635,130 C 640,122 645,115 650,112"
                          fill="none"
                          stroke="#15803d"
                          strokeLinecap="round"
                          strokeWidth="3.5"
                        />

                        <circle cx="340" cy="24" fill="#15803d" r="5.5" />
                        <circle cx="340" cy="24" fill="#15803d" opacity="0.25" r="10" />
                        <rect fill="#15803d" height="16" rx="4" width="60" x="310" y="2" />
                        <text
                          fill="#ffffff"
                          fontFamily="Plus Jakarta Sans"
                          fontSize="9"
                          fontWeight="700"
                          textAnchor="middle"
                          x="340"
                          y="13"
                        >
                          +R$ 24,8k
                        </text>

                        <circle cx="605" cy="160" fill="#dc2626" r="5.5" />
                        <circle cx="605" cy="160" fill="#dc2626" opacity="0.25" r="10" />
                        <rect fill="#dc2626" height="14" rx="3" width="62" x="574" y="166" />
                        <text
                          fill="#ffffff"
                          fontFamily="Plus Jakarta Sans"
                          fontSize="8.5"
                          fontWeight="700"
                          textAnchor="middle"
                          x="605"
                          y="176"
                        >
                          -R$ 1.500
                        </text>
                      </svg>
                    </div>

                    <div className="grid grid-cols-12 pt-2 text-center text-[10px] text-[#58413f]">
                      {MONTHS.map((month) => (
                        <span
                          className={
                            month === 'Jul'
                              ? 'font-bold text-[#15803d]'
                              : month === 'Nov'
                                ? 'font-bold text-[#dc2626]'
                                : ''
                          }
                          key={month}
                        >
                          {month}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 lg:col-span-5">
                <div className={CARD_CLASS}>
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#58413f]">
                        Desempenho do Cardápio
                      </span>
                      <h2 className="text-[20px] font-semibold text-[#1a1c1d]">
                        Pratos Mais Vendidos
                      </h2>
                    </div>
                    <span className="rounded-md bg-[#f3f3f5] px-2.5 py-1 text-[10px] text-[#58413f]">
                      Top Ranking
                    </span>
                  </div>

                  <div className="space-y-4">
                    {DISHES.map((dish) => (
                      <div
                        className="flex items-center justify-between gap-4 rounded-xl bg-[#f3f3f5] p-4 transition-colors hover:bg-[#eeeef0]"
                        key={dish.title}
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <div
                            className={`dash-rank-badge ${dish.badgeClass} text-[14px]`}
                          >
                            {dish.rank}
                          </div>
                          <div className="min-w-0">
                            <h3 className="truncate text-[14px] font-semibold text-[#1a1c1d]">
                              {dish.title}
                            </h3>
                            <p className="truncate text-[11px] text-[#58413f]">
                              {dish.description}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <span
                            className={`text-[20px] font-bold ${
                              dish.highlight ? 'text-[#620006]' : 'text-[#1a1c1d]'
                            }`}
                          >
                            {dish.orders}
                          </span>
                          <span className="block text-[10px] text-[#58413f]">pedidos</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#eeeef0] pt-4 text-[#58413f]">
                    <span className="text-[11px]">
                      Ticket Médio por Mesa:{' '}
                      <strong className="text-[#1a1c1d]">R$ 214,50</strong>
                    </span>
                  </div>
                </div>

                <div className={CARD_CLASS}>
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#58413f]">
                        Experiência do Salão
                      </span>
                      <h2 className="text-[20px] font-semibold text-[#1a1c1d]">
                        Satisfação do Cliente (NPS Ativo)
                      </h2>
                    </div>
                  </div>

                  <div className="mb-5 grid grid-cols-2 gap-4 rounded-xl bg-[#f3f3f5] p-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#58413f]">Média Comida &amp; Sabor</span>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-[24px] font-bold text-[#1a1c1d]">4.8</span>
                        <span className="text-[11px] text-[#58413f]">/ 5.0</span>
                      </div>
                      <div className="mt-1">
                        <Stars rating={4.8} />
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#58413f]">Média Atendimento Salão</span>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-[24px] font-bold text-[#1a1c1d]">4.6</span>
                        <span className="text-[11px] text-[#58413f]">/ 5.0</span>
                      </div>
                      <div className="mt-1">
                        <Stars rating={4.6} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {FEEDBACKS.map((feedback) => (
                      <div
                        className="flex flex-col gap-2 rounded-xl bg-[#f3f3f5]/70 p-4"
                        key={feedback.table}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full bg-[#620006]" />
                            <span className="text-[11px] font-semibold text-[#1a1c1d]">
                              {feedback.table}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Stars rating={feedback.rating} size={16} />
                            <span className="ml-1 text-[10px] text-[#58413f]">
                              {feedback.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] italic text-[#1a1c1d]">{feedback.comment}</p>
                        <span className="text-[10px] text-[#58413f]">{feedback.footer}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="dash-no-print mt-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-[#f3f3f5] p-4 sm:flex-row">
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#004f1f]/15 text-[#004f1f]">
                  <span className="material-symbols-outlined text-[20px]">sync</span>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#1a1c1d]">
                    Base de dados sincronizada com o KDS da Cozinha
                  </p>
                  <p className="text-[10.5px] text-[#58413f]">
                    Último fechamento do caixa {lastUpdated} • 0 divergências operacionais registradas
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="rounded-lg bg-white px-4 py-2 text-[11px] font-semibold text-[#1a1c1d] shadow-sm transition-all hover:bg-[#eeeef0]"
                  onClick={handleRefresh}
                  type="button"
                >
                  Atualizar Painel
                </button>
                <button
                  className="rounded-lg bg-[#620006] px-4 py-2 text-[11px] font-semibold text-white shadow-sm transition-all hover:bg-[#841818]"
                  onClick={() => window.print()}
                  type="button"
                >
                  Imprimir Relatório Sintético
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full bg-[#f3f3f5] shadow-[0_-1px_6px_rgba(0,0,0,0.02)]">
        <div className="mx-auto flex h-12 w-full max-w-[1440px] items-center justify-between px-4 text-[10.5px] text-[#58413f] md:px-8">
          <span>© 2026 Desenrola Bar &amp; Restaurante. Todos os direitos reservados.</span>
          <span className="hidden sm:inline">Ambiente Seguro &amp; Auditado • v2.8.4</span>
        </div>
      </footer>
    </div>
  );
}
