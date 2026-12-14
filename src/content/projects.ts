// Portfólio. Para adicionar um projeto: inclua um item aqui e as imagens em
// public/projects/<slug>/desktop.webp (2400px) e mobile.webp (780px).
// As imagens dos projetos mais antigos são capturas provisórias dos sites em produção.
// Ceci's e TopCar: telas reais dos sistemas, rodando com dados fictícios (demoData).

export type ProjectKind = "Sistema web" | "Plataforma SaaS" | "Site institucional";

export type Project = {
  slug: string;
  name: string;
  category: string; // linha de contexto: "Sistema web · Gestão agrícola"
  kind: ProjectKind;
  tagline: string; // uma frase curta para cards
  summary: string; // parágrafo de visão geral
  features: string[];
  stack: string[];
  year: number;
  /** Endereço público. Sem ele, a página do projeto não mostra o botão de visita. */
  url?: string;
  images: {
    desktop: string;
    mobile: string;
    alt: string;
    /**
     * Foto da marca para o bloco grande da vitrine (layout "cover"), com o assunto à direita.
     * `raised`: no celular a foto sobe, para o cartão de texto não cobrir o assunto.
     */
    cover?: { src: string; alt: string; raised?: boolean };
    /** Telas extras da página do projeto (2400×1500). */
    gallery?: { src: string; alt: string; caption: string }[];
  };
  /** Cores da marca do cliente no bloco da vitrine e na capa do projeto. */
  surface: { bg: string; ink: string };
  /** Como aparece na home: bloco grande, cartão ou linha da lista. */
  layout: "cover" | "tile" | "row";
  /** As telas mostram dados fictícios (avisa na página do projeto). */
  demoData?: boolean;
  /** Fora do carrossel da landing page de oferta. */
  hideInOffer?: boolean;
};

