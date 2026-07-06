import BookingCard from "@/components/BookingCard";
import FAQAccordion, { FAQItem } from "@/components/FAQAccordion";
import TestimonialCard, { Testimonial } from "@/components/TestimonialCard";
import { mockPasseios } from "@/data/mock";

const passos = [
  {
    titulo: "Escolha",
    descricao: "Compare os roteiros e escolha o passeio perfeito para o seu grupo.",
    icone: "🗺️",
  },
  {
    titulo: "Reserve",
    descricao: "Selecione data e horário, preencha seus dados e pague por PIX ou cartão.",
    icone: "📅",
  },
  {
    titulo: "Aproveite",
    descricao: "Chegue no ponto de saída e viva Bombinhas de um jeito inesquecível.",
    icone: "🏖️",
  },
];

const galeria = [
  { rotulo: "Praia de Mariscal", gradiente: "from-primary to-primary-light" },
  { rotulo: "Mirante Eco 360°", gradiente: "from-dark to-primary" },
  { rotulo: "Praia da Tainha", gradiente: "from-accent to-primary-light" },
  { rotulo: "Trilha na mata", gradiente: "from-primary-dark to-accent" },
  { rotulo: "Pôr do sol em Zimbros", gradiente: "from-accent-dark to-dark" },
  { rotulo: "Canto Grande", gradiente: "from-primary-light to-accent" },
];

const depoimentos: Testimonial[] = [
  {
    nome: "Patrícia Ramos",
    cidade: "Curitiba/PR",
    estrelas: 5,
    depoimento:
      "Melhor passeio da nossa viagem! O guia conhecia cada cantinho de Bombinhas e as crianças amaram o buggy. O mirante secreto rende fotos incríveis.",
  },
  {
    nome: "Rodrigo Almeida",
    cidade: "São Paulo/SP",
    estrelas: 5,
    depoimento:
      "Fizemos o Mirante Eco 360° no horário das 16h e pegamos um pôr do sol surreal. O café colonial estava delicioso. Valeu cada centavo.",
  },
  {
    nome: "Juliana Ferreira",
    cidade: "Porto Alegre/RS",
    estrelas: 4,
    depoimento:
      "Reserva super fácil pelo site, pagamos por PIX na hora. Só achei o passeio curto — queria que durasse o dia todo!",
  },
];

const faq: FAQItem[] = [
  {
    pergunta: "Posso cancelar ou remarcar minha reserva?",
    resposta:
      "Sim! Cancelamentos até 48 horas antes do passeio têm reembolso total. Remarcações podem ser feitas sem custo até 24 horas antes, sujeitas à disponibilidade.",
  },
  {
    pergunta: "O que devo levar no passeio?",
    resposta:
      "Recomendamos protetor solar, óculos de sol, boné ou chapéu, roupa de banho, toalha e uma garrafa de água. Nos dias mais frescos, leve um casaco leve.",
  },
  {
    pergunta: "E se chover no dia do passeio?",
    resposta:
      "Em caso de chuva forte ou condições inseguras, o passeio é remarcado sem custo para a próxima data disponível, ou reembolsado integralmente se preferir.",
  },
  {
    pergunta: "Quantas pessoas cabem no buggy?",
    resposta:
      "Cada buggy leva até 4 passageiros além do motorista-guia. Grupos maiores podem reservar mais de um buggy para o mesmo horário — saímos em comboio!",
  },
  {
    pergunta: "Crianças podem participar?",
    resposta:
      "Sim, crianças a partir de 4 anos são bem-vindas acompanhadas dos responsáveis. Todos os buggies têm cinto de segurança em todos os assentos.",
  },
  {
    pergunta: "Quais formas de pagamento vocês aceitam?",
    resposta:
      "Aceitamos PIX (com confirmação instantânea) e cartão de crédito. O pagamento é feito online no momento da reserva, sem taxas extras.",
  },
];

export default function Home() {
  return (
    <div id="inicio">
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-primary-dark to-primary px-4 py-20 text-center text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary-light/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Bombinhas · Santa Catarina
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Viva Bombinhas de buggy
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Praias escondidas, mirantes de tirar o fôlego e trilhas pela mata atlântica.
            Reserve online em minutos e saia em comboio com guias locais.
          </p>
          <a
            href="#passeios"
            className="mt-8 inline-block rounded-full bg-accent px-8 py-4 text-base font-bold text-white shadow-lg transition-colors hover:bg-accent-dark"
          >
            Ver passeios disponíveis
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-bold text-dark sm:text-3xl">Como funciona</h2>
        <div className="mt-8 flex flex-col gap-6 md:flex-row">
          {passos.map((passo, indice) => (
            <div
              key={passo.titulo}
              className="flex flex-1 items-start gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-dark/5 md:flex-col md:items-center md:text-center"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl">
                {passo.icone}
              </span>
              <div>
                <p className="text-sm font-semibold text-primary">Passo {indice + 1}</p>
                <h3 className="text-lg font-bold text-dark">{passo.titulo}</h3>
                <p className="mt-1 text-sm text-dark/70">{passo.descricao}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="passeios" className="scroll-mt-20 bg-primary/5 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-dark sm:text-3xl">
            Passeios disponíveis
          </h2>
          <p className="mt-2 text-center text-dark/60">
            Saídas diárias às 09h, 11h, 14h e 16h
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {mockPasseios.map((passeio) => (
              <BookingCard key={passeio.id} passeio={passeio} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <h2 className="px-4 text-center text-2xl font-bold text-dark sm:text-3xl">
          Galeria de fotos
        </h2>
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-auto md:grid md:max-w-6xl md:grid-cols-3 md:overflow-visible">
          {galeria.map((foto) => (
            <div
              key={foto.rotulo}
              className={`flex h-56 w-72 shrink-0 snap-center items-end rounded-2xl bg-gradient-to-br p-4 shadow-md md:w-auto ${foto.gradiente}`}
            >
              <p className="rounded-full bg-dark/60 px-3 py-1 text-xs font-semibold text-white">
                📸 {foto.rotulo}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary/5 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-dark sm:text-3xl">
            Quem foi, recomenda
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {depoimentos.map((depoimento) => (
              <TestimonialCard key={depoimento.nome} {...depoimento} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="text-center text-2xl font-bold text-dark sm:text-3xl">
          Perguntas frequentes
        </h2>
        <div className="mt-8">
          <FAQAccordion itens={faq} />
        </div>
      </section>
    </div>
  );
}
