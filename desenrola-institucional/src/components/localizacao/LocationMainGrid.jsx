import React, { useState } from 'react';

const FULL_ADDRESS = 'Rua Padre Raposo, 424 - Mooca, São Paulo - SP, CEP 03118-000';

export function LocationMainGrid() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(FULL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert('Não foi possível copiar o endereço.');
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="pillar-card p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-widest text-white/50">
                  Ponto de Encontro
                </span>
                <span className="px-2.5 py-1 rounded-full bg-red-950/70 border border-red-500/30 text-amber-400 text-[11px] font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
                  Mooca Tradicional
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[16px] text-white block font-bold">
                  Desenrola Bar &amp; Restaurante
                </span>
                <p className="text-[14px] text-white/85 leading-snug">
                  R. Padre Raposo, 424 - Mooca
                </p>
                <p className="text-[12px] text-white/55">
                  São Paulo - SP • CEP: 03118-000
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  className={`w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer border ${
                    copied
                      ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                      : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                  }`}
                  onClick={handleCopyAddress}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Endereço Copiado!' : 'Copiar Endereço'}</span>
                </button>
              </div>

              <div className="h-px w-full bg-white/10 my-1" />

              <div className="grid grid-cols-2 gap-2">
                <a
                  className="inline-flex items-center justify-center gap-2 h-11 rounded-lg hero-cta-primary text-white text-[14px] font-semibold transition-all shadow-sm"
                  href="https://maps.google.com/?q=R.+Padre+Raposo,+424+-+Mooca,+Sao+Paulo+-+SP"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[20px]">map</span>
                  Google Maps
                </a>
                <a
                  className="inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-white/5 border border-white/15 text-white text-[14px] font-semibold hover:bg-white/10 transition-colors"
                  href="https://waze.com/ul?q=Rua%20Padre%20Raposo%20424%20Mooca"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[20px] text-amber-400">navigation</span>
                  Abrir Waze
                </a>
              </div>

              <div className="pt-2 space-y-2">
                <a
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                  href="tel:1127297354"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-950/60 border border-red-500/30 flex items-center justify-center text-amber-400">
                      <span className="material-symbols-outlined text-[20px]">phone_in_talk</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-white/50 block uppercase">
                        Fale Conosco
                      </span>
                      <span className="text-[16px] text-white font-bold">
                        (11) 2729-7354
                      </span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-white/50 text-[20px]">
                    chevron_right
                  </span>
                </a>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-400 text-[12px] font-semibold">
                    <span className="material-symbols-outlined text-[18px]">info</span>
                    <span>Sem Reservas • Chegue Cedo</span>
                  </div>
                  <p className="text-[12px] text-white/65 leading-relaxed">
                    Trabalhamos exclusivamente por <strong className="text-white">ordem de chegada</strong>. Sugerimos antecipar sua vinda nos finais de semana para garantir as melhores mesas no salão rústico.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-amber-400 text-[20px] mt-0.5">
                    schedule
                  </span>
                  <div className="space-y-0.5">
                    <span className="text-[12px] text-white font-semibold block">
                      Horários da Casa
                    </span>
                    <p className="text-[12px] text-white/65">
                      Segunda a Domingo:{' '}
                      <strong className="text-white">11h30 até o último cliente</strong>.
                      <br />
                      Cozinha e brasa em operação ininterrupta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pillar-card p-4 rounded-2xl flex items-center gap-4">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-white/5 border border-white/10">
              <img
                alt="Churrasqueira a brasa do Desenrola Bar na Mooca"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmVnLyW5sIjOHkW9wnJnKt-a-9ZDvwpm2q6GeggXjAI4y4Fgxj836VWah5zMZz3udh0Kw6TtLxE5he6O3-N92zrE1j2L8zAzXrathWPfYkA-x4NgS9jiKEki14CKuwtFVNcysCb5xiIIaq3mSK5CXPBvJv1aZK0XLXlBD7oDWAREN7hrFMrYBZeARXSQn0hlQmDaBiJS6EBXtuDNrjE_S5EYNgBmhsMrp-BJysPGQz"
              />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-1 text-emerald-400">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span className="text-[11px] font-semibold uppercase">Chopp &amp; Cortes Nobres</span>
              </div>
              <p className="text-[16px] text-white font-bold truncate">Varanda &amp; Brasa</p>
              <p className="text-[12px] text-white/60 line-clamp-2">
                Choperia calibrada, picanha no réchaud e o clima inconfundível do bairro mais italiano de SP.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative w-full h-[440px] md:h-[500px] rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-md flex flex-col">
            <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-2 bg-[#0b0c0e]/90 border border-white/15 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm text-white pointer-events-auto">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] font-semibold tracking-wide">
                  Mooca • Zona Leste SP
                </span>
              </div>
              <a
                className="pointer-events-auto px-3 py-1.5 rounded-lg hero-cta-primary text-white text-[11px] font-semibold shadow transition-all inline-flex items-center gap-1.5"
                href="https://maps.google.com/?daddr=Rua+Padre+Raposo+424+Mooca+SP"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[16px]">near_me</span>
                <span>Como Ir</span>
              </a>
            </div>

            <iframe
              allowFullScreen=""
              className="w-full h-full min-h-[440px] md:min-h-[500px] rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Rua+Padre+Raposo,+424+-+Mooca,+S%C3%A3o+Paulo+-+SP,+03118-000&t=&z=16&ie=UTF8&iwloc=&output=embed"
              title="Mapa de localização Desenrola Bar & Restaurante"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="pillar-card p-4 rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-400 text-[22px] mt-0.5">
                stadium
              </span>
              <div className="space-y-0.5">
                <span className="text-[12px] text-white font-semibold block">
                  Clube Atlético Juventus
                </span>
                <span className="text-[12px] text-white/60">
                  A apenas 4 minutos a pé. Ideal para o pré e pós jogo na Rua Javari.
                </span>
              </div>
            </div>

            <div className="pillar-card p-4 rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-400 text-[22px] mt-0.5">
                local_convenience_store
              </span>
              <div className="space-y-0.5">
                <span className="text-[12px] text-white font-semibold block">
                  Rua da Mooca e Paes de Barros
                </span>
                <span className="text-[12px] text-white/60">
                  Região tranquila, polo gastronômico pulsante com vigilância contínua.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
