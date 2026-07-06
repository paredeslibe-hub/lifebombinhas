"use client";

import { useState } from "react";
import { mockReservas, obterPasseio } from "@/data/mock";
import { Reserva, ReservaStatus } from "@/lib/types";
import { formatarData, formatarPreco, linkWhatsApp } from "@/lib/utils";

// Gate de demonstração apenas para o MVP — em produção é obrigatório
// substituir por autenticação real (ex.: NextAuth) no servidor.
const SENHA_DEMO = "bombinhas2026";

const ESTILO_STATUS: Record<ReservaStatus, string> = {
  pendente: "bg-accent/15 text-accent-dark",
  confirmada: "bg-primary/15 text-primary-dark",
  pago: "bg-emerald-100 text-emerald-700",
  concluida: "bg-dark/10 text-dark/70",
  cancelada: "bg-red-100 text-red-700",
};

function StatusBadge({ status }: { status: ReservaStatus }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${ESTILO_STATUS[status]}`}
    >
      {status}
    </span>
  );
}

function mensagemWhatsApp(reserva: Reserva): string {
  const passeio = obterPasseio(reserva.passeioId);
  return (
    `Olá, ${reserva.clienteNome}! Aqui é da Life Bombinhas 🏖️\n\n` +
    `Sobre sua reserva ${reserva.id}:\n` +
    `Passeio: ${passeio?.nome ?? reserva.passeioId}\n` +
    `Data: ${formatarData(reserva.data)} às ${reserva.horario}\n` +
    `Pessoas: ${reserva.numeroPessoas}\n` +
    `Valor: ${formatarPreco(reserva.valorTotal)}`
  );
}

export default function AdminPage() {
  const [senha, setSenha] = useState("");
  const [autenticado, setAutenticado] = useState(false);
  const [erro, setErro] = useState(false);

  if (!autenticado) {
    return (
      <div className="mx-auto max-w-sm px-4 py-20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (senha === SENHA_DEMO) setAutenticado(true);
            else setErro(true);
          }}
          className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-dark/5"
        >
          <h1 className="text-xl font-bold text-dark">Área administrativa</h1>
          <p className="mt-1 text-sm text-dark/60">
            Acesso restrito. Digite a senha para continuar.
          </p>
          <input
            type="password"
            value={senha}
            onChange={(e) => {
              setSenha(e.target.value);
              setErro(false);
            }}
            placeholder="Senha"
            aria-label="Senha"
            className="mt-4 w-full rounded-xl border border-dark/15 px-4 py-3 text-dark outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {erro && <p className="mt-2 text-sm text-red-600">Senha incorreta.</p>}
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-dark"
          >
            Entrar
          </button>
          <p className="mt-3 text-center text-xs text-dark/40">
            Demo MVP: senha “{SENHA_DEMO}”
          </p>
        </form>
      </div>
    );
  }

  const reservasFaturadas = mockReservas.filter((r) =>
    ["confirmada", "pago", "concluida"].includes(r.status)
  );
  const receitaTotal = reservasFaturadas.reduce((soma, r) => soma + r.valorTotal, 0);

  const mesAtual = new Date().toISOString().slice(0, 7);
  const reservasDoMes = mockReservas.filter((r) => r.criadoEm.startsWith(mesAtual));
  const pendentes = mockReservas.filter((r) => r.status === "pendente").length;
  const totalPessoas = reservasFaturadas.reduce((soma, r) => soma + r.numeroPessoas, 0);

  const estatisticas = [
    { rotulo: "Receita confirmada", valor: formatarPreco(receitaTotal) },
    { rotulo: "Reservas no mês", valor: String(reservasDoMes.length) },
    { rotulo: "Pendentes", valor: String(pendentes) },
    { rotulo: "Passageiros", valor: String(totalPessoas) },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-dark sm:text-3xl">Painel de reservas</h1>
      <p className="mt-1 text-sm text-dark/60">Visão geral das reservas (dados de demonstração)</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {estatisticas.map((stat) => (
          <div key={stat.rotulo} className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-dark/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-dark/50">
              {stat.rotulo}
            </p>
            <p className="mt-1 text-xl font-extrabold text-dark sm:text-2xl">{stat.valor}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-4 md:hidden">
        {mockReservas.map((reserva) => {
          const passeio = obterPasseio(reserva.passeioId);
          return (
            <article
              key={reserva.id}
              className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-dark/5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-dark">{reserva.clienteNome}</p>
                  <p className="text-xs text-dark/50">{reserva.id}</p>
                </div>
                <StatusBadge status={reserva.status} />
              </div>
              <dl className="mt-3 space-y-1 text-sm text-dark/70">
                <div className="flex justify-between">
                  <dt>Passeio</dt>
                  <dd className="font-medium text-dark">{passeio?.nome}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Data</dt>
                  <dd>{formatarData(reserva.data)} · {reserva.horario}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Pessoas</dt>
                  <dd>{reserva.numeroPessoas}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Valor</dt>
                  <dd className="font-bold text-primary">{formatarPreco(reserva.valorTotal)}</dd>
                </div>
              </dl>
              <a
                href={linkWhatsApp(mensagemWhatsApp(reserva), reserva.clienteTelefone)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block rounded-full bg-[#25D366] px-4 py-2 text-center text-sm font-bold text-white"
              >
                Enviar WhatsApp
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-8 hidden overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-dark/5 md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-primary/5 text-xs font-semibold uppercase tracking-wide text-dark/60">
            <tr>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Passeio</th>
              <th className="px-4 py-3">Data / horário</th>
              <th className="px-4 py-3">Pessoas</th>
              <th className="px-4 py-3">Valor</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark/5">
            {mockReservas.map((reserva) => {
              const passeio = obterPasseio(reserva.passeioId);
              return (
                <tr key={reserva.id} className="hover:bg-primary/5">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-dark">{reserva.clienteNome}</p>
                    <p className="text-xs text-dark/50">{reserva.clienteEmail}</p>
                  </td>
                  <td className="px-4 py-3 text-dark/80">{passeio?.nome}</td>
                  <td className="px-4 py-3 text-dark/80">
                    {formatarData(reserva.data)}
                    <span className="text-dark/50"> · {reserva.horario}</span>
                  </td>
                  <td className="px-4 py-3 text-dark/80">{reserva.numeroPessoas}</td>
                  <td className="px-4 py-3 font-bold text-primary">
                    {formatarPreco(reserva.valorTotal)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={reserva.status} />
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={linkWhatsApp(mensagemWhatsApp(reserva), reserva.clienteTelefone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white hover:brightness-95"
                    >
                      WhatsApp
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
