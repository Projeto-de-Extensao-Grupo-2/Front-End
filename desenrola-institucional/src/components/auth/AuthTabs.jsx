const TABS = [
  { id: 'login', label: 'Entrar' },
  { id: 'register', label: 'Criar cadastro' },
];

export function AuthTabs({ activeTab, onChange }) {
  return (
    <div
      aria-label="Acesso ao portal da equipe"
      className="grid grid-cols-2 gap-1 rounded-full bg-[#f2f0f1] p-1"
      role="tablist"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            aria-controls={`panel-${tab.id}`}
            aria-selected={isActive}
            className={`h-10 rounded-full text-[12px] font-semibold transition-all duration-200 sm:h-[34px] sm:text-[11.5px] ${
              isActive
                ? 'bg-[#7a1212] text-white shadow-[0_4px_12px_rgba(122,18,18,0.24)]'
                : 'text-[#4b4646] hover:bg-white/60 hover:text-[#1f1c1c]'
            }`}
            id={`tab-${tab.id}`}
            key={tab.id}
            onClick={() => onChange(tab.id)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
