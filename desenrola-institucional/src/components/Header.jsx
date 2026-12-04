import { useState } from 'react';

const FALLBACK_LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="30" fill="#1c1d20" stroke="#aa3430" stroke-width="2"/>
      <text x="32" y="39" text-anchor="middle" fill="#fbbf24" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700">D</text>
    </svg>`
  );

const PRIMARY_LOGO_URL = '/logo_desenrola.png'
  

export function Header({ isSpeaking, onToggleSpeech, onNavigate, activePage = 'home' }) {
  const [imgSrc, setImgSrc] = useState(PRIMARY_LOGO_URL);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0b0c0e]/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-300">
      <div className="h-20 max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <button
          className="flex items-center gap-3 group bg-transparent border-0 cursor-pointer text-left p-0"
          onClick={() => onNavigate('home')}
          type="button"
        >
          <div className="h-10 w-auto flex items-center justify-center overflow-hidden shrink-0">
            <img
              alt="Desenrola Bar & Restaurante"
              className="h-full w-full object-cover block scale-125 transition-transform"
              onError={() => {
                if (imgSrc !== FALLBACK_LOGO) {
                  setImgSrc(FALLBACK_LOGO);
                }
              }}
              src={imgSrc}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-bold tracking-[0.22em] text-white uppercase leading-none">
              Desenrola
            </span>
            <span className="text-[10px] tracking-[0.35em] text-white/50 uppercase mt-1">
              Bar &amp; Restaurante
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          <button
            className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide bg-transparent border-0 cursor-pointer p-0"
            onClick={() => onNavigate('home', 'experiencia')}
            type="button"
          >
            O Bar
          </button>
          <button
            className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide bg-transparent border-0 cursor-pointer p-0"
            onClick={() => onNavigate('home', 'cardapio')}
            type="button"
          >
            Cardápio Digital
          </button>
          <button
            className={`text-sm font-medium transition-colors tracking-wide bg-transparent border-0 cursor-pointer p-0 ${
              activePage === 'localizacao' ? 'text-amber-400 font-semibold' : 'text-white/80 hover:text-white'
            }`}
            onClick={() => onNavigate('localizacao')}
            type="button"
          >
            Localização
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            aria-label="Acessibilidade com recurso de áudio e narração"
            className={`h-10 px-3 flex items-center gap-2 rounded-full border backdrop-blur-md transition-all duration-200 cursor-pointer ${
              isSpeaking
                ? 'bg-red-800 border-red-500 text-white'
                : 'border-white/15 hover:bg-white/15 bg-white/5 text-white/90'
            }`}
            onClick={onToggleSpeech}
            title="Ouvir apresentação da casa"
            type="button"
          >
            <span className="material-symbols-outlined text-[19px]">
              {isSpeaking ? 'pause' : 'volume_up'}
            </span>
            <span className="hidden sm:inline text-xs font-medium tracking-wide">
              {isSpeaking ? 'Pausar' : 'Áudio'}
            </span>
          </button>

          <button
            aria-label="Acessar o Portal da Equipe"
            className="h-10 px-3 flex items-center gap-2 rounded-full border border-white/15 bg-white/5 text-white/90 backdrop-blur-md transition-all duration-200 hover:bg-white/15 cursor-pointer"
            onClick={() => onNavigate('login')}
            title="Portal da Equipe"
            type="button"
          >
            <span className="material-symbols-outlined text-[19px]">login</span>
            <span className="hidden sm:inline text-xs font-medium tracking-wide">Portal</span>
          </button>

          <button
            className="h-10 px-5 hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#841818] to-[#aa3430] hover:brightness-110 text-white text-xs font-semibold tracking-wider uppercase shadow-lg shadow-red-950/40 transition-all border border-red-500/20 cursor-pointer"
            onClick={() => onNavigate('home', 'cardapio')}
            type="button"
          >
            Ver Cardápio
          </button>
        </div>
      </div>
    </header>
  );
}
