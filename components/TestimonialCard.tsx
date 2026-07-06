export interface Testimonial {
  nome: string;
  cidade: string;
  estrelas: number;
  depoimento: string;
}

export default function TestimonialCard({ nome, cidade, estrelas, depoimento }: Testimonial) {
  return (
    <figure className="flex h-full flex-col gap-3 rounded-2xl bg-white p-5 shadow-md ring-1 ring-dark/5">
      <div className="flex gap-0.5" aria-label={`${estrelas} de 5 estrelas`}>
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} aria-hidden="true" className={i < estrelas ? "text-accent" : "text-dark/15"}>
            ★
          </span>
        ))}
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-dark/80">
        “{depoimento}”
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
          {nome.charAt(0)}
        </span>
        <div>
          <p className="text-sm font-semibold text-dark">{nome}</p>
          <p className="text-xs text-dark/50">{cidade}</p>
        </div>
      </figcaption>
    </figure>
  );
}
