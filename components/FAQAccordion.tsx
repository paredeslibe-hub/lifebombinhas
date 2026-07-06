"use client";

import { useState } from "react";

export interface FAQItem {
  pergunta: string;
  resposta: string;
}

export default function FAQAccordion({ itens }: { itens: FAQItem[] }) {
  const [aberto, setAberto] = useState<number | null>(null);

  return (
    <div className="divide-y divide-dark/10 rounded-2xl bg-white shadow-md ring-1 ring-dark/5">
      {itens.map((item, indice) => {
        const estaAberto = aberto === indice;
        return (
          <div key={item.pergunta}>
            <button
              type="button"
              onClick={() => setAberto(estaAberto ? null : indice)}
              aria-expanded={estaAberto}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6"
            >
              <span className="font-semibold text-dark">{item.pergunta}</span>
              <span
                aria-hidden="true"
                className={`text-primary transition-transform ${estaAberto ? "rotate-45" : ""}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </span>
            </button>
            {estaAberto && (
              <p className="px-4 pb-4 text-sm leading-relaxed text-dark/70 sm:px-6">
                {item.resposta}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
