"use client";

import { HorarioSlot } from "@/lib/types";

interface TimeSlotSelectorProps {
  slots: HorarioSlot[];
  horarioSelecionado: string | null;
  aoSelecionar: (horario: string) => void;
}

export default function TimeSlotSelector({
  slots,
  horarioSelecionado,
  aoSelecionar,
}: TimeSlotSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {slots.map((slot) => {
        const selecionado = horarioSelecionado === slot.horario;
        return (
          <button
            key={slot.horario}
            type="button"
            disabled={!slot.disponivel}
            onClick={() => aoSelecionar(slot.horario)}
            aria-pressed={selecionado}
            className={`rounded-xl border px-3 py-3 text-center transition-colors ${
              selecionado
                ? "border-primary bg-primary text-white shadow"
                : slot.disponivel
                  ? "border-primary/30 bg-white text-dark hover:border-primary hover:bg-primary/5"
                  : "cursor-not-allowed border-dark/10 bg-dark/5 text-dark/30"
            }`}
          >
            <span className="block text-base font-bold">{slot.horario}</span>
            <span className={`block text-xs ${selecionado ? "text-white/80" : "text-dark/50"}`}>
              {slot.disponivel
                ? `${slot.vagasDisponiveis} ${slot.vagasDisponiveis === 1 ? "vaga" : "vagas"}`
                : "Esgotado"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
