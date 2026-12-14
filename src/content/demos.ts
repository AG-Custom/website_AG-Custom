// Dados fictícios das demonstrações da home. Nada aqui vem de clientes reais.

// ---------- Pedidos (inspirada na Ceci's Chicken) ----------
export type Produto = {
  id: string;
  nome: string;
  foto: string;
  preco: number;
  categoria: string;
  /** Quantidade já na sacola quando a demo abre. */
  inicial: number;
};

export type Pedido = {
  id: number;
  cliente: string;
  itens: string[];
  total: number;
  entrega: boolean;
  pagamento: string;
  fase: number;
  recusado?: boolean;
};

export const pedidos = {
  categorias: ["Lanches", "Para dividir", "Extras"],
  produtos: [
    { id: "burger", nome: "Burger de frango", foto: "/demo/burger.webp", preco: 29.9, categoria: "Lanches", inicial: 1 },
    { id: "tiras", nome: "Caixa de tiras", foto: "/demo/tiras.webp", preco: 34.9, categoria: "Lanches", inicial: 0 },
    { id: "combo", nome: "Combo da mesa", foto: "/demo/combo.webp", preco: 89.9, categoria: "Para dividir", inicial: 0 },
    { id: "balde", nome: "Porção de coxas", foto: "/demo/balde.webp", preco: 59.9, categoria: "Para dividir", inicial: 0 },
    { id: "batata", nome: "Batata", foto: "/demo/batata.webp", preco: 14.9, categoria: "Extras", inicial: 1 },
    { id: "refri", nome: "Refrigerante", foto: "/demo/refri.webp", preco: 6.9, categoria: "Extras", inicial: 0 },
  ] as Produto[],
  molhos: [
    { nome: "Barbecue", foto: "/demo/molho-barbecue.webp" },
    { nome: "Chipotle", foto: "/demo/molho-chipotle.webp" },
    { nome: "Maionese verde", foto: "/demo/molho-verde.webp" },
  ],
  pagamentos: ["Pix", "Cartão", "Dinheiro"],
  taxaEntrega: 6,
  fidelidade: { pontos: 120, custo: 100, desconto: 10 },
  fases: {
    entrega: ["Novo", "Em preparo", "Saiu para entrega", "Entregue"],
    retirada: ["Novo", "Em preparo", "Pronto para retirar", "Retirado"],
  },
  acoes: {
    entrega: ["Aceitar", "Despachar", "Entregar"],
    retirada: ["Aceitar", "Avisar", "Entregar"],
  },
  avisos: {
    entrega: [
      "Recebemos o seu pedido.",
      "Pedido aceito. Já está na cozinha.",
      "Saiu para entrega.",
      "Entregue. Bom apetite!",
    ],
    retirada: [
      "Recebemos o seu pedido.",
      "Pedido aceito. Já está na cozinha.",
      "Pronto. Pode vir buscar.",
      "Retirado. Bom apetite!",
    ],
  },
  fila: [
    { id: 127, cliente: "Marina", itens: ["1 Burger de frango", "2 Batata"], total: 65.7, entrega: true, pagamento: "Pix", fase: 1 },
    { id: 126, cliente: "Rafael", itens: ["1 Caixa de tiras"], total: 34.9, entrega: false, pagamento: "Cartão", fase: 2 },
    { id: 125, cliente: "Dona Lúcia", itens: ["1 Combo da mesa"], total: 95.9, entrega: true, pagamento: "Dinheiro", fase: 3 },
    { id: 124, cliente: "Caio", itens: ["2 Burger de frango", "2 Refrigerante"], total: 79.6, entrega: true, pagamento: "Pix", fase: 3 },
  ] as Pedido[],
};

// ---------- Financeiro (inspirada no AgroPulse) ----------
export type Lancamento = {
  id: number;
  nome: string;
  categoria: string;
  unidade: string;
  valor: number;
  conferido: boolean;
};

export type Conta = {
  id: number;
  nome: string;
  categoria: string;
  unidade: string;
  valor: number;
  vence: string;
};

export type Nota = { id: number; nome: string; cliente: string; unidade: string; valor: number; numero?: number };