export const projects: Project[] = [
  {
    slug: "cecis-chicken",
    name: "Ceci's Chicken",
    category: "Sistema de pedidos",
    kind: "Sistema web",
    tagline: "Do cardápio à entrega, o pedido inteiro passa pelo sistema da loja.",
    summary:
      "Cardápio online e painel da loja para uma casa de frango frito em Fundão, ES. O cliente monta o pedido no celular, e a equipe acompanha cada etapa no painel.",
    features: [
      "Cardápio com produtos em 3D",
      "Checkout com taxa de entrega e CEPs atendidos",
      "Programa de fidelidade com troca de pontos",
      "Confirmação do cliente e aviso de entrega pelo WhatsApp",
      "Painel com pedidos, produtos, molhos e horários da loja",
    ],
    stack: ["Next.js", "React", "TypeScript", "Three.js", ".NET 10", "SQL Server"],
    year: 2026,
    url: "https://cecis-frontend.vercel.app/",
    images: {
      desktop: "/projects/cecis-chicken/desktop.webp",
      mobile: "/projects/cecis-chicken/mobile.webp",
      alt: "Cardápio online da Ceci's Chicken, com busca, categorias e destaques da casa",
      cover: {
        src: "/projects/cecis-chicken/capa-bandeja.webp",
        alt: "Hambúrguer de frango da Ceci's com as camadas separadas no ar, sobre uma bandeja com batata e molhos",
        raised: true,
      },
      gallery: [
        {
          src: "/projects/cecis-chicken/painel.webp",
          alt: "Painel da loja com a lista de pedidos, forma de pagamento, total e status",
          caption: "No painel, a equipe vê o pedido chegar e muda o status até a entrega.",
        },
      ],
    },
    surface: { bg: "#d9bf9c", ink: "#2b1a10" },
    layout: "cover",
    demoData: true,
    hideInOffer: true,
  },
  {
    slug: "topcar",
    name: "TopCar",
    category: "Catálogo e gestão de estoque",
    kind: "Sistema web",
    tagline: "O estoque da loja aberto para o cliente e organizado para a equipe.",
    summary:
      "Site e sistema de uma loja de automóveis. O cliente filtra o estoque e chama no WhatsApp; a equipe cadastra veículos, fotos e preços e registra as saídas.",
    features: [
      "Estoque público com filtros de marca, modelo, ano e preço",
      "Página de cada veículo com contato pelo WhatsApp",
      "Cadastro de veículos com fotos, preços e características",
      "Saída de veículos do estoque em lote",
      "Acessos separados para administradores e vendedores",
    ],
    stack: ["Vue 3", "Quasar", "TypeScript", "Vite", ".NET 10", "SQL Server"],
    year: 2026,
    url: "https://www.topcarautomoveises.com.br/",
    images: {
      desktop: "/projects/topcar/desktop.webp",
      mobile: "/projects/topcar/mobile.webp",
      alt: "Página inicial da TopCar com busca de veículos por marca, modelo e ano",
      cover: {
        src: "/projects/topcar/capa.webp",
        alt: "Fachada de concessionária com dois carros ao pôr do sol",
      },
      gallery: [
        {
          src: "/projects/topcar/estoque.webp",
          alt: "Página de estoque da TopCar com filtros à esquerda e cartões de veículos",
          caption: "No estoque, os filtros só oferecem marcas e modelos que estão disponíveis.",
        },
      ],
    },
    surface: { bg: "#16181b", ink: "#ffffff" },
    layout: "cover",
    demoData: true,
    hideInOffer: true,
  },
  {
    slug: "agropulse",
    name: "AgroPulse",
    category: "Sistema web · Gestão agrícola",
    kind: "Sistema web",
    tagline: "Gestão agrícola integrada, do campo à decisão.",
    summary:
      "Sistema de gestão agrícola integrada. Reúne empresas, unidades e operações, com indicadores para decisão no dia a dia do campo.",
    features: [
      "Gestão integrada de empresas, unidades e operações",
      "Indicadores para decisão",
      "Fluxos pensados para a rotina do campo",
      "Emissão de nota fiscal",
      "Conciliação bancária",
    ],
    stack: ["Vue 3", "Quasar", "TypeScript", ".NET 10", "SQL Server"],
    year: 2026,
    url: "https://www.agropulse.net.br/",
    images: {
      desktop: "/projects/agropulse/desktop.webp",
      mobile: "/projects/agropulse/mobile.webp",
      alt: "Tela de acesso do AgroPulse, com o resumo dos recursos de gestão agrícola",
    },
    surface: { bg: "#143321", ink: "#ffffff" },
    layout: "tile",
  },
  {
    slug: "ag-clinical",
    name: "AG Clinical",
    category: "Plataforma SaaS · Gestão de clínicas",
    kind: "Plataforma SaaS",
    tagline: "A clínica inteira em um só lugar: agenda, prontuário e financeiro.",
    summary:
      "Plataforma para gerenciar a clínica, com agenda, prontuário eletrônico do paciente e financeiro ligado à operação.",
    features: [
      "Agenda e agendamentos integrados",
      "Prontuário eletrônico do paciente",
      "Financeiro conectado à operação",
      "Cadastro aberto e convite de membros por e-mail",
    ],
    stack: ["Vue 3", "Quasar", "FullCalendar", ".NET 10", "SQL Server"],
    year: 2026,
    url: "https://clinical.agcustom.com.br/",
    images: {
      desktop: "/projects/ag-clinical/desktop.webp",
      mobile: "/projects/ag-clinical/mobile.webp",
      alt: "Tela de entrada do AG Clinical com agenda, prontuário e financeiro em destaque",
    },
    surface: { bg: "#087a55", ink: "#ffffff" },
    layout: "tile",
  },
  {
    slug: "vae-mobility",
    name: "VAE Mobility",
    category: "Site institucional e catálogo",
    kind: "Site institucional",
    tagline: "Catálogo de motocicletas e triciclos elétricos com atendimento pelo WhatsApp.",
    summary:
      "Site da VAE Mobility para apresentar motocicletas e triciclos elétricos, com catálogo de modelos e atendimento pelo WhatsApp.",
    features: [
      "Catálogo por categoria: motocicletas e triciclos",
      "Modelos em destaque com preço ou “consulte”",
      "Ficha técnica por modelo: motor, bateria e autonomia",
      "Pedido de orçamento e contato pelo WhatsApp",
      "Perguntas frequentes",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", ".NET 10"],
    year: 2026,
    url: "https://www.vaemobility.com.br/",
    images: {
      desktop: "/projects/vae-mobility/desktop.webp",
      mobile: "/projects/vae-mobility/mobile.webp",
      alt: "Página inicial da VAE Mobility com uma scooter elétrica em destaque",
    },
    surface: { bg: "#20262e", ink: "#ffffff" },
    layout: "row",
  },
  {
    slug: "alexandre-baiocco-trafego",
    name: "Alexandre Baiocco",
    category: "Site institucional · Gestão de tráfego",
    kind: "Site institucional",
    tagline: "Estratégia para transformar atenção em crescimento.",
    summary:
      "Site de gestão de tráfego para negócios locais, marcas e profissionais, com foco em Meta Ads, Google Ads e rastreamento.",
    features: [
      "Apresentação do método: diagnóstico, planejamento, campanhas, medição e otimização",
      "Serviços de Meta Ads, Google Ads e rastreamento",
      "Seção sobre o profissional e perguntas frequentes",
      "Chamada para análise estratégica pelo WhatsApp",
    ],
    stack: ["Vue", "Vite"],
    year: 2026,
    url: "https://trafego.agcustom.com.br/",
    images: {
      desktop: "/projects/alexandre-baiocco-trafego/desktop.webp",
      mobile: "/projects/alexandre-baiocco-trafego/mobile.webp",
      alt: "Página inicial do site de gestão de tráfego de Alexandre Baiocco",
    },
    surface: { bg: "#111214", ink: "#ffffff" },
    layout: "row",
  },
  {
    slug: "psicologa-amanda-rudio",
    name: "Psicóloga Amanda Rudio",
    category: "Site institucional · Saúde mental",
    kind: "Site institucional",
    tagline: "Psicoterapia online com acolhimento, do primeiro clique à primeira sessão.",
    summary:
      "Site de psicoterapia online da psicóloga Amanda Rudio, com foco em autoestima, autoconfiança e atendimento para mulheres adultas e idosas.",
    features: [
      "Apresentação dos serviços e da abordagem terapêutica",
      "Blog com área administrativa para publicar e arquivar posts",
      "Página da mentoria Mulher Radiante",
      "Quiz interativo",
      "Contato direto para agendamento",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    year: 2025,
    url: "https://psi-amanda.rudio1.com.br/",
    images: {
      desktop: "/projects/psicologa-amanda-rudio/desktop.webp",
      mobile: "/projects/psicologa-amanda-rudio/mobile.webp",
      alt: "Página inicial do site da psicóloga Amanda Rudio",
    },
    surface: { bg: "#e9e0f8", ink: "#2f2150" },
    layout: "row",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
