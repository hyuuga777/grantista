export type PageRoute = 'inicio' | 'sobre' | 'produtos' | 'contato';

export type ProductCategory = 'todos' | 'graos' | 'moido' | 'kits' | 'acessorios';

export interface ProductItem {
  id: string;
  category: Exclude<ProductCategory, 'todos'>;
  categoryLabel: string;
  formatLabelHome: string;
  formatLabelCatalog: string;
  name: string;
  descriptionHome: string;
  descriptionCatalog: string;
  specPrimaryLabel: string;
  specPrimaryValue: string;
  specSecondaryLabel: string;
  specSecondaryValue: string;
  priceNote: string;
  imageUrl: string;
  imageAltHome: string;
  imageAltCatalog: string;
}

export interface NavigationIntent {
  page: PageRoute;
  category?: ProductCategory;
  subject?: string;
  productName?: string;
}

export const BRAND_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAzaSLWUXbDZBEot-e9qeHbHlTzdp_IMQ9Y_KYSEvuqGCtIrq2BFywOg6ahLiXE_q2M7Z2VPBm7AFWAqSmRP7R2kydyT_4pgVn065AyDj-kn8nvpl-0pfuYmP2SaXnNIBv_6DO_UYZxny0YonW2pw_lumWBRsY_SaqFk9mEVd3FWUJEZ9fy9zL97o0K3Ry6nUq3IHNLdhOW__B4S4A9AnXdHU-V55ZjKy8EXWaBu7Q-nn5i7NUOPloQVg',
  heroRitual:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMXInBN7oKKsHpvG0wKnbHGQY_khBKbMRhVoG6zRhxWLg8Ndv8sEGEdcjmrBabmie-GonGg50fZnNwl-TAfzSYpPVfzwPRJa02_3i8ltNf45eiFZsUKFpPIKLSGYQPENLa2ZlL0LoXo3UISyYbpbhNfq4dlOALjHkSZrthKpKYvuJCFafboPt-uJThTLs5i7rlKlq-aLYF5hIUQ1s_qZ0l24J8nSUXwOonZeeEgrsenO3Kig',
  sobrePreparo:
    'https://lh3.googleusercontent.com/aida/ALJJyrAwovQMQ-zktN3ct1CzJ6Xrk70juTLqwmkXMWKA2EWYfddAD2udmntf-jGomWEqubQouXxxZS5Syuhf12iU7Fp39_7XaGvfd6BS3qr0DA7zxbecuPJ5YMKHVfPIBD9voPZUEfyqtcj4Ox005h0vKh-CvSwJck5AnKisaw53HGk9_yI1eKKuc2uivt8NTz4rfmGjCrvSz-2wKJD9pRERbMLvB0EmfSMffg-G5Q_PJfB7A_vdBiWz',
} as const;

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/grantista/?hl=pt-br',
} as const;

export const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'produtos', label: 'Produtos' },
  { id: 'contato', label: 'Contato' },
];

