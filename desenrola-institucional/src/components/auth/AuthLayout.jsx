import { AuthBrandPanel } from './AuthBrandPanel';

export function AuthLayout({ children, onNavigate }) {
  return (
    <div className="auth-page flex min-h-[100svh] w-full flex-col overflow-x-hidden lg:flex-row">
      <AuthBrandPanel onNavigate={onNavigate} />

      <section className="relative flex min-w-0 flex-1 flex-col bg-[#f4f3f4]">
        <div className="flex min-w-0 items-center justify-between gap-3 px-5 pt-5 sm:px-8 sm:pt-7">
          <div className="flex items-center gap-2 text-[10.5px] text-[#5f5858]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#8a1a18]" />
            <span>Portal da equipe</span>
          </div>
          <a
            className="shrink-0 text-[10.5px] text-[#6d6666] transition-colors hover:text-[#7a1212]"
            href="mailto:gestao@desenrola.com.br"
          >
            Precisa de ajuda?
          </a>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center px-4 py-6 sm:px-8 sm:py-10">
          <div className="w-full min-w-0 max-w-[400px]">{children}</div>
        </div>
      </section>
    </div>
  );
}
