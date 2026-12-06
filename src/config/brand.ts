/**
 * Configuração white-label do funil de Ano Pessoal.
 *
 * Toda informação de marca vive aqui: para entregar o funil a uma nova
 * profissional, troque apenas este objeto. Os dados abaixo são fictícios e
 * servem para a demonstração pública do portfólio.
 */

export interface FunnelBrand {
  /** Nome da profissional, usado na assinatura dos textos e no cabeçalho. */
  readonly practitionerName: string;
  /** Primeiro nome, para textos em tom próximo ("a Helena realiza..."). */
  readonly practitionerFirstName: string;
  /** Iniciais usadas como monograma quando não há foto. */
  readonly monogram: string;
  /** Área de atuação exibida ao lado do nome no cabeçalho. */
  readonly headerArea: string;
  /** Títulos profissionais exibidos no cartão de assinatura. */
  readonly credentials: string;
  /** Especialidades exibidas no rodapé. */
  readonly specialties: string;
  /** Handle da rede social principal, com @. */
  readonly socialHandle: string;
  /** Link do perfil na rede social principal. */
  readonly socialUrl: string;
  /** Frase de posicionamento do cartão de assinatura. */
  readonly signatureQuote: string;
  /** Link de checkout para o atendimento completo. */
  readonly checkoutUrl: string;
  /** Foto de perfil opcional (caminho relativo a `public/`). Sem foto, usa o monograma. */
  readonly photoPath: string | null;
  /** Prefixo do arquivo CSV exportado no painel de cadastros. */
  readonly exportFilePrefix: string;
}

export const BRAND = {
  practitionerName: 'Helena Duarte',
  practitionerFirstName: 'Helena',
  monogram: 'HD',
  headerArea: 'Numerologia',
  credentials: 'Numeróloga, Taróloga e Terapeuta Holística',
  specialties: 'Numerologia | Tarot | Mesa Radiônica',
  socialHandle: '@lunaria.estudio',
  socialUrl: 'https://www.example.com/lunaria',
  signatureQuote: 'Quais padrões você repete sem perceber? Entenda seu ciclo e escolha o próximo passo.',
  checkoutUrl: 'https://checkout.example.com/lunaria/consulta',
  photoPath: null,
  exportFilePrefix: 'cadastros_ano_pessoal_lunaria',
} as const satisfies FunnelBrand;

/** Assinatura padrão usada nos textos copiados para WhatsApp e e-mail. */
export const SIGNATURE = `${BRAND.practitionerName} (${BRAND.socialHandle})`;

/** URL absoluta da foto de perfil, respeitando o `base` do Vite. */
export const BRAND_PHOTO_URL: string | null = BRAND.photoPath
  ? `${import.meta.env.BASE_URL}${BRAND.photoPath}`
  : null;
