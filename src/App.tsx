import { useState, useEffect, useCallback } from 'react';
import { Header, type PageRoute } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';

function resolveInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  if (path === '/contact' || path === '/contact-us' || window.location.hash === '#contact') {
    return 'contact';
  }
  return 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(resolveInitialRoute);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolveInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string, serviceTitle?: string) => {
      if (serviceTitle) {
        setPreselectedService(serviceTitle);
      } else if (page === 'home') {
        setPreselectedService(undefined);
      }

      const targetPath = page === 'contact' ? '/contact' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }

      setCurrentPage(page);

      if (page === 'home' && sectionId) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F6] text-[#0F171A]">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="flex-1">
        {currentPage === 'home' ? (
          <HomePage onNavigate={handleNavigate} />
        ) : (
          <ContactPage
            onNavigate={handleNavigate}
            preselectedService={preselectedService}
          />
        )}
      </div>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
