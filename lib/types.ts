export interface Passeio {
  id: string;
  nome: string;
  slug: string;
  descricao: string;
  descricaoCurta: string;
  preco: number;
  duracao: string;
  imagens: string[];
  destaques: string[];
  capacidadeMaxima: number;
  localSaida: string;
  incluso: string[];
  avaliacaoMedia: number;
  totalAvaliacoes: number;
}

export type ReservaStatus =
  | 'pendente'
  | 'confirmada'
  | 'cancelada'
  | 'concluida'
  | 'pago';

export type FormaPagamento = 'pix' | 'cartao';

export interface Reserva {
  id: string;
  passeioId: string;
  clienteNome: string;
  clienteEmail: string;
  clienteTelefone: string;
  data: string;
  horario: string;
  numeroPessoas: number;
  valorTotal: number;
  status: ReservaStatus;
  formaPagamento: FormaPagamento;
  criadoEm: string;
}

export interface HorarioSlot {
  horario: string;
  vagasDisponiveis: number;
  disponivel: boolean;
}

export interface Disponibilidade {
  passeioId: string;
  data: string;
  horariosDisponiveis: HorarioSlot[];
}
