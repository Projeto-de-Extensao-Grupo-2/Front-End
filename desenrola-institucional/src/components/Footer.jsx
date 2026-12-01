import React from 'react';

export function Footer({ onToggleSpeech }) {
  return (
    <footer className="w-full bg-[#08090a] border-t border-white/10 py-10 px-6 md:px-12 text-white/50 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
          <span className="text-white font-bold tracking-[0.2em] text-sm uppercase">Desenrola</span>
          <span className="text-white/30">•</span>
          <span>
            R. Padre Raposo, 424 - Mooca, São Paulo - SP, CEP 03118-000 • Tel: (11) 2729-7354
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span>© 2025 Desenrola Bar &amp; Restaurante</span>
          <button
            className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 text-white/50"
            onClick={onToggleSpeech}
            type="button"
          >
            Acessibilidade / Áudio
          </button>
        </div>
      </div>
    </footer>
  );
}
