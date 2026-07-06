"use client";

import { useMemo, useState } from "react";
import { Disponibilidade } from "@/lib/types";

interface DatePickerProps {
  disponibilidades: Disponibilidade[];
  dataSelecionada: string | null;
  aoSelecionar: (data: string) => void;
}

const DIAS_SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];

function chaveMes(ano: number, mes: number): string {
  return `${ano}-${String(mes + 1).padStart(2, "0")}`;
}

export default function DatePicker({
  disponibilidades,
  dataSelecionada,
  aoSelecionar,
}: DatePickerProps) {
  const diasDisponiveis = useMemo(() => {
    const mapa = new Map<string, boolean>();
    for (const disp of disponibilidades) {
      mapa.set(disp.data, disp.horariosDisponiveis.some((h) => h.disponivel));
    }
    return mapa;
  }, [disponibilidades]);

  const meses = useMemo(() => {
    const unicos: { ano: number; mes: number }[] = [];
    for (const data of Array.from(diasDisponiveis.keys()).sort()) {
      const [ano, mes] = data.split("-").map(Number);
      if (!unicos.some((m) => m.ano === ano && m.mes === mes - 1)) {
        unicos.push({ ano, mes: mes - 1 });
      }
    }
    return unicos;
  }, [diasDisponiveis]);

  const [indiceMes, setIndiceMes] = useState(0);

  if (meses.length === 0) return null;

  const { ano, mes } = meses[Math.min(indiceMes, meses.length - 1)];
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const nomeMes = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(new Date(ano, mes, 1));

  return (
    <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-dark/5">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIndiceMes((i) => Math.max(0, i - 1))}
          disabled={indiceMes === 0}
          aria-label="Mês anterior"
          className="rounded-full p-2 text-dark/60 hover:bg-primary/10 disabled:opacity-30"
        >
          ‹
        </button>
        <p className="font-semibold capitalize text-dark">{nomeMes}</p>
        <button
          type="button"
          onClick={() => setIndiceMes((i) => Math.min(meses.length - 1, i + 1))}
          disabled={indiceMes >= meses.length - 1}
          aria-label="Próximo mês"
          className="rounded-full p-2 text-dark/60 hover:bg-primary/10 disabled:opacity-30"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-dark/40">
        {DIAS_SEMANA.map((dia, i) => (
          <span key={`${dia}-${i}`} className="py-1">
            {dia}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: primeiroDiaSemana }, (_, i) => (
          <span key={`vazio-${i}`} />
        ))}
        {Array.from({ length: totalDias }, (_, i) => {
          const dia = i + 1;
          const dataISO = `${chaveMes(ano, mes)}-${String(dia).padStart(2, "0")}`;
          const disponivel = diasDisponiveis.get(dataISO) === true;
          const foraDaJanela = !diasDisponiveis.has(dataISO);
          const selecionado = dataSelecionada === dataISO;

          return (
            <button
              key={dataISO}
              type="button"
              disabled={!disponivel}
              onClick={() => aoSelecionar(dataISO)}
              aria-pressed={selecionado}
              className={`aspect-square rounded-lg text-sm font-medium transition-colors ${
                selecionado
                  ? "bg-primary text-white shadow"
                  : disponivel
                    ? "bg-primary/10 text-primary-dark hover:bg-primary/25"
                    : foraDaJanela
                      ? "text-dark/20"
                      : "bg-dark/5 text-dark/25 line-through"
              }`}
            >
              {dia}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-4 text-xs text-dark/60">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-primary/20" /> Disponível
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-dark/10" /> Esgotado
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-primary" /> Selecionado
        </span>
      </div>
    </div>
  );
}
