import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { NavigationIntent, PageRoute, ProductCategory } from './data/grantista';
import { ContatoPage } from './pages/ContatoPage';
import { HomePage } from './pages/HomePage';
import { ProdutosPage } from './pages/ProdutosPage';
import { SobrePage } from './pages/SobrePage';

const PAGE_TITLES: Record<PageRoute, string> = {
  inicio: 'Grantista | Café para acompanhar o seu tempo',
  sobre: 'Sobre a Grantista | Grantista — Café para acompanhar o seu tempo',
  produtos: 'Produtos | Grantista — Café para acompanhar o seu tempo',
  contato: 'Contato | Grantista — Café para acompanhar o seu tempo',
};

function parseHashToRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'sobre' || hash === 'produtos' || hash === 'contato') {
    return hash;
  }
  return 'inicio';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashToRoute());
  const [productCategory, setProductCategory] = useState<ProductCategory>('todos');
  const [contactIntent, setContactIntent] = useState<{
    subject?: string;
    productName?: string;
  }>({});

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const handleNavigate = useCallback((intent: NavigationIntent) => {
    if (intent.category) {
      setProductCategory(intent.category);
    }

    if (intent.page === 'contato' && (intent.subject || intent.productName)) {
      setContactIntent({
        subject: intent.subject,
        productName: intent.productName,
      });
    }

    const nextHash = intent.page === 'inicio' ? '#/' : `#/${intent.page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }

    setCurrentPage(intent.page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConsumeContactIntent = useCallback(() => {
    setContactIntent({});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'inicio' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'sobre' && <SobrePage onNavigate={handleNavigate} />}
        {currentPage === 'produtos' && (
          <ProdutosPage
            activeCategory={productCategory}
            onCategoryChange={setProductCategory}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'contato' && (
          <ContatoPage
            initialSubject={contactIntent.subject}
            initialProductName={contactIntent.productName}
            onConsumeIntent={handleConsumeContactIntent}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
