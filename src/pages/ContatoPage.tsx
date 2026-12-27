import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../data/grantista';

interface ContatoPageProps {
  initialSubject?: string;
  initialProductName?: string;
  onConsumeIntent: () => void;
}

interface FormValues {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
  consentimento: boolean;
}

interface FormErrors {
  nome: boolean;
  email: boolean;
  assunto: boolean;
  mensagem: boolean;
  consentimento: boolean;
}

const EMPTY_FORM: FormValues = {
  nome: '',
  email: '',
  telefone: '',
  assunto: '',
  mensagem: '',
  consentimento: false,
};

const EMPTY_ERRORS: FormErrors = {
  nome: false,
  email: false,
  assunto: false,
  mensagem: false,
  consentimento: false,
};

export function ContatoPage({
  initialSubject,
  initialProductName,
  onConsumeIntent,
}: ContatoPageProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>(EMPTY_ERRORS);
  const [showErrorBanner, setShowErrorBanner] = useState(false);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialSubject || initialProductName) {
      setValues((prev) => ({
        ...prev,
        assunto: initialSubject || prev.assunto,
        mensagem: initialProductName
          ? `Olá! Gostaria de receber mais informações sobre "${initialProductName}".`
          : prev.mensagem,
      }));
      setShowSuccessBanner(false);
      onConsumeIntent();
    }
  }, [initialSubject, initialProductName, onConsumeIntent]);

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {
      nome: values.nome.trim().length === 0,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()),
      assunto: values.assunto.trim().length === 0,
      mensagem: values.mensagem.trim().length === 0,
      consentimento: !values.consentimento,
    };

    setErrors(nextErrors);

    const hasAnyError = Object.values(nextErrors).some(Boolean);
    if (hasAnyError) {
      setShowSuccessBanner(false);
      setShowErrorBanner(true);
      return;
    }

    setShowErrorBanner(false);
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessBanner(true);
      setValues(EMPTY_FORM);
      setErrors(EMPTY_ERRORS);
    }, 450);
  };

  return (
    <section className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Coluna esquerda: Título e canais diretos */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-secondary tracking-wider">Contato</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Vamos conversar sobre café.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Envie sua dúvida, solicitação de catálogo ou mensagem. Respondemos com atenção e no
              seu tempo.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Canais diretos
            </span>

            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg gap-gutter-xs transition-colors duration-state-change ease-state-change hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-md text-on-surface">Instagram</h2>
                <ArrowUpRight
                  className="h-5 w-5 text-vermelho-texto"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </header>
              <p className="font-body text-body-sm text-on-surface-variant">
                @grantista — acompanhe novidades e o universo visual da marca.
              </p>
            </a>

            <article className="flex flex-col rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg gap-gutter-xs">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-md text-on-surface">WhatsApp</h2>
                <MessageCircle
                  className="h-5 w-5 text-secondary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </header>
              <p className="font-body text-body-sm text-on-surface-variant">
                Número configurável — adicione o link oficial de WhatsApp da Grantista aqui.
              </p>
            </article>

            <article className="flex flex-col rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg gap-gutter-xs">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-md text-on-surface">E-mail</h2>
                <Mail className="h-5 w-5 text-secondary" strokeWidth={1.75} aria-hidden="true" />
              </header>
              <p className="font-body text-body-sm text-on-surface-variant">
                Endereço configurável — adicione o e-mail comercial definitivo da Grantista aqui.
              </p>
            </article>
          </div>
        </div>

        {/* Coluna direita: Formulário acessível */}
        <div className="lg:col-span-7">
          <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg md:p-gutter-xl">
            {/* Banner de erro geral */}
            {showErrorBanner && (
              <div
                role="alert"
                className="mb-gutter-lg rounded-md border border-error bg-error-container text-on-error-container p-gutter-md flex items-start gap-gutter-sm"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <strong className="font-title text-title-md">
                    Revise os campos destacados
                  </strong>
                  <p className="font-body text-body-sm">
                    Preencha os dados obrigatórios e marque o consentimento para enviar sua
                    mensagem.
                  </p>
                </div>
              </div>
            )}

            {/* Banner de sucesso */}
            {showSuccessBanner && (
              <div
                role="status"
                aria-live="polite"
                className="mb-gutter-lg rounded-md border border-success/40 bg-success-container text-on-success-container p-gutter-lg flex items-start gap-gutter-sm"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <strong className="font-title text-title-md">
                    Mensagem recebida com sucesso
                  </strong>
                  <p className="font-body text-body-md">
                    Obrigado por entrar em contato com a Grantista. Retornaremos assim que possível
                    pelos dados informados.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {/* Nome */}
                <label htmlFor="nome" className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Nome *</span>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.nome}
                    onChange={(e) => handleFieldChange('nome', e.target.value)}
                    placeholder="Seu nome completo"
                    aria-invalid={errors.nome || undefined}
                    aria-describedby={errors.nome ? 'nome-error' : undefined}
                    className={`w-full rounded-sm border bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change ${
                      errors.nome
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.nome && (
                    <span id="nome-error" role="alert" className="font-body text-body-sm text-error">
                      Informe seu nome.
                    </span>
                  )}
                </label>

                {/* E-mail */}
                <label htmlFor="email" className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">E-mail *</span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="voce@exemplo.com"
                    aria-invalid={errors.email || undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full rounded-sm border bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change ${
                      errors.email
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.email && (
                    <span id="email-error" role="alert" className="font-body text-body-sm text-error">
                      Digite um endereço de e-mail válido.
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {/* Telefone ou WhatsApp */}
                <label htmlFor="telefone" className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    Telefone ou WhatsApp
                  </span>
                  <div className="relative flex items-center">
                    <Phone
                      className="h-4 w-4 absolute left-gutter-md text-on-surface-variant pointer-events-none"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <input
                      id="telefone"
                      name="telefone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={values.telefone}
                      onChange={(e) => handleFieldChange('telefone', e.target.value)}
                      placeholder="(00) 00000-0000"
                      className="w-full rounded-sm border border-outline bg-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                    />
                  </div>
                </label>

                {/* Assunto */}
                <label htmlFor="assunto" className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Assunto *</span>
                  <select
                    id="assunto"
                    name="assunto"
                    required
                    value={values.assunto}
                    onChange={(e) => handleFieldChange('assunto', e.target.value)}
                    aria-invalid={errors.assunto || undefined}
                    aria-describedby={errors.assunto ? 'assunto-error' : undefined}
                    className={`w-full rounded-sm border bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change ${
                      errors.assunto
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="produtos">Informações sobre produtos</option>
                    <option value="pedidos">Solicitação de pedido</option>
                    <option value="parcerias">Parcerias e eventos</option>
                    <option value="outro">Outro assunto</option>
                  </select>
                  {errors.assunto && (
                    <span
                      id="assunto-error"
                      role="alert"
                      className="font-body text-body-sm text-error"
                    >
                      Escolha um assunto para a mensagem.
                    </span>
                  )}
                </label>
              </div>

              {/* Mensagem */}
              <label htmlFor="mensagem" className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Mensagem *</span>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  required
                  value={values.mensagem}
                  onChange={(e) => handleFieldChange('mensagem', e.target.value)}
                  placeholder="Conte como podemos ajudar no seu ritual de café."
                  aria-invalid={errors.mensagem || undefined}
                  aria-describedby={errors.mensagem ? 'mensagem-error' : undefined}
                  className={`w-full rounded-sm border bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change ${
                    errors.mensagem
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline focus:border-primary focus:ring-primary'
                  }`}
                />
                {errors.mensagem && (
                  <span
                    id="mensagem-error"
                    role="alert"
                    className="font-body text-body-sm text-error"
                  >
                    Escreva sua mensagem antes de enviar.
                  </span>
                )}
              </label>

              {/* Consentimento */}
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="consentimento" className="flex items-start gap-gutter-sm cursor-pointer">
                  <input
                    id="consentimento"
                    name="consentimento"
                    type="checkbox"
                    required
                    checked={values.consentimento}
                    onChange={(e) => handleFieldChange('consentimento', e.target.checked)}
                    aria-invalid={errors.consentimento || undefined}
                    aria-describedby={errors.consentimento ? 'consentimento-error' : undefined}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded-sm border border-outline bg-surface-container-lowest text-tertiary focus:ring-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Concordo em receber o retorno da Grantista pelos canais de contato informados
                    neste formulário. *
                  </span>
                </label>
                {errors.consentimento && (
                  <span
                    id="consentimento-error"
                    role="alert"
                    className="font-body text-body-sm text-error"
                  >
                    É necessário concordar com o contato para enviar.
                  </span>
                )}
              </div>

              <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-tertiary text-on-tertiary px-gutter-xl py-gutter-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-tertiary-container hover:text-on-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Enviando mensagem...' : 'Enviar mensagem'}
                </button>

                <span className="font-body text-body-sm text-on-surface-variant">
                  * Campos obrigatórios
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
