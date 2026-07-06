import { Disponibilidade, Passeio, Reserva } from '@/lib/types';
import { paraDataISO } from '@/lib/utils';

export const mockPasseios: Passeio[] = [
  {
    id: 'rota-das-praias',
    nome: 'Rota das Praias',
    slug: 'rota-das-praias',
    descricao:
      'Percorra as praias mais bonitas de Bombinhas em um buggy 4x4 com guia local. Passamos por Mariscal, Canto Grande, Praia da Tainha e Praia de Zimbros, com paradas para fotos, banho de mar e um mirante secreto que só os nativos conhecem. Ideal para famílias e grupos de amigos que querem conhecer a península inteira em uma manhã ou tarde.',
    descricaoCurta:
      'As 6 praias mais bonitas de Bombinhas em um só passeio, com paradas para fotos e banho de mar.',
    preco: 300,
    duracao: '3 horas',
    imagens: [
      '/images/rota-das-praias-1.jpg',
      '/images/rota-das-praias-2.jpg',
      '/images/rota-das-praias-3.jpg',
    ],
    destaques: [
      '6 praias em um único roteiro',
      'Parada para banho na Praia da Tainha',
      'Mirante secreto com vista panorâmica',
      'Guia local com histórias da região',
      'Fotos incluídas durante o passeio',
    ],
    capacidadeMaxima: 4,
    localSaida: 'Av. Leopoldo Zarling, 1200 — Centro de Bombinhas',
    incluso: ['Buggy com motorista-guia', 'Água mineral', 'Seguro passageiro'],
    avaliacaoMedia: 4.9,
    totalAvaliacoes: 127,
  },
  {
    id: 'mirante-eco-360',
    nome: 'Mirante Eco 360°',
    slug: 'mirante-eco-360',
    descricao:
      'Uma aventura off-road até o ponto mais alto de Bombinhas. Subimos trilhas de terra pela mata atlântica até o Mirante Eco 360°, de onde se avista toda a península, a Reserva Biológica do Arvoredo e, em dias limpos, até Balneário Camboriú. Inclui parada na Praia de Zimbros para um café colonial com produtos da região. Perfeito para quem busca adrenalina e as melhores fotos da viagem.',
    descricaoCurta:
      'Aventura off-road até o ponto mais alto da península, com vista 360° e café colonial incluso.',
    preco: 350,
    duracao: '4 horas',
    imagens: [
      '/images/mirante-eco-360-1.jpg',
      '/images/mirante-eco-360-2.jpg',
      '/images/mirante-eco-360-3.jpg',
    ],
    destaques: [
      'Vista 360° do ponto mais alto de Bombinhas',
      'Trilha off-road pela mata atlântica',
      'Café colonial com produtos da região',
      'Pôr do sol imperdível na saída das 16h',
      'Grupos pequenos, experiência exclusiva',
    ],
    capacidadeMaxima: 4,
    localSaida: 'Av. Leopoldo Zarling, 1200 — Centro de Bombinhas',
    incluso: [
      'Buggy com motorista-guia',
      'Café colonial',
      'Água mineral',
      'Seguro passageiro',
    ],
    avaliacaoMedia: 5.0,
    totalAvaliacoes: 89,
  },
];

function dataRelativa(dias: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return paraDataISO(d);
}

export const mockReservas: Reserva[] = [
  {
    id: 'RES-2026-0001',
    passeioId: 'rota-das-praias',
    clienteNome: 'Mariana Souza',
    clienteEmail: 'mariana.souza@gmail.com',
    clienteTelefone: '5547988112233',
    data: dataRelativa(2),
    horario: '09:00',
    numeroPessoas: 3,
    valorTotal: 900,
    status: 'confirmada',
    formaPagamento: 'pix',
    criadoEm: dataRelativa(-3),
  },
  {
    id: 'RES-2026-0002',
    passeioId: 'mirante-eco-360',
    clienteNome: 'Carlos Eduardo Lima',
    clienteEmail: 'cadu.lima@hotmail.com',
    clienteTelefone: '5511976554433',
    data: dataRelativa(5),
    horario: '16:00',
    numeroPessoas: 2,
    valorTotal: 700,
    status: 'pendente',
    formaPagamento: 'cartao',
    criadoEm: dataRelativa(-1),
  },
  {
    id: 'RES-2026-0003',
    passeioId: 'rota-das-praias',
    clienteNome: 'Fernanda Oliveira',
    clienteEmail: 'fe.oliveira@outlook.com',
    clienteTelefone: '5548999887766',
    data: dataRelativa(-7),
    horario: '14:00',
    numeroPessoas: 4,
    valorTotal: 1200,
    status: 'concluida',
    formaPagamento: 'pix',
    criadoEm: dataRelativa(-15),
  },
  {
    id: 'RES-2026-0004',
    passeioId: 'mirante-eco-360',
    clienteNome: 'João Pedro Martins',
    clienteEmail: 'jp.martins@gmail.com',
    clienteTelefone: '5541987665544',
    data: dataRelativa(1),
    horario: '11:00',
    numeroPessoas: 2,
    valorTotal: 700,
    status: 'cancelada',
    formaPagamento: 'cartao',
    criadoEm: dataRelativa(-6),
  },
  {
    id: 'RES-2026-0005',
    passeioId: 'rota-das-praias',
    clienteNome: 'Ana Beatriz Costa',
    clienteEmail: 'anabia.costa@gmail.com',
    clienteTelefone: '5547991234567',
    data: dataRelativa(10),
    horario: '09:00',
    numeroPessoas: 4,
    valorTotal: 1200,
    status: 'pago',
    formaPagamento: 'pix',
    criadoEm: dataRelativa(-2),
  },
];

export const HORARIOS_PADRAO = ['09:00', '11:00', '14:00', '16:00'];

// Hash determinístico: evita divergência entre render no servidor e no cliente
// (Math.random geraria disponibilidades diferentes e quebraria a hidratação).
function hashSemente(texto: string): number {
  let hash = 0;
  for (let i = 0; i < texto.length; i++) {
    hash = (hash * 31 + texto.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function gerarDisponibilidades(): Disponibilidade[] {
  const disponibilidades: Disponibilidade[] = [];

  for (const passeio of mockPasseios) {
    for (let dia = 0; dia < 30; dia++) {
      const data = dataRelativa(dia);
      const horariosDisponiveis = HORARIOS_PADRAO.map((horario) => {
        const semente = hashSemente(`${passeio.id}|${data}|${horario}`);
        const lotado = semente % 10 < 3;
        const vagas = lotado ? 0 : (semente % passeio.capacidadeMaxima) + 1;
        return {
          horario,
          vagasDisponiveis: vagas,
          disponivel: vagas > 0,
        };
      });
      disponibilidades.push({ passeioId: passeio.id, data, horariosDisponiveis });
    }
  }

  return disponibilidades;
}

export const mockDisponibilidades: Disponibilidade[] = gerarDisponibilidades();

export function obterPasseio(id: string): Passeio | undefined {
  return mockPasseios.find((p) => p.id === id);
}

export function obterDisponibilidade(
  passeioId: string,
  data: string
): Disponibilidade | undefined {
  return mockDisponibilidades.find(
    (d) => d.passeioId === passeioId && d.data === data
  );
}
