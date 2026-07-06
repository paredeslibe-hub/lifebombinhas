import { WHATSAPP_NUMERO } from './config';

export { WHATSAPP_NUMERO };

export function formatarPreco(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

// Formato longo PT-BR: "03 de julho de 2026"
export function formatarData(data: Date | string): string {
  const d = typeof data === 'string' ? new Date(`${data}T12:00:00`) : data;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function paraDataISO(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function linkWhatsApp(mensagem: string, numero: string = WHATSAPP_NUMERO): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}
