/**
 * Dados da marca Amanda Alves usados nas telas institucionais.
 * Fonte: site oficial (https://www.amandaalvespmu.com.br) e
 * docs/referencia-amanda-alves/. Para mudar contatos ou textos, edite aqui.
 */
export const CLINIC = {
  /** slug da página de agendamento (/amanda-alves) */
  slug: import.meta.env.VITE_CLINIC_SLUG || 'amanda-alves',
  name: 'Amanda Alves',
  tagline: 'Estética Avançada',
  whatsapp: '+5532988829364',
  whatsappLabel: '(32) 98882-9364',
  email: 'contato@amandaalvespmu.com.br',
  instagram: 'https://www.instagram.com/amandalves.oficial/',
  instagramHandle: '@amandalves.oficial',
  site: 'https://www.amandaalvespmu.com.br',
  hours: [
    { days: 'Ter – Sex', time: '09h às 20h' },
    { days: 'Sáb', time: '09h às 15h' },
  ],
  /**
   * Famílias de procedimentos, na ordem do site. `details` lista só o que o site
   * oficial informa (ver docs/referencia-amanda-alves/02-servicos.md).
   */
  procedures: [
    {
      key: 'sobrancelha',
      title: 'Micro Sobrancelha',
      text: 'Fio a fio e shadow com mapeamento facial personalizado: sobrancelhas naturais todos os dias, sem maquiagem.',
      details: [
        'Fio a fio (nanoblading) e shadow',
        'Mapeamento facial personalizado',
        'Duração média de 8 a 12 meses, com saída gradual da cor',
        'Avaliação gratuita',
      ],
    },
    {
      key: 'labial',
      title: 'Micro Labial',
      text: 'Efeito Lip Tint, aveludado e translúcido: revitalização, neutralização e Hydra Gloss.',
      details: [
        'Revitalização: devolve a cor a lábios pálidos',
        'Neutralização: clareia lábios escuros ou arroxeados',
        'Hydra Gloss: hidratação com ácido hialurônico e vitaminas',
      ],
    },
    {
      key: 'camuflagem',
      title: 'Camuflagem de Cicatrizes',
      text: 'Arte e técnica para suavizar o contraste de estrias e cicatrizes, devolvendo a uniformidade da pele.',
      details: [
        'Pigmentos de alta fixação que uniformizam o tom ao redor da cicatriz',
        'Indicada para cicatrizes e estrias',
        'Materiais esterilizados e normas de biossegurança',
      ],
    },
    {
      key: 'remocao',
      title: 'Remoção a Laser',
      text: 'Remoção de micropigmentação antiga em poucas sessões.',
      details: ['Remoção de micropigmentação antiga', 'Poucas sessões'],
    },
    {
      key: 'protocolos',
      title: 'Protocolos Exclusivos',
      text: 'Tratamentos faciais personalizados, mediante avaliação, para rejuvenescimento e qualidade de pele.',
      details: [
        'Rejuvenescimento',
        'Controle de acne',
        'Hidratação profunda',
        'Sempre após avaliação personalizada',
      ],
    },
  ],
  /** fotos reais do salão (public/brand/espaco), na ordem da galeria */
  space: [
    { key: 'salao', ratio: 1125 / 2000 },
    { key: 'recepcao', ratio: 1125 / 2000 },
    { key: 'entrada', ratio: 1125 / 2000 },
  ],
  /** diferenciais (todos citados no site oficial) */
  highlights: ['mapping', 'natural', 'biosafety', 'evaluation'],
  /**
   * Depoimentos ILUSTRATIVOS para a apresentação (demo: true). Substitua por
   * relatos reais autorizados pelas clientes; enquanto houver demo, a página
   * avisa que são exemplos.
   */
  testimonials: [
    {
      demo: true,
      name: 'Juliana F.',
      service: 'Micro Sobrancelha',
      text: 'Saí com a sensação de que as sobrancelhas sempre foram minhas. Natural, delicado e do jeito que eu queria.',
    },
    {
      demo: true,
      name: 'Camila D.',
      service: 'Micro Labial · Revitalização',
      text: 'O atendimento é um ritual. Cada detalhe foi explicado com calma, e o resultado ficou leve e sofisticado.',
    },
    {
      demo: true,
      name: 'Patrícia M.',
      service: 'Avaliação gratuita',
      text: 'A avaliação me deixou segura para escolher o procedimento certo. O espaço é lindo e acolhedor.',
    },
  ],
} as const;

/** Endereços das páginas do site (rotas em app/router.tsx). */
export const SITE = {
  home: '/',
  clinic: '/a-clinica',
  procedures: '/procedimentos',
  space: '/o-espaco',
  contact: '/contato',
  book: '/agendar',
  evaluation: '/agendar?servico=avaliacao',
  privacy: '/privacidade',
  staff: '/painel',
} as const;

/** srcset responsivo (AVIF/WebP) das fotos do espaço */
export function spaceSources(key: string) {
  const sizes = [480, 800, 1125];
  const set = (ext: string) =>
    sizes.map((w) => `/brand/espaco/${key}-${w}.${ext} ${w}w`).join(', ');
  return { avif: set('avif'), webp: set('webp'), fallback: `/brand/espaco/${key}-800.webp` };
}

export function whatsappUrl(text?: string) {
  const digits = CLINIC.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
