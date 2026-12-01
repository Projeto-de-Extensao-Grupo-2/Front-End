import React, { useState, useEffect, useCallback } from 'react';
import { HomePage } from './pages/HomePage';
import { LocalizacaoPage } from './pages/LocalizacaoPage';

export function App() {
  const [currentPage, setCurrentPage] = useState(() =>
    window.location.hash === '#localizacao' ? 'localizacao' : 'home'
  );

  const navigate = useCallback((page, sectionId = null) => {
    setCurrentPage(page);
    window.history.pushState(null, '', page === 'localizacao' ? '#localizacao' : '#');

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash === '#localizacao' ? 'localizacao' : 'home');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handleHashChange);
    return () => window.removeEventListener('popstate', handleHashChange);
  }, []);

  if (currentPage === 'localizacao') {
    return <LocalizacaoPage onNavigate={navigate} />;
  }

  return <HomePage onNavigate={navigate} />;
}

export default App;
