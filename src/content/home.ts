// Conteúdo das seções institucionais (Home, Sobre, FAQ).

// Os dois caminhos da seção Serviços. O preço do site vem de content/oferta.ts.
export const servicePaths = {
  system: {
    title: "Um sistema ou aplicativo",
    text: "Para quem já passou do limite da planilha e do caderno. Começamos por uma conversa sobre como o trabalho acontece hoje.",
    items: [
      "Regras do seu negócio",
      "Indicadores e relatórios",
      "Integração com o que você já usa",
      "Correções e novas funcionalidades depois da entrega",
    ],
  },
  website: {
    title: "Um site",
    text: "Sem custo de criação. Você paga a mensalidade, e nós cuidamos do resto.",
    items: ["Feito com a identidade da sua marca", "Pronto para celular", "Hospedagem e manutenção inclusas"],
  },
} as const;

export const process = [
  { title: "Conversa", description: "Você conta o que precisa. A gente entende o negócio antes de falar de tecnologia." },
  { title: "Proposta", description: "Escopo, prazo e valor no papel, antes de começar." },
  { title: "Desenvolvimento", description: "Você vê a tela nascer e fala direto com quem está programando." },
  { title: "Entrega e evolução", description: "Vai para o ar e continua crescendo, com manutenção e novas funções." },
] as const;

export const about = {
  title: "Dois profissionais de TI, um\u00a0propósito: tecnologia sob medida.",
  lead: "Fundada em 2025 por dois colegas da área de Tecnologia da Informação.",
  paragraphs: [
    "Fundada em 2025 por dois colegas da área de Tecnologia da Informação, a AG Custom nasceu com o propósito de oferecer soluções digitais sob medida, como websites, aplicativos e sistemas personalizados.",
    "Nosso foco é entregar produtos de alta qualidade, combinando uma excelente experiência do usuário, escalabilidade e desempenho de alto nível. Acreditamos que a tecnologia deve ser acessível, eficiente e adaptada às necessidades de cada cliente.",
    "Estamos sempre atentos às tendências e inovações do mercado, buscando incorporar as melhores práticas e tecnologias em nossos projetos. Assim, garantimos soluções modernas, sustentáveis e prontas para crescer junto com os nossos clientes.",
  ],
  pillars: [
    {
      label: "Missão",
      text: "Entregar produtos digitais sob medida que unam design, tecnologia e performance, proporcionando aos nossos clientes soluções eficientes, escaláveis e de alto impacto no mercado.",
    },
    {
      label: "Visão",
      text: "Ser referência nacional em soluções digitais personalizadas, reconhecida pela inovação, qualidade técnica e compromisso com o sucesso dos nossos clientes.",
    },
  ],
  values: [
    { label: "Excelência", text: "Buscamos sempre a máxima qualidade em cada entrega." },
    {
      label: "Inovação",
      text: "Estamos em constante evolução, adotando as melhores tecnologias e práticas do mercado.",
    },
    { label: "Compromisso", text: "Assumimos cada projeto como uma parceria de sucesso." },
  ],
} as const;

export const faq = [
  {
    question: "Quanto tempo leva para meu site ficar pronto?",
    answer:
      "Sites ficam prontos em até 24 horas depois que recebemos as informações e o conteúdo. Sistemas e aplicativos têm o prazo definido na proposta, de acordo com o escopo.",
  },
  {
    question: "Quanto custa?",
    answer:
      "Sites por R$ 150/mês no plano Site Essencial, sem custo de criação e com hospedagem e manutenção inclusas. Sistemas e aplicativos são orçados conforme as funcionalidades necessárias. Fale com a gente e enviamos uma proposta sem compromisso.",
  },
  {
    question: "Vocês fazem manutenção depois da entrega?",
    answer:
      "Sim. Fazemos manutenção contínua, corrigimos bugs e implementamos novas funcionalidades conforme o seu negócio precisar.",
  },
  {
    question: "Vocês cuidam da hospedagem?",
    answer:
      "Sim. Podemos publicar e manter seu projeto no ar, incluindo domínio e certificado de segurança.",
  },
  {
    question: "Com quem eu falo durante o projeto?",
    answer:
      "Direto com os desenvolvedores. Sem intermediários: as dúvidas e os ajustes chegam a quem está construindo a solução.",
  },
  {
    question: "Atendem empresas de qualquer segmento?",
    answer:
      "Sim. Já desenvolvemos para agronegócio, saúde, alimentação, veículos, marketing e profissionais liberais. Se é digital, podemos construir.",
  },
] as const;
