import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import WhatsAppButton from "@/components/WhatsAppButton";
import { linkWhatsApp } from "@/lib/utils";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Life Bombinhas — Passeios de Buggy em Bombinhas/SC",
  description:
    "Reserve seu passeio de buggy pelas praias e mirantes de Bombinhas. Roteiros guiados, saídas diárias e reserva online em minutos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${geistSans.variable} bg-light font-sans text-dark antialiased`}>
        <Header />
        <main className="pb-24 md:pb-0">{children}</main>

        <footer id="contato" className="border-t border-dark/10 bg-dark text-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
            <div>
              <p className="text-lg font-bold">
                Life<span className="text-primary-light">Bombinhas</span>
              </p>
              <p className="mt-2 text-sm text-white/70">
                Passeios de buggy pelas praias e mirantes de Bombinhas, Santa Catarina.
              </p>
            </div>
            <div className="text-sm text-white/70">
              <p className="font-semibold text-white">Contato</p>
              <p className="mt-2">
                <a
                  href={linkWhatsApp("Olá! Quero saber mais sobre os passeios de buggy em Bombinhas.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light"
                >
                  WhatsApp: (47) 99999-9999
                </a>
              </p>
              <p className="mt-1">contato@lifebombinhas.com.br</p>
              <p className="mt-1">Av. Leopoldo Zarling, 1200 — Bombinhas/SC</p>
            </div>
            <div className="text-sm text-white/70">
              <p className="font-semibold text-white">Horários</p>
              <p className="mt-2">Saídas diárias: 09h, 11h, 14h e 16h</p>
              <p className="mt-1">Atendimento: 08h às 20h</p>
            </div>
          </div>
          <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
            © {new Date().getFullYear()} Life Bombinhas. Todos os direitos reservados.
          </p>
        </footer>

        <WhatsAppButton />
        <BottomNav />
      </body>
    </html>
  );
}
