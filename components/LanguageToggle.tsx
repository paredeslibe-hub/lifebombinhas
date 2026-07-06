"use client";

import { useState } from "react";

type Idioma = "PT" | "ES";

export default function LanguageToggle() {
  const [idioma, setIdioma] = useState<Idioma>("PT");

  return (
    <div
      role="group"
      aria-label="Selecionar idioma"
      className="flex items-center rounded-full bg-dark/5 p-0.5 text-xs font-semibold"
    >
      {(["PT", "ES"] as const).map((opcao) => (
        <button
          key={opcao}
          type="button"
          onClick={() => setIdioma(opcao)}
          aria-pressed={idioma === opcao}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            idioma === opcao
              ? "bg-primary text-white shadow-sm"
              : "text-dark/60 hover:text-dark"
          }`}
        >
          {opcao === "PT" ? "🇧🇷 PT" : "🇪🇸 ES"}
        </button>
      ))}
    </div>
  );
}
