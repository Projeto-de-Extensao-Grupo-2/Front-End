import { useState, useEffect, useCallback } from 'react';
import { HomePage } from './pages/HomePage';
import { LocalizacaoPage } from './pages/LocalizacaoPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardExecutivaPage } from './pages/DashboardExecutivaPage';
import { Toast } from './components/Toast';
import { getSession, isGerencia, logout } from './lib/auth';

const PAGE_HASH = {
  home: '#',
  localizacao: '#localizacao',
  login: '#login',
  dashboard: '#dashboard',
};

const ROUTE_HASHES = new Set(Object.values(PAGE_HASH));

function pageFromHash() {
  switch (window.location.hash) {
    case '#localizacao':
      return 'localizacao';
    case '#login':
      return 'login';
    case '#dashboard':
      return 'dashboard';
    default:
      return 'home';
  }
}

export function App() {
  const [currentPage, setCurrentPage] = useState(pageFromHash);
  const [session, setSession] = useState(() => getSession());
  const [flash, setFlash] = useState(null);

  const showFlash = useCallback((message, tone = 'success') => {
    setFlash({
      message,
      tone,
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    });
  }, []);

  useEffect(() => {
    if (!flash) return undefined;

    const timer = setTimeout(() => setFlash(null), 6000);
    return () => clearTimeout(timer);
  }, [flash]);

  const navigate = useCallback((page, sectionId = null) => {
    const nextPage = PAGE_HASH[page] ? page : 'home';

    setCurrentPage(nextPage);
    window.history.pushState(null, '', PAGE_HASH[nextPage]);

    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    const handleRouteChange = () => {
      const hash = window.location.hash;
      const routeHash = hash || '#';

      setCurrentPage(pageFromHash());

      // Âncoras internas (ex.: #cardapio) continuam rolando para a seção.
      if (!ROUTE_HASHES.has(routeHash)) return;

      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  useEffect(() => {
    if (currentPage !== 'dashboard') return undefined;

    const activeSession = getSession();

    const timer = setTimeout(() => {
      if (!activeSession) {
        showFlash(
          'Faça login com um perfil Administrador (Gerência) para acessar a Dashboard Executiva.',
          'info'
        );
        setCurrentPage('login');
        window.history.replaceState(null, '', '#login');
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      if (!isGerencia(activeSession)) {
        setSession(activeSession);
        showFlash(
          `Acesso restrito: o perfil ${
            activeSession.cargoLabel || activeSession.cargo
          } não possui permissão para a Dashboard Executiva.`,
          'error'
        );
        setCurrentPage('home');
        window.history.replaceState(null, '', '#');
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [currentPage, showFlash]);

  const handleAuthenticated = useCallback(
    (user, mode = 'login') => {
      setSession(user);

      const firstName = user.nome?.split(' ')[0] || 'equipe';
      const action = mode === 'register' ? 'Cadastro concluído' : 'Login realizado';

      if (isGerencia(user)) {
        showFlash(`${action} com sucesso. Bem-vindo(a), ${firstName}!`, 'success');
        navigate('dashboard');
        return;
      }

      showFlash(
        `${action} com sucesso. Seu perfil ${
          user.cargoLabel || user.cargo
        } não possui acesso à Dashboard Executiva.`,
        'success'
      );
      navigate('home');
    },
    [navigate, showFlash]
  );

  const handleLogout = useCallback(async () => {
    await logout();
    setSession(null);
    showFlash('Sessão encerrada com segurança.', 'info');
    navigate('login');
  }, [navigate, showFlash]);

  const dashboardAllowed = Boolean(session && isGerencia(session));

  let content;

  if (currentPage === 'login') {
    content = <AuthPage onAuthenticated={handleAuthenticated} onNavigate={navigate} />;
  } else if (currentPage === 'dashboard') {
    if (dashboardAllowed) {
      content = (
        <DashboardExecutivaPage
          onFlash={showFlash}
          onLogout={handleLogout}
          onNavigate={navigate}
          session={session}
        />
      );
    } else if (!session) {
      content = <AuthPage onAuthenticated={handleAuthenticated} onNavigate={navigate} />;
    } else {
      content = <HomePage onNavigate={navigate} />;
    }
  } else if (currentPage === 'localizacao') {
    content = <LocalizacaoPage onNavigate={navigate} />;
  } else {
    content = <HomePage onNavigate={navigate} />;
  }

  return (
    <>
      {content}
      <Toast flash={flash} onClose={() => setFlash(null)} />
    </>
  );
}

export default App;
