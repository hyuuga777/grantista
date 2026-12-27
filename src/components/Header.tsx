import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_IMAGES, NAV_ITEMS, type NavigationIntent, type PageRoute } from '../data/grantista';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (intent: NavigationIntent) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate({ page });
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => handleLinkClick('inicio')}
          className="flex items-center gap-gutter-sm rounded-sm cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          aria-label="Grantista — Página inicial"
        >
          <SafeImage
            src={BRAND_IMAGES.logo}
            alt="Logo Grantista"
            className="h-10 w-auto object-contain"
            isLogo
          />
          <span className="font-display text-headline-sm text-on-surface tracking-tight whitespace-nowrap shrink-0">
            Grantista
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-gutter-xl" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive
                    ? 'text-on-surface border-b-2 border-tertiary pb-1'
                    : 'text-on-surface-variant hover:text-on-surface pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-lg"
          aria-label="Navegação móvel"
        >
          <div className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = currentPage === item.id;
              const isLast = idx === NAV_ITEMS.length - 1;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-left font-label text-label-lg py-gutter-xs cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    !isLast ? 'border-b border-outline-variant' : ''
                  } ${isActive ? 'text-vermelho-texto' : 'text-on-surface hover:text-vermelho-texto'}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
