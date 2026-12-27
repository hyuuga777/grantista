import {
  CATEGORY_FILTERS,
  PRODUCTS,
  type NavigationIntent,
  type ProductCategory,
} from '../data/grantista';
import { SafeImage } from '../components/SafeImage';

interface ProdutosPageProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  onNavigate: (intent: NavigationIntent) => void;
}

export function ProdutosPage({
  activeCategory,
  onCategoryChange,
  onNavigate,
}: ProdutosPageProps) {
  const filteredProducts =
    activeCategory === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <>
      {/* Cabeçalho da vitrine */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl pt-section-sm md:pt-section-lg pb-gutter-xl">
        <div className="flex flex-col gap-gutter-md max-w-prose">
          <span className="font-label text-label-md text-secondary tracking-wider">Catálogo</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Nossos cafés e escolhas para o seu ritual.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Vitrine organizada em formato de rótulos editoriais. Os campos de origem, perfil
            sensorial, peso e disponibilidade ficam prontos para receber as informações definitivas
            de cada lote.
          </p>
        </div>

        {/* Filtros por categoria */}
        <div
          className="mt-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filtrar produtos por categoria"
          >
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onCategoryChange(filter.id)}
                  aria-pressed={isActive}
                  className={`rounded-full px-gutter-md py-gutter-sm font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary text-on-primary border border-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'item exibido' : 'itens exibidos'}
          </p>
        </div>
      </section>

      {/* Grid de produtos */}
      <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl pb-section-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="h-full flex flex-col justify-between rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden transition-all duration-state-change ease-state-change hover:border-primary"
            >
              <div className="p-gutter-md pb-0">
                <SafeImage
                  src={product.imageUrl}
                  alt={product.imageAltCatalog}
                  fallbackLabel={product.name}
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                    <span className="font-label text-label-sm text-secondary tracking-wider">
                      {product.categoryLabel}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {product.formatLabelCatalog}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {product.name}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {product.descriptionCatalog}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md rounded-sm bg-surface-container-low p-gutter-md">
                    <div>
                      <dt className="font-label text-label-sm text-secondary">
                        {product.specPrimaryLabel}
                      </dt>
                      <dd className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                        {product.specPrimaryValue}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-sm text-secondary">
                        {product.specSecondaryLabel}
                      </dt>
                      <dd className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                        {product.specSecondaryValue}
                      </dd>
                    </div>
                  </dl>
                </div>

                <footer className="pt-gutter-sm border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {product.priceNote}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'contato',
                        subject: 'produtos',
                        productName: product.name,
                      })
                    }
                    className="inline-flex items-center justify-center rounded-full bg-tertiary text-on-tertiary px-gutter-lg py-gutter-sm font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-tertiary-container hover:text-on-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Quero conhecer
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
