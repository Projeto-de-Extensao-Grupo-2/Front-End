export function Toast({ flash, onClose }) {
  if (!flash) return null;

  const tone = flash.tone || 'success';

  const toneClasses = {
    success: 'border-[#b7dfc1] bg-[#f4fbf6] text-[#166534]',
    error: 'border-[#f0c2bd] bg-[#fdf2f1] text-[#b42318]',
    info: 'border-[#ecd9b8] bg-[#fdf8ee] text-[#8a5a13]',
  };

  const toneIcons = {
    success: 'check_circle',
    error: 'error',
    info: 'info',
  };

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[100] w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
      <div
        className={`pointer-events-auto flex items-start gap-2.5 rounded-xl border px-4 py-3 shadow-[0_18px_45px_-15px_rgba(0,0,0,0.45)] backdrop-blur-md ${
          toneClasses[tone] || toneClasses.success
        }`}
        role={tone === 'error' ? 'alert' : 'status'}
      >
        <span className="material-symbols-outlined mt-px text-[18px]">
          {toneIcons[tone] || toneIcons.success}
        </span>
        <p className="flex-1 text-[11.5px] font-medium leading-relaxed">{flash.message}</p>
        <button
          aria-label="Fechar aviso"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md opacity-60 transition-opacity hover:opacity-100"
          onClick={onClose}
          type="button"
        >
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
    </div>
  );
}
