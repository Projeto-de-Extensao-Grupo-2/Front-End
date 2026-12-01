import React from 'react';

export function LocationHeader({ isSpeaking, onToggleSpeech, onNavigate }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-loc-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-4 bg-transparent border-0 cursor-pointer text-left p-0"
          type="button"
        >
          <img
            alt="Desenrola Bar & Restaurante"
            className="h-12 w-auto object-contain rounded-full"
            src="https://lh3.googleusercontent.com/aida/ALJJyrDTjlc6qCWCXdaG8-kh-l0eFbjd043nCtr-oWSMCJcznMilQYl_UjofO5DKJcuVziGcQGTGdg6GyPuyf5Egbp4EvcufZoiqL5QKGuY-K7f_7fzK20biikUp9Z-2-cCAP25FgBfupPNI7ow8_23SgE1WEJHNU-u1BN9Zk8D7o3NvtDCzldhbq9svshEZ94Tfb3Jbo14XkBiJh4JS2h9f3B1qe9XEMLt_KuSp3fDXe51zHg"
          />
          <div className="flex flex-col">
            <span className="text-[16px] font-semibold text-loc-primary tracking-tight leading-tight">
              DESENROLA
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-loc-on-surface-variant">
              Bar &amp; Restaurante • Mooca
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-6">
          <button
            className="text-[14px] font-semibold text-loc-on-surface-variant hover:text-loc-on-surface transition-colors bg-transparent border-0 cursor-pointer p-0"
            onClick={() => onNavigate('home')}
            type="button"
          >
            O Bar
          </button>
          <button
            className="text-[14px] font-semibold text-loc-on-surface-variant hover:text-loc-on-surface transition-colors bg-transparent border-0 cursor-pointer p-0"
            onClick={() => onNavigate('home', 'cardapio')}
            type="button"
          >
            Cardápio Digital
          </button>
          <span className="text-[14px] font-bold bg-loc-primary-container text-loc-on-primary rounded-lg px-3 py-1.5">
            Localização
          </span>
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Opções de acessibilidade"
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isSpeaking
                ? 'bg-loc-primary text-loc-on-primary'
                : 'bg-loc-surface-container text-loc-on-surface hover:bg-loc-surface-high'
            }`}
            onClick={onToggleSpeech}
            title="Acessibilidade e Leitura por Voz"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isSpeaking ? 'pause' : 'volume_up'}
            </span>
          </button>

          <button
            className="hidden sm:inline-flex items-center justify-center h-10 px-4 rounded-lg bg-loc-primary-container text-loc-on-primary text-[14px] font-semibold hover:bg-loc-primary transition-colors shadow-sm cursor-pointer border-0"
            onClick={() => onNavigate('home', 'cardapio')}
            type="button"
          >
            Ver Cardápio
          </button>

          <div className="w-8 h-8 rounded-full bg-loc-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-loc-on-primary text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  );
}
