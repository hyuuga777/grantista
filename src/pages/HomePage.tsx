import { ArrowRight } from 'lucide-react';
import {
  BRAND_IMAGES,
  CARE_VALUES,
  PRODUCTS,
  type NavigationIntent,
} from '../data/grantista';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (intent: NavigationIntent) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* 1. Hero */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <p className="font-label text-label-md text-secondary tracking-wider">
              Café para acompanhar o seu tempo
            </p>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Seu ritual começa aqui.
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Cafés escolhidos para transformar pequenos momentos em pausas que fazem sentido.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'produtos', category: 'todos' })}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-tertiary text-on-tertiary px-gutter-lg py-gutter-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-tertiary-container hover:text-on-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Conheça nossos produtos
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'sobre' })}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full border border-primary bg-surface-container-lowest text-primary px-gutter-lg py-gutter-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Sobre a Grantista
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-sm">
              <SafeImage
                src={BRAND_IMAGES.heroRitual}
                alt="Xícara artesanal de café passado sobre mesa de pedra e madeira sob luz natural da manhã, ao lado de grãos torrados e embalagem em tom creme"
                fallbackLabel="Ritual Grantista"
                className="w-full aspect-[16/10] object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Apresentação curta da Grantista */}
      <section className="border-y border-outline-variant bg-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
            <div className="md:col-span-4">
              <span className="font-label text-label-md text-secondary tracking-wider">
                A marca
              </span>
            </div>
            <div className="md:col-span-8 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Café pensado com calma, para fazer parte do seu dia.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                A Grantista nasce do desejo de aproximar o cuidado no preparo da simplicidade de uma
                boa pausa. Sem pressa e sem excessos, selecionamos cafés para quem valoriza aroma,
                presença e conforto em cada xícara.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Produtos em destaque */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-secondary tracking-wider">
              Vitrine editorial
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Escolhas para o seu preparo
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'produtos', category: 'todos' })}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-vermelho-texto hover:text-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              onClick={() => onNavigate({ page: 'produtos', category: product.category })}
              className="group h-full flex flex-col justify-between rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden cursor-pointer transition-all duration-state-change ease-state-change hover:border-primary hover:-translate-y-0.5"
            >
              <div className="p-gutter-sm pb-0">
                <SafeImage
                  src={product.imageUrl}
                  alt={product.imageAltHome}
                  fallbackLabel={product.name}
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-xs border-b border-outline-variant pb-gutter-xs text-label-sm font-label">
                    <span className="text-secondary">{product.categoryLabel}</span>
                    <span aria-hidden="true" className="text-outline">
                      ·
                    </span>
                    <span className="text-on-surface-variant text-right">
                      {product.formatLabelHome}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {product.name}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {product.descriptionHome}
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ page: 'produtos', category: product.category });
                    }}
                    className="font-label text-label-md text-vermelho-texto group-hover:text-primary cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                  >
                    Ver produto
                  </button>
                  <ArrowRight
                    className="h-4 w-4 text-vermelho-texto group-hover:text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Bloco sobre cuidado e qualidade */}
      <section className="border-y border-outline-variant bg-surface-container-low">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-sm">
                <SafeImage
                  src={BRAND_IMAGES.sobrePreparo}
                  alt="Mãos servindo água quente em coador de cerâmica sobre bancada de madeira em luz natural"
                  fallbackLabel="Cuidado e preparo"
                  className="w-full aspect-[4/3] object-cover rounded-md"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md text-secondary tracking-wider">
                Cuidado e qualidade
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Do respeito à origem ao tempo da xícara.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                Acreditamos em um café tratado com atenção em cada etapa. Da seleção cuidadosa à
                forma como chega até a sua mesa, cada detalhe existe para preservar o aroma e
                convidar à presença.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
                {CARE_VALUES.map((item) => (
                  <article
                    key={item.title}
                    className="flex flex-col rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md gap-gutter-xs"
                  >
                    <header className="border-b border-outline-variant pb-gutter-xs">
                      <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                    </header>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frase de marca em destaque */}
      <section className="max-w-4xl mx-auto px-gutter-lg md:px-gutter-xl py-section-lg text-center">
        <blockquote className="flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-sm text-secondary tracking-widest">
            Grantista
          </span>
          <p className="font-display italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            “Um bom café não acelera o dia — ele devolve o tempo para você.”
          </p>
        </blockquote>
      </section>

      {/* 6. Chamada final para contato */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl pb-section-lg">
        <div className="rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface p-gutter-xl md:p-section-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-vermelho-texto tracking-wider">
              Atendimento próximo
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Quer conhecer melhor nossos cafés?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Converse com a nossa equipe para tirar dúvidas, solicitar informações sobre o catálogo
              ou fazer um pedido.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contato' })}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-tertiary text-on-tertiary px-gutter-lg py-gutter-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-tertiary-container hover:text-on-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Falar com a Grantista
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
