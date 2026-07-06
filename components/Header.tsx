import Link from "next/link";
import LanguageToggle from "@/components/LanguageToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-dark/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-lg text-white">
            🏝️
          </span>
          <span className="text-lg font-bold tracking-tight text-dark">
            Life<span className="text-primary">Bombinhas</span>
          </span>
        </Link>

        <nav aria-label="Navegação" className="hidden items-center gap-6 text-sm font-medium text-dark/70 md:flex">
          <Link href="/" className="transition-colors hover:text-primary">
            Início
          </Link>
          <Link href="/#passeios" className="transition-colors hover:text-primary">
            Passeios
          </Link>
          <Link href="/admin" className="transition-colors hover:text-primary">
            Reservas
          </Link>
          <Link href="/#contato" className="transition-colors hover:text-primary">
            Contato
          </Link>
        </nav>

        <LanguageToggle />
      </div>
    </header>
  );
}