export const CATEGORY_FILTERS: Array<{ id: ProductCategory; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'graos', label: 'Café em grãos' },
  { id: 'moido', label: 'Café moído' },
  { id: 'kits', label: 'Kits e presentes' },
  { id: 'acessorios', label: 'Acessórios' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'selecao-em-graos',
    category: 'graos',
    categoryLabel: 'Café em grãos',
    formatLabelHome: 'Peso a definir',
    formatLabelCatalog: 'Formato / peso: a definir',
    name: 'Seleção em Grãos',
    descriptionHome: 'Para moer na hora e acompanhar diferentes métodos de preparo em casa.',
    descriptionCatalog:
      'Grãos inteiros para moagem na hora do preparo, preservando o aroma e o frescor de cada pausa.',
    specPrimaryLabel: 'Perfil sensorial',
    specPrimaryValue: 'Campo editável — a informar',
    specSecondaryLabel: 'Origem e disponibilidade',
    specSecondaryValue: 'Sob consulta',
    priceNote: 'Valor comercial a definir',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAWVYO9HOLA4S2n6Z6QozX91dCac4S86u9LYoTe6hGHPUv66I49b6bkCrv1gVdB37aQFuJ7Q192lAiKvSJKUjGeNREjsQE9zP5BsOmWeDg6TJDHzeKqLmAUNZ_I2J6Mn35fXkJzyWgLKP0AGbD8T_nvQSg-JszClJu6Ahyj6LYiAwkHgzkAyK6PcDIyQcvreKyo2NrKH7VTdadmBxO7kBTE5RluNhEz-UbIdOvrQOOrTZDtMVue3w',
    imageAltHome:
      'Embalagem minimalista em papel creme ao lado de grãos de café torrados sobre pedra natural',
    imageAltCatalog:
      'Embalagem minimalista em papel creme com grãos de café torrados sobre pedra clara',
  },
  {
    id: 'moagem-de-rotina',
    category: 'moido',
    categoryLabel: 'Café moído',
    formatLabelHome: 'Peso a definir',
    formatLabelCatalog: 'Formato / peso: a definir',
    name: 'Moagem de Rotina',
    descriptionHome: 'Praticidade e aroma preservado para a pausa do café passado no dia a dia.',
    descriptionCatalog:
      'Preparado para facilitar o dia a dia no coador de papel, pano ou prensa, mantendo equilíbrio na xícara.',
    specPrimaryLabel: 'Perfil sensorial',
    specPrimaryValue: 'Campo editável — a informar',
    specSecondaryLabel: 'Origem e disponibilidade',
    specSecondaryValue: 'Sob consulta',
    priceNote: 'Valor comercial a definir',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAEBnhbfhY9fzrLIHOtA7nU7vds81ZkI2hA6jtEOe4FSI87HpekWv2ifq9ERSK1CJXoQ9Ugt4eXlCoE8sAcVQ14PM5jLhrFZQfi6xEOZS_PTNImCEF6zBIRAKaUvlclAGlx0NlQaNi30FPpIYmaLj4YcZVNhbKGs1AboyxW96DUuDSoNKjRAb_aqaYfKKS2lvIkTXFCkcZbKhOh03J_YyYMCQ_IzjqznqnPRUwUfWRTD-8ZyJ568Q',
    imageAltHome:
      'Café moído em tigela de cerâmica artesanal ao lado de recipiente verde oliva sobre madeira',
    imageAltCatalog:
      'Café moído em tigela de cerâmica artesanal ao lado de recipiente verde oliva sobre madeira',
  },
  {
    id: 'caixa-de-ritual',
    category: 'kits',
    categoryLabel: 'Kits e presentes',
    formatLabelHome: 'Composição editável',
    formatLabelCatalog: 'Composição editável',
    name: 'Caixa de Ritual',
    descriptionHome:
      'Combinação pensada para presentear com afeto e convidar alguém a desacelerar.',
    descriptionCatalog:
      'Conjunto pensado para presentear com cuidado, reunindo café e peças que convidam à pausa.',
    specPrimaryLabel: 'Itens inclusos',
    specPrimaryValue: 'Campo editável — a informar',
    specSecondaryLabel: 'Disponibilidade',
    specSecondaryValue: 'Sob consulta',
    priceNote: 'Valor comercial a definir',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBcBg6uj0zzgak5PQK6CBYgfVnuXC4Uz9JzafG6XmdBXbu_Gy9IxCwKNVIGSv6DBc7bY8ZsqyNVv4eQxxF3JKz56T2SRyGytoKHOCz_eA63FfJJxGW2eEylkEA8IycpU_GvtLa1SazIWnP09pAm9xSyKr5GRcxXHZSLKDV83F5CrZ2hC6s1ZhMLrR1RGabBFuwZn07YT6tOq9CV0Qr2W2UoFPCgR7TXKqnG3T3U7NFjRLXISl4',
    imageAltHome:
      'Caixa de presente com caneca de cerâmica, embalagem de café e pano de linho sobre pedra clara',
    imageAltCatalog:
      'Caixa de presente com caneca de cerâmica, embalagem de café e pano de linho sobre pedra clara',
  },
  {
    id: 'pecas-de-preparo',
    category: 'acessorios',
    categoryLabel: 'Acessórios',
    formatLabelHome: 'Detalhes a definir',
    formatLabelCatalog: 'Medidas a definir',
    name: 'Peças de Preparo',
    descriptionHome:
      'Cerâmica e utensílios simples que tornam o momento de passar o café mais prazeroso.',
    descriptionCatalog:
      'Cerâmica e utensílios para tornar o momento de passar o café mais tátil e acolhedor.',
    specPrimaryLabel: 'Material',
    specPrimaryValue: 'Campo editável — a informar',
    specSecondaryLabel: 'Disponibilidade',
    specSecondaryValue: 'Sob consulta',
    priceNote: 'Valor comercial a definir',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD9khdn-Ak2vrFjJyJIyof22pGdpfYqz6m11CKL41GXulMPBeLw3bxQ_-F1-8B9mca8d8YINM0jmQTNObvGVThq3W2Hg5Q13rMMDkNc0KOSStX0UzsshHZal0DnQZcnpVjZbWxFS65jW78IclpB7JSk7ZXFDhLyXaad0oXl9WB8dZWq1Un7G656kyCBtAuLUBitH_1EjHexZU1eDEzzxYFFlxDGliMd6g2rSGtgVGkcTvU--GHW7LpKD2YW',
    imageAltHome: 'Coador de cerâmica artesanal sobre jarra combinando em mesa de linho claro',
    imageAltCatalog: 'Coador de cerâmica artesanal sobre jarra combinando em mesa de linho claro',
  },
];

export const CARE_VALUES = [
  {
    title: 'Escolha atenta',
    description: 'Seleção pensada para equilibrar sabor, doçura natural e conforto no paladar.',
  },
  {
    title: 'Preparo próximo',
    description: 'Feito para funcionar bem no seu ritmo, sem regras complicadas.',
  },
] as const;

export const EDITORIAL_SPECS = [
  {
    kicker: 'Bloco editável',
    title: 'Origem',
    description:
      'Espaço reservado para registrar região e detalhes confirmados de cada safra quando disponíveis no catálogo.',
  },
  {
    kicker: 'Bloco editável',
    title: 'Torra',
    description:
      'Espaço reservado para apresentar o ponto de torra e recomendações práticas de preparo para cada café.',
  },
  {
    kicker: 'Bloco editável',
    title: 'Perfil sensorial',
    description:
      'Espaço reservado para descrever aroma, corpo e doçura de forma direta, sem jargões difíceis.',
  },
] as const;
