"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import DatePicker from "@/components/DatePicker";
import TimeSlotSelector from "@/components/TimeSlotSelector";
import PixQRCode from "@/components/PixQRCode";
import { mockDisponibilidades, obterPasseio } from "@/data/mock";
import { PIX_CONFIG } from "@/lib/config";
import { gerarPayloadPix, gerarReferenciaPix } from "@/lib/pix";
import { formatarData, formatarPreco, linkWhatsApp } from "@/lib/utils";

type Etapa = "agenda" | "dados" | "pagamento" | "sucesso";

export default function ReservarPage({
  params,
}: {
  params: { passeioId: string };
}) {
  const passeio = obterPasseio(params.passeioId);

  const [etapa, setEtapa] = useState<Etapa>("agenda");
  const [data, setData] = useState<string | null>(null);
  const [horario, setHorario] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [numeroPessoas, setNumeroPessoas] = useState(1);
  const [copiado, setCopiado] = useState(false);
  const [referencia] = useState(() => gerarReferenciaPix());

  // A disponibilidade mock depende da data do sistema; renderizar o calendário
  // só depois da montagem evita divergência entre o HTML do servidor e o cliente.
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);

  const disponibilidades = useMemo(
    () => mockDisponibilidades.filter((d) => d.passeioId === params.passeioId),
    [params.passeioId]
  );

  const slotsDoDia = useMemo(() => {
    if (!data) return [];
    return (
      disponibilidades.find((d) => d.data === data)?.horariosDisponiveis ?? []
    );
  }, [disponibilidades, data]);

  const slotSelecionado = slotsDoDia.find((s) => s.horario === horario);
  const maximoPessoas = Math.min(
    passeio?.capacidadeMaxima ?? 4,
    slotSelecionado?.vagasDisponiveis ?? passeio?.capacidadeMaxima ?? 4
  );

  if (!passeio) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="text-5xl" aria-hidden="true">🧭</span>
        <h1 className="text-2xl font-bold text-dark">Passeio não encontrado</h1>
        <p className="text-dark/60">
          O passeio que você procura não existe ou saiu de circulação.
        </p>
        <Link
          href="/#passeios"
          className="rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
        >
          Ver passeios disponíveis
        </Link>
      </div>
    );
  }

  const valorTotal = passeio.preco * numeroPessoas;
  const payloadPix = gerarPayloadPix({ valor: valorTotal, txid: referencia });

  async function copiarPix() {
    await navigator.clipboard.writeText(payloadPix);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  const podeAvancar =
    etapa === "agenda"
      ? data !== null && horario !== null
      : etapa === "dados"
        ? nome.trim().length >= 3 && email.includes("@") && telefone.trim().length >= 8
        : true;

  function avancar() {
    if (etapa === "agenda") setEtapa("dados");
    else if (etapa === "dados") setEtapa("pagamento");
    else if (etapa === "pagamento") setEtapa("sucesso");
  }

  function voltar() {
    if (etapa === "dados") setEtapa("agenda");
    else if (etapa === "pagamento") setEtapa("dados");
  }

  const mensagemComprovante =
    `Olá! Acabei de fazer o PIX da minha reserva 🚙\n\n` +
    `Referência: ${referencia}\n` +
    `Passeio: ${passeio.nome}\n` +
    `Data: ${data ? formatarData(data) : ""} às ${horario}\n` +
    `Pessoas: ${numeroPessoas}\n` +
    `Nome: ${nome}\n` +
    `Total: ${formatarPreco(valorTotal)}\n\n` +
    `Segue o comprovante em anexo.`;

  if (etapa === "sucesso") {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <div className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-dark/5 sm:p-8">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-3xl">
            ✅
          </span>
          <h1 className="mt-4 text-2xl font-bold text-dark">Reserva recebida!</h1>
          <p className="mt-2 text-sm text-dark/60">
            Falta só um passo: envie o comprovante do PIX no WhatsApp para
            confirmarmos sua vaga. Referência <strong>{referencia}</strong>.
          </p>

          <dl className="mt-6 space-y-2 rounded-xl bg-primary/5 p-4 text-left text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-dark/60">Passeio</dt>
              <dd className="font-semibold text-dark">{passeio.nome}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dark/60">Data</dt>
              <dd className="font-semibold text-dark">{data ? formatarData(data) : "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dark/60">Horário</dt>
              <dd className="font-semibold text-dark">{horario}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dark/60">Pessoas</dt>
              <dd className="font-semibold text-dark">{numeroPessoas}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dark/60">Saída</dt>
              <dd className="text-right font-semibold text-dark">{passeio.localSaida}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-dark/10 pt-2">
              <dt className="text-dark/60">Total (PIX)</dt>
              <dd className="font-bold text-primary">{formatarPreco(valorTotal)}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={linkWhatsApp(mensagemComprovante)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-6 py-3 font-bold text-white transition-colors hover:brightness-95"
            >
              Enviar comprovante no WhatsApp
            </a>
            <button
              type="button"
              className="rounded-full border border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              📅 Adicionar ao calendário
            </button>
            <Link href="/" className="text-sm text-dark/50 hover:text-primary">
              Voltar ao início
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const resumo = (
    <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-dark/5">
      <h2 className="font-bold text-dark">Resumo da reserva</h2>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-dark/60">Passeio</dt>
          <dd className="font-semibold text-dark">{passeio.nome}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-dark/60">Duração</dt>
          <dd className="text-dark">{passeio.duracao}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-dark/60">Data</dt>
          <dd className="text-dark">{data ? formatarData(data) : "—"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-dark/60">Horário</dt>
          <dd className="text-dark">{horario ?? "—"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-dark/60">Pessoas</dt>
          <dd className="text-dark">{numeroPessoas}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-dark/10 pt-2">
          <dt className="font-semibold text-dark">Total</dt>
          <dd className="text-lg font-bold text-primary">{formatarPreco(valorTotal)}</dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={avancar}
        disabled={!podeAvancar}
        className="mt-4 hidden w-full rounded-full bg-accent px-6 py-3 font-bold text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-40 md:block"
      >
        {etapa === "pagamento" ? "Já fiz o pagamento" : "Continuar"}
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 pb-32 md:pb-12">
      <nav className="mb-4 text-sm text-dark/50">
        <Link href="/#passeios" className="hover:text-primary">← Passeios</Link>
      </nav>

      <h1 className="text-2xl font-bold text-dark sm:text-3xl">
        Reservar: {passeio.nome}
      </h1>
      <p className="mt-1 text-sm text-dark/60">
        {formatarPreco(passeio.preco)} por pessoa · {passeio.duracao} · saída de {passeio.localSaida}
      </p>

      <ol className="mt-6 flex gap-2 text-xs font-semibold">
        {(["agenda", "dados", "pagamento"] as const).map((nomeEtapa, i) => {
          const rotulos = { agenda: "Data e horário", dados: "Seus dados", pagamento: "Pagamento" };
          const ativa = etapa === nomeEtapa;
          const concluida =
            (etapa === "dados" && nomeEtapa === "agenda") ||
            (etapa === "pagamento" && nomeEtapa !== "pagamento");
          return (
            <li
              key={nomeEtapa}
              className={`flex-1 rounded-full px-3 py-2 text-center ${
                ativa
                  ? "bg-primary text-white"
                  : concluida
                    ? "bg-primary/15 text-primary-dark"
                    : "bg-dark/5 text-dark/40"
              }`}
            >
              {i + 1}. {rotulos[nomeEtapa]}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {etapa === "agenda" && (
            <>
              <section>
                <h2 className="mb-3 font-bold text-dark">Escolha a data</h2>
                {montado ? (
                  <DatePicker
                    disponibilidades={disponibilidades}
                    dataSelecionada={data}
                    aoSelecionar={(novaData) => {
                      setData(novaData);
                      setHorario(null);
                    }}
                  />
                ) : (
                  <div className="h-80 animate-pulse rounded-2xl bg-dark/5" />
                )}
              </section>

              {data && (
                <section>
                  <h2 className="mb-3 font-bold text-dark">Escolha o horário</h2>
                  <TimeSlotSelector
                    slots={slotsDoDia}
                    horarioSelecionado={horario}
                    aoSelecionar={(novoHorario) => {
                      setHorario(novoHorario);
                      const slot = slotsDoDia.find((s) => s.horario === novoHorario);
                      if (slot && numeroPessoas > slot.vagasDisponiveis) {
                        setNumeroPessoas(slot.vagasDisponiveis);
                      }
                    }}
                  />
                </section>
              )}
            </>
          )}

          {etapa === "dados" && (
            <section className="space-y-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-dark/5">
              <div>
                <label htmlFor="nome" className="mb-1 block text-sm font-semibold text-dark">
                  Nome completo
                </label>
                <input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full rounded-xl border border-dark/15 px-4 py-3 text-dark outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-semibold text-dark">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="w-full rounded-xl border border-dark/15 px-4 py-3 text-dark outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="telefone" className="mb-1 block text-sm font-semibold text-dark">
                  Telefone (WhatsApp)
                </label>
                <input
                  id="telefone"
                  type="tel"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  placeholder="(47) 99999-9999"
                  className="w-full rounded-xl border border-dark/15 px-4 py-3 text-dark outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <span className="mb-1 block text-sm font-semibold text-dark">
                  Número de pessoas
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setNumeroPessoas((n) => Math.max(1, n - 1))}
                    aria-label="Diminuir pessoas"
                    className="h-11 w-11 rounded-full border border-primary/40 text-xl font-bold text-primary hover:bg-primary/5"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-xl font-bold text-dark">
                    {numeroPessoas}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNumeroPessoas((n) => Math.min(maximoPessoas, n + 1))}
                    aria-label="Aumentar pessoas"
                    className="h-11 w-11 rounded-full border border-primary/40 text-xl font-bold text-primary hover:bg-primary/5"
                  >
                    +
                  </button>
                  <span className="text-xs text-dark/50">
                    máx. {maximoPessoas} para este horário
                  </span>
                </div>
              </div>
            </section>
          )}

          {etapa === "pagamento" && (
            <section className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-dark/5">
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">⚡</span>
                <div>
                  <h2 className="font-bold text-dark">Pagamento via PIX</h2>
                  <p className="text-xs text-dark/50">
                    Sem taxas · confirmação pelo WhatsApp
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center text-center">
                {montado ? (
                  <PixQRCode payload={payloadPix} />
                ) : (
                  <div className="h-48 w-48 animate-pulse rounded-xl bg-dark/5" />
                )}
                <p className="mt-3 text-2xl font-extrabold text-primary">
                  {formatarPreco(valorTotal)}
                </p>
                <p className="mt-1 text-xs text-dark/50">
                  Chave PIX: {PIX_CONFIG.chave} · Ref: {referencia}
                </p>
              </div>

              <button
                type="button"
                onClick={copiarPix}
                className="mt-4 w-full rounded-full border border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary/5"
              >
                {copiado ? "Código copiado! ✅" : "Copiar código PIX (copia e cola)"}
              </button>

              <ol className="mt-5 space-y-2 rounded-xl bg-primary/5 p-4 text-left text-sm text-dark/70">
                <li>1. Pague pelo QR Code ou pelo código copia e cola no app do seu banco.</li>
                <li>2. Toque em &ldquo;Já fiz o pagamento&rdquo;.</li>
                <li>3. Envie o comprovante no WhatsApp — sua vaga é confirmada na hora.</li>
              </ol>
            </section>
          )}

          {etapa !== "agenda" && (
            <button
              type="button"
              onClick={voltar}
              className="text-sm font-semibold text-dark/50 hover:text-primary"
            >
              ← Voltar
            </button>
          )}
        </div>

        <aside className="hidden md:block">
          <div className="sticky top-20">{resumo}</div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-14 z-30 border-t border-dark/10 bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex items-center justify-between gap-4 pb-[env(safe-area-inset-bottom)]">
          <div>
            <p className="text-xs text-dark/50">
              {numeroPessoas} {numeroPessoas === 1 ? "pessoa" : "pessoas"}
            </p>
            <p className="text-xl font-extrabold text-primary">{formatarPreco(valorTotal)}</p>
          </div>
          <button
            type="button"
            onClick={avancar}
            disabled={!podeAvancar}
            className="rounded-full bg-accent px-8 py-3 font-bold text-white shadow-md transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            {etapa === "pagamento" ? "Já paguei" : "Continuar"}
          </button>
        </div>
      </div>
    </div>
  );
}
