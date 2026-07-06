import Link from "next/link";
import { Passeio } from "@/lib/types";
import { formatarPreco } from "@/lib/utils";

export default function BookingCard({ passeio }: { passeio: Passeio }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-dark/5 transition-shadow hover:shadow-xl">
      <div className="relative h-48 bg-gradient-to-br from-primary via-primary-light to-accent sm:h-56">
        <span className="absolute inset-0 flex items-center justify-center text-6xl" aria-hidden="true">
          🏖️
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-dark">
          ⭐ {passeio.avaliacaoMedia.toFixed(1)} ({passeio.totalAvaliacoes})
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-dark/80 px-3 py-1 text-xs font-semibold text-white">
          {passeio.duracao}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <h3 className="text-xl font-bold text-dark">{passeio.nome}</h3>
        <p className="text-sm leading-relaxed text-dark/70">{passeio.descricaoCurta}</p>

        <ul className="space-y-1 text-sm text-dark/70">
          {passeio.destaques.slice(0, 3).map((destaque) => (
            <li key={destaque} className="flex items-start gap-2">
              <span className="mt-0.5 text-primary" aria-hidden="true">✓</span>
              {destaque}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <div>
            <p className="text-xs text-dark/50">por pessoa · até {passeio.capacidadeMaxima} por buggy</p>
            <p className="text-2xl font-extrabold text-primary">{formatarPreco(passeio.preco)}</p>
          </div>
          <Link
            href={`/reservar/${passeio.id}`}
            className="rounded-full bg-accent px-5 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-accent-dark"
          >
            Reservar
          </Link>
        </div>
      </div>
    </article>
  );
}
