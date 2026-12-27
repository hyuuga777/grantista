import { BRAND_IMAGES, EDITORIAL_SPECS, type NavigationIntent } from '../data/grantista';
import { SafeImage } from '../components/SafeImage';

interface SobrePageProps {
  onNavigate: (intent: NavigationIntent) => void;
}

export function SobrePage({ onNavigate }: SobrePageProps) {
  return (
    <>
      {/* Abertura editorial Sobre */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-secondary tracking-wider">
              Sobre a Grantista
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Café com intenção, do grão ao momento.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              A Grantista existe para quem entende o café como parte dos momentos bons do dia — uma
              pausa honesta entre uma tarefa e outra, ou um encontro sem pressa à mesa.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-sm">
              <SafeImage
                src={BRAND_IMAGES.sobrePreparo}
                alt="Preparo manual de café em coador de cerâmica sob luz natural"
                fallbackLabel="Sobre a Grantista"
                className="w-full aspect-[4/3] object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Narrativa humana e direta */}
      <section className="border-y border-outline-variant bg-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
            <div className="md:col-span-4">
              <h2 className="font-headline text-headline-md text-on-surface text-balance">
                O que guia as nossas escolhas
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-col gap-gutter-lg max-w-prose">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Acreditamos que um bom café começa no cuidado com quem seleciona e acompanha cada
                etapa, sem precisar de discursos complicados. Nosso foco é oferecer cafés bem
                cuidados, com aroma presente e sabor acolhedor.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Valorizamos o preparo como um gesto simples de presença: aquecer a água, sentir o
                cheiro do pó recém-aberto e reservar alguns minutos para aproveitar a xícara com
                calma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blocos prontos para dados futuros (Origem, Torra, Perfil sensorial) */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl max-w-prose">
          <span className="font-label text-label-md text-secondary tracking-wider">
            Ficha editorial
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Transparência em cada detalhe
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            À medida que novos lotes e informações comerciais são confirmados, cada café recebe sua
            ficha clara com os dados essenciais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {EDITORIAL_SPECS.map((spec) => (
            <article
              key={spec.title}
              className="h-full flex flex-col rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg gap-gutter-md"
            >
              <header className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                <span className="font-label text-label-sm text-secondary tracking-wider">
                  {spec.kicker}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">{spec.title}</h3>
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {spec.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-gutter-xl flex flex-wrap items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'produtos', category: 'todos' })}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-tertiary text-on-tertiary px-gutter-lg py-gutter-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-tertiary-container hover:text-on-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Conheça nossos produtos
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'contato' })}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full border border-primary bg-surface-container-lowest text-primary px-gutter-lg py-gutter-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Entrar em contato
          </button>
        </div>
      </section>
    </>
  );
}
