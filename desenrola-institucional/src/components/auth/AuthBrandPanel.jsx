const BENEFITS = [
  'Escalas e turnos atualizados em tempo real',
  'Registro de ponto direto do celular',
  'Comunicados e avisos da gerência',
];

export function AuthBrandPanel({ onNavigate }) {
  return (
    <aside className="auth-brand-panel flex w-full shrink-0 flex-col lg:w-[47%]">
      <div className="relative z-10 flex h-full w-full flex-col px-6 py-7 sm:px-9 sm:py-9 xl:px-11 xl:py-10">
        <button
          className="flex w-fit items-center gap-3 bg-transparent p-0 text-left"
          onClick={() => onNavigate?.('home')}
          title="Voltar ao site"
          type="button"
        >
          <span className="flex h-11 w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#f4efe6] p-1.5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] sm:h-12 sm:w-[76px]">
            <img
              alt="Logo Desenrola Bar & Restaurante"
              className="h-full w-full object-contain"
              src="/logo_desenrola.png"
            />
          </span>
          <span className="flex flex-col">
            <span className="auth-serif text-[17px] font-semibold leading-[1.05] text-[#f8eee3] sm:text-[19px] xl:text-[20px]">
              Desenrola Bar &amp; Restaurante
            </span>
            <span className="mt-1 text-[7.5px] font-semibold uppercase tracking-[0.28em] text-[#e8c9b3]/85 sm:text-[8px]">
              Bistrô · Cozinha Autoral
            </span>
          </span>
        </button>

        <div className="mt-7 max-w-[330px] lg:my-auto lg:mt-0 lg:pt-12">
          <span className="text-[9.5px] font-bold uppercase tracking-[0.3em] text-[#f0c9b6] sm:text-[10px]">
            Bem-vindo à casa
          </span>
          <h1 className="auth-serif mt-2.5 text-[30px] leading-[1.05] text-white sm:mt-3 sm:text-[38px] xl:text-[42px]">
            O seu turno
            <br />
            <em className="italic">começa aqui.</em>
          </h1>
          <p className="mt-3 text-[12px] leading-relaxed text-[#f3d8cd]/90 sm:mt-5 sm:text-[13px]">
            Escalas, ponto e recados da casa em um só lugar. Entre com seu acesso de
            funcionário para começar o dia.
          </p>

          <ul className="mt-5 hidden space-y-3.5 sm:block lg:mt-7">
            {BENEFITS.map((benefit) => (
              <li className="flex items-center gap-2.5" key={benefit}>
                <span className="flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-[#f8eee3]/15 ring-1 ring-[#f8eee3]/25">
                  <span className="material-symbols-outlined text-[12px] text-[#f8eee3]">
                    check
                  </span>
                </span>
                <span className="text-[11.5px] font-medium text-[#f8e9df]/90">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="auth-quote-card mt-8 hidden rounded-xl p-5 lg:block">
          <p className="auth-serif text-[13px] italic leading-relaxed text-[#f6ded2]">
            “Servir bem é lembrar que cada detalhe chega à mesa antes do prato.”
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[13px] font-bold text-[#f6ded2]">
              R
            </span>
            <span className="flex flex-col">
              <span className="text-[12px] font-semibold text-white">Regiane</span>
              <span className="text-[10px] text-[#e9c9bd]">Chef executiva</span>
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
