import React from 'react';

export function LocationFooter({ onToggleSpeech }) {
  return (
    <footer className="w-full bg-[#08090a] border-t border-white/10 mt-12 text-white/60 text-xs">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-400 text-[24px]">local_bar</span>
            <span className="text-[16px] font-semibold text-white tracking-wider uppercase">
              Desenrola Mooca
            </span>
          </div>
          <p className="text-[12px] text-white/55 leading-relaxed">
            Gastronomia de boteco raiz com cortes nobres, chopp artesanal trincando e a atmosfera vibrante da tradicional Mooca.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-white">
            Onde Estamos
          </h3>
          <div className="flex items-start gap-1.5 text-white/60 text-[12px]">
            <span className="material-symbols-outlined text-[18px] text-amber-400 shrink-0 mt-0.5">
              location_on
            </span>
            <span>
              R. Padre Raposo, 424 - Mooca
              <br />
              São Paulo - SP, 03118-000
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-white/60 text-[12px] pt-1">
            <span className="material-symbols-outlined text-[18px] text-amber-400 shrink-0">
              call
            </span>
            <span>(11) 2729-7354</span>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-white">
            Atendimento
          </h3>
          <p className="text-[12px] text-white/60">
            Segunda a Domingo: a partir das 11h30 até o último cliente.
            <br />
            Atendimento por ordem de chegada (sem reservas).
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between text-white/50 text-[12px] border-t border-white/10">
        <p>© 2025 Desenrola Bar &amp; Restaurante. Todos os direitos reservados.</p>
        <div className="flex items-center gap-6 mt-2 sm:mt-0">
          {onToggleSpeech && (
            <button
              className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 text-white/50"
              onClick={onToggleSpeech}
              type="button"
            >
              Acessibilidade / Áudio
            </button>
          )}
          <span className="text-[11px] font-medium">Mooca • Tradição &amp; Brasa</span>
        </div>
      </div>
    </footer>
  );
}
