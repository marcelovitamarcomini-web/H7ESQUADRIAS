export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Solucoes', href: '#solucoes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
] as const

export const siteContent = {
  brand: {
    name: 'H7 ESQUADRIAS',
    tagline: 'Portas, janelas e esquadrias com qualidade, sofisticacao e acabamento profissional.',
    shortDescription:
      'Atendimento profissional para quem busca acabamento, resistencia e boa apresentacao.',
  },
  whatsapp: {
    // Substitua pelo numero oficial da empresa no formato DDI + DDD + numero.
    number: '5511999999999',
    display: '(11) 99999-9999',
    message:
      'Ola, gostaria de solicitar um atendimento da H7 ESQUADRIAS para portas, janelas ou esquadrias.',
  },
  hero: {
    eyebrow: 'Esquadrias, portas e janelas para projetos residenciais e comerciais',
    title: 'H7 ESQUADRIAS',
    subtitle:
      'Portas, janelas e esquadrias com qualidade, sofisticacao e acabamento profissional.',
    description:
      'Atendemos clientes que buscam solucoes modernas, resistentes e com excelente apresentacao para seus ambientes.',
    supporting:
      'Na H7 ESQUADRIAS, cada projeto e tratado com atencao, seriedade e foco em um resultado que una apresentacao, resistencia e funcionalidade.',
    chips: [
      'Atendimento profissional',
      'Solucoes sob medida',
      'Foco em acabamento',
    ],
    assurance:
      'Atendimento claro, postura profissional e foco em um resultado final bem apresentado.',
    media: [
      {
        src: 'https://images.unsplash.com/photo-1768555353297-76ad9b0ba91d?auto=format&fit=crop&w=1600&q=80',
        alt: 'Fachada comercial contemporanea com amplas areas envidracadas e composicao arquitetonica premium.',
        label: 'Fachadas com presenca visual moderna',
      },
      {
        src: 'https://images.unsplash.com/photo-1760155312963-a50596435558?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sala contemporanea com grandes janelas e esquadrias pretas.',
        label: 'Ambientes integrados com luz natural',
      },
      {
        src: 'https://images.unsplash.com/photo-1758957530781-4ff54e09bee2?auto=format&fit=crop&w=1200&q=80',
        alt: 'Ambiente interno sofisticado com grandes aberturas e visual minimalista.',
        label: 'Acabamento alinhado a projetos atuais',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre a empresa',
    title: 'Uma presenca institucional forte para valorizar a confianca no primeiro contato.',
    paragraphs: [
      'A H7 ESQUADRIAS atua com foco em qualidade, atendimento e solucoes que valorizam cada projeto. Trabalhamos com portas, janelas e esquadrias buscando unir estetica, funcionalidade e durabilidade, sempre com atencao aos detalhes e ao acabamento.',
      'Nosso compromisso e oferecer um atendimento profissional e solucoes que contribuam para um resultado final moderno, seguro e bem apresentado, respeitando a proposta de cada ambiente.',
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1758448756362-e323282ccbcc?auto=format&fit=crop&w=1600&q=80',
      alt: 'Entrada de edificio contemporaneo com vidros amplos, paisagismo e linguagem premium.',
      badge: 'Imagem ilustrativa para testes',
    },
  },
  solutionsIntro: {
    eyebrow: 'Solucoes',
    title: 'Linhas de atuacao pensadas para projetos com boa leitura visual e desempenho consistente.',
    text: 'Cada frente de atendimento foi organizada para comunicar claramente o que a H7 ESQUADRIAS entrega e como isso se conecta ao objetivo do cliente.',
  },
  differentialsIntro: {
    eyebrow: 'Diferenciais',
    title: 'Atendimento serio, acabamento valorizado e uma abordagem comercial objetiva.',
    text: 'Os diferenciais da H7 ESQUADRIAS foram organizados para reforcar seguranca, profissionalismo e percepcao de valor antes do clique no WhatsApp.',
  },
  projectsIntro: {
    eyebrow: 'Nossos trabalhos',
    title: 'Galeria pronta para receber imagens reais de portas, janelas, fachadas e esquadrias instaladas.',
    text: 'A estrutura abaixo ja nasce preparada para futura expansao, com visual premium, hover elegante e ampliacao leve em modal.',
  },
  cta: {
    title: 'Precisa de portas, janelas ou esquadrias para o seu projeto?',
    text: 'Fale com a H7 ESQUADRIAS e solicite seu atendimento de forma rapida pelo WhatsApp.',
    button: 'Chamar no WhatsApp',
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Um canal direto para quem quer agilidade no atendimento e clareza no proximo passo.',
    text: 'O WhatsApp e o principal ponto de entrada do site. A experiencia foi desenhada para reduzir atrito e facilitar o contato em qualquer dispositivo.',
  },
  footer: {
    phrase:
      'Solucoes em portas, janelas e esquadrias com apresentacao moderna, funcionalidade e atendimento profissional.',
  },
} as const

export type IconName =
  | 'door'
  | 'window'
  | 'frame'
  | 'measure'
  | 'home'
  | 'building'
  | 'flash'
  | 'detail'
  | 'finish'
  | 'alignment'
  | 'support'
  | 'shield'
  | 'phone'
  | 'whatsapp'
  | 'compass'

export const heroHighlights = [
  {
    label: 'Aplicacao',
    value: 'Residencial e comercial',
  },
  {
    label: 'Foco',
    value: 'Estetica, funcionalidade e resistencia',
  },
  {
    label: 'Atendimento',
    value: 'Contato rapido e objetivo pelo WhatsApp',
  },
] as const

export const aboutHighlights = [
  {
    title: 'Compromisso com qualidade',
    description:
      'Cada solucao e pensada para entregar boa apresentacao, funcionamento consistente e acabamento alinhado ao projeto.',
  },
  {
    title: 'Atendimento com seriedade',
    description:
      'A comunicacao foi planejada para transmitir postura profissional desde o primeiro contato.',
  },
  {
    title: 'Visao de resultado final',
    description:
      'A proposta da H7 ESQUADRIAS e contribuir para ambientes mais modernos, seguros e bem apresentados.',
  },
] as const

export const solutions = [
  {
    icon: 'door',
    title: 'Portas',
    description:
      'Solucoes que unem resistencia, estetica e funcionalidade para diferentes tipos de ambientes.',
    highlight:
      'Pensadas para reforcar presenca visual e uso confiavel no dia a dia.',
  },
  {
    icon: 'window',
    title: 'Janelas',
    description:
      'Mais ventilacao, iluminacao e sofisticacao para projetos que exigem boa apresentacao.',
    highlight:
      'Linhas limpas para valorizar conforto, leitura arquitetonica e praticidade.',
  },
  {
    icon: 'frame',
    title: 'Esquadrias',
    description:
      'Acabamento moderno e estrutura pensada para valorizar o espaco com equilibrio visual.',
    highlight:
      'Com foco em solidez, detalhamento e integracao com o ambiente.',
  },
  {
    icon: 'measure',
    title: 'Solucoes sob medida',
    description:
      'Alternativas alinhadas a necessidade tecnica e ao estilo de cada projeto.',
    highlight:
      'Flexibilidade para atender propostas que pedem encaixe mais preciso.',
  },
  {
    icon: 'home',
    title: 'Projetos residenciais',
    description:
      'Propostas que valorizam conforto, estetica e apresentacao para o uso cotidiano.',
    highlight:
      'Ideal para ambientes que pedem boa composicao visual e funcionalidade.',
  },
  {
    icon: 'building',
    title: 'Projetos comerciais',
    description:
      'Solucoes com aparencia profissional, funcionalidade e resistencia para diferentes operacoes.',
    highlight:
      'Estruturas pensadas para reforcar imagem, durabilidade e atendimento objetivo.',
  },
] as const

export const differentials = [
  {
    icon: 'flash',
    title: 'Atendimento com agilidade',
    description:
      'Jornada objetiva para facilitar a solicitacao de atendimento e o avancar do contato comercial.',
  },
  {
    icon: 'detail',
    title: 'Atencao aos detalhes',
    description:
      'O discurso institucional e a apresentacao visual reforcam cuidado com cada etapa do projeto.',
  },
  {
    icon: 'finish',
    title: 'Acabamento valorizado',
    description:
      'A marca e apresentada com um posicionamento premium, sem exagero e com linguagem de empresa real.',
  },
  {
    icon: 'alignment',
    title: 'Solucoes alinhadas ao projeto',
    description:
      'A estrutura do site deixa claro que cada demanda pode ser tratada de forma sob medida.',
  },
  {
    icon: 'support',
    title: 'Suporte no contato e no orcamento',
    description:
      'O CTA e repetido de forma estrategica para tornar o proximo passo simples e imediato.',
  },
  {
    icon: 'shield',
    title: 'Durabilidade, estetica e confianca',
    description:
      'A comunicacao prioriza credibilidade, boa apresentacao e consistencia visual em todos os pontos da pagina.',
  },
] as const

export const projects = [
  {
    category: 'Portas',
    title: 'Portas com leitura arquitetonica forte',
    description:
      'Composicoes desenhadas para reforcar o carater visual do ambiente sem abrir mao da funcionalidade.',
    detail:
      'Espaco ideal para exibir linhas, materiais e o resultado final de instalacoes com apresentacao premium.',
    image:
      'https://images.unsplash.com/photo-1770786174932-293eaf17f919?auto=format&fit=crop&w=1200&q=80',
    alt: 'Porta preta moderna com paines de vidro em acabamento contemporaneo.',
    position: 'center',
  },
  {
    category: 'Janelas',
    title: 'Janelas com foco em leveza e iluminacao',
    description:
      'Estruturas que ajudam a valorizar ventilacao, luz natural e acabamento contemporaneo.',
    detail:
      'Perfeito para mostrar aberturas, vistas e integracao entre interior e exterior.',
    image:
      'https://images.unsplash.com/photo-1758998222336-d48b2390a686?auto=format&fit=crop&w=1200&q=80',
    alt: 'Conjunto de janelas com esquadrias pretas em visual limpo e atual.',
    position: 'center',
  },
  {
    category: 'Esquadrias',
    title: 'Esquadrias que reforcam presenca visual',
    description:
      'Ambientes em que o detalhe do perfil e o desenho da composicao fazem diferenca no resultado.',
    detail:
      'A galeria pode receber fotos reais de produtos instalados ou antes e depois do projeto.',
    image:
      'https://images.unsplash.com/photo-1768425237744-c25411b14e98?auto=format&fit=crop&w=1200&q=80',
    alt: 'Fachada com repeticao de caixilhos e vidro azul, destacando esquadrias modernas.',
    position: 'center',
  },
  {
    category: 'Sob medida',
    title: 'Solucoes ajustadas ao projeto do cliente',
    description:
      'Para demandas que pedem adaptacao de proporcao, encaixe e acabamento alinhado ao ambiente.',
    detail:
      'Use esta area para destacar personalizacao e adequacao tecnica da entrega.',
    image:
      'https://images.unsplash.com/photo-1763950270729-5903262ef5cd?auto=format&fit=crop&w=1200&q=80',
    alt: 'Abertura com vidro escuro e estrutura sob medida integrada a fachada contemporanea.',
    position: 'center',
  },
  {
    category: 'Residencial',
    title: 'Aplicacoes que valorizam conforto e apresentacao',
    description:
      'Projetos residenciais com foco em boa leitura visual, praticidade e sensacao de cuidado com o ambiente.',
    detail:
      'Ideal para mostrar portas, janelas e esquadrias em fachadas e interiores residenciais.',
    image:
      'https://images.unsplash.com/photo-1760155312963-a50596435558?auto=format&fit=crop&w=1200&q=80',
    alt: 'Ambiente residencial com grandes janelas, esquadrias escuras e luz natural abundante.',
    position: 'center',
  },
  {
    category: 'Comercial',
    title: 'Estruturas com aparencia profissional',
    description:
      'Solucoes voltadas para espacos que pedem resistencia, funcionalidade e imagem consistente.',
    detail:
      'Area preparada para destacar trabalhos em salas comerciais, fachadas e empreendimentos.',
    image:
      'https://images.unsplash.com/photo-1758448721134-1798533ae917?auto=format&fit=crop&w=1200&q=80',
    alt: 'Fachada comercial iluminada com vidro e composicao arquitetonica contemporanea.',
    position: 'center',
  },
] as const

export const contactHighlights = [
  {
    icon: 'whatsapp',
    title: 'WhatsApp como canal principal',
    description:
      'A pagina inteira foi desenhada para conduzir o visitante ao contato rapido e sem etapas desnecessarias.',
  },
  {
    icon: 'phone',
    title: 'Conversa objetiva desde o primeiro clique',
    description:
      'O site organiza a proposta de valor antes do CTA para aumentar confianca e reduzir duvidas iniciais.',
  },
  {
    icon: 'compass',
    title: 'Base pronta para crescer',
    description:
      'A estrutura permite adicionar endereco, e-mail, Instagram e novas secoes sem refazer o projeto.',
  },
] as const
