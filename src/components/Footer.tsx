import { NAV_ITEMS, SOCIAL_LINKS, type NavigationIntent } from '../data/grantista';

interface FooterProps {
  onNavigate: (intent: NavigationIntent) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline-variant">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-display text-headline-sm text-on-surface">Grantista</span>
            <p className="font-body text-body-sm text-on-surface-variant max-w-prose">
              Café para acompanhar o seu tempo. Marca brasileira dedicada ao cuidado, ao aroma e às
              boas pausas do dia.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Navegação
            </span>
            <ul className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: item.id })}
                    className="font-body text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Canais
            </span>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                >
                  Instagram (@grantista)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contato' })}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                >
                  WhatsApp (canal configurável)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contato' })}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                >
                  E-mail (canal configurável)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-on-surface-variant">
            © Grantista. Todos os direitos reservados.
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Brasil — Feito para pausas reais.
          </p>
        </div>
      </div>
    </footer>
  );
}