export const financeiro = {
  unidades: ["Santa Rita", "Boa Vista"],
  saldoInicial: { "Santa Rita": 12400, "Boa Vista": 6200 } as Record<string, number>,
  categorias: ["Insumos", "Combustível", "Frete", "Equipe", "Outros"],
  lancamentos: [
    { id: 1, nome: "Venda de café, 40 sacas", categoria: "Vendas", unidade: "Santa Rita", valor: 52400, conferido: false },
    { id: 2, nome: "Compra de adubo", categoria: "Insumos", unidade: "Santa Rita", valor: -8750, conferido: false },
    { id: 3, nome: "Diesel", categoria: "Combustível", unidade: "Boa Vista", valor: -2980, conferido: false },
    { id: 4, nome: "Frete da safra", categoria: "Frete", unidade: "Boa Vista", valor: -1320, conferido: true },
  ] as Lancamento[],
  contas: [
    { id: 1, nome: "Diárias da colheita", categoria: "Equipe", unidade: "Santa Rita", valor: -4600, vence: "Vence hoje" },
    { id: 2, nome: "Venda de pimenta, 12 sacas", categoria: "Vendas", unidade: "Boa Vista", valor: 9840, vence: "Vence amanhã" },
    { id: 3, nome: "Peças do trator", categoria: "Outros", unidade: "Boa Vista", valor: -1870, vence: "Vence em 5 dias" },
  ] as Conta[],
  notas: [
    { id: 1, nome: "Café, 40 sacas", cliente: "Cooperativa Serra Alta", unidade: "Santa Rita", valor: 52400 },
    { id: 2, nome: "Pimenta, 12 sacas", cliente: "Armazém Litoral", unidade: "Boa Vista", valor: 9840 },
    { id: 3, nome: "Café, 15 sacas", cliente: "Torrefação do Porto", unidade: "Santa Rita", valor: 19650, numero: 1042 },
  ] as Nota[],
};

// ---------- Agenda (inspirada no AG Clinical) ----------
/** 0 agendada, 1 confirmada, 2 em atendimento, 3 atendida. */
export type Consulta = {
  id: number;
  dia: string;
  profissional: string;
  hora: string;
  paciente: string;
  tipo: string;
  fase: number;
  pago: boolean;
};

export type Paciente = { nome: string; convenio: string; historico: { quando: string; texto: string }[] };

export const agenda = {
  profissionais: ["Dra. Helena", "Dr. Marcos"],
  dias: ["Seg", "Ter", "Qua", "Qui", "Sex"],
  horarios: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"],
  fases: ["Agendada", "Confirmada", "Em atendimento", "Atendida"],
  acoes: ["Confirmar", "Atender", "Concluir"],
  tipos: [
    { nome: "Consulta", valor: 180 },
    { nome: "Primeira consulta", valor: 250 },
    { nome: "Retorno", valor: 90 },
  ],
  pacientes: [
    {
      nome: "Paula Reis",
      convenio: "Particular",
      historico: [
        { quando: "Há 3 meses", texto: "Primeira consulta. Pediu exames de rotina." },
        { quando: "Há 1 mês", texto: "Trouxe os exames. Sem alterações." },
      ],
    },
    {
      nome: "Jonas Melo",
      convenio: "Convênio",
      historico: [{ quando: "Há 2 semanas", texto: "Consulta de acompanhamento. Voltar para retorno." }],
    },
    { nome: "Lia Campos", convenio: "Particular", historico: [{ quando: "Há 6 meses", texto: "Avaliação anual." }] },
    { nome: "Caio Dutra", convenio: "Convênio", historico: [] },
    { nome: "Bruna Dias", convenio: "Particular", historico: [] },
  ] as Paciente[],
  consultas: [
    { id: 1, dia: "Seg", profissional: "Dra. Helena", hora: "08:00", paciente: "Paula Reis", tipo: "Consulta", fase: 3, pago: true },
    { id: 2, dia: "Seg", profissional: "Dra. Helena", hora: "10:00", paciente: "Jonas Melo", tipo: "Retorno", fase: 1, pago: false },
    { id: 3, dia: "Seg", profissional: "Dra. Helena", hora: "14:00", paciente: "Lia Campos", tipo: "Consulta", fase: 0, pago: false },
    { id: 4, dia: "Seg", profissional: "Dr. Marcos", hora: "09:00", paciente: "Bruna Dias", tipo: "Primeira consulta", fase: 3, pago: false },
    { id: 5, dia: "Seg", profissional: "Dr. Marcos", hora: "15:00", paciente: "Caio Dutra", tipo: "Consulta", fase: 0, pago: false },
    { id: 6, dia: "Ter", profissional: "Dra. Helena", hora: "09:00", paciente: "Bruna Dias", tipo: "Retorno", fase: 0, pago: false },
    { id: 7, dia: "Ter", profissional: "Dr. Marcos", hora: "11:00", paciente: "Paula Reis", tipo: "Consulta", fase: 1, pago: false },
    { id: 8, dia: "Qua", profissional: "Dra. Helena", hora: "16:00", paciente: "Caio Dutra", tipo: "Primeira consulta", fase: 0, pago: false },
    { id: 9, dia: "Qui", profissional: "Dr. Marcos", hora: "08:00", paciente: "Lia Campos", tipo: "Consulta", fase: 0, pago: false },
    { id: 10, dia: "Sex", profissional: "Dra. Helena", hora: "11:00", paciente: "Paula Reis", tipo: "Retorno", fase: 0, pago: false },
  ] as Consulta[],
};
