import { PIX_CONFIG } from './config';

// Gera o payload PIX estático no padrão BR Code (EMV-MPM) do Banco Central.
// O mesmo texto serve para o QR Code e para o "PIX copia e cola".

function campo(id: string, valor: string): string {
  return `${id}${String(valor.length).padStart(2, '0')}${valor}`;
}

// Campos 59/60 do BR Code só aceitam ASCII sem acentos
function normalizar(texto: string, max: number): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()
    .slice(0, max);
}

// CRC16-CCITT (polinômio 0x1021, inicial 0xFFFF), exigido pelo campo 63
function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function gerarReferenciaPix(): string {
  return `LB${Date.now().toString(36).toUpperCase()}`;
}

export function gerarPayloadPix({
  valor,
  txid,
}: {
  valor: number;
  txid: string;
}): string {
  const contaPix =
    campo('00', 'br.gov.bcb.pix') + campo('01', PIX_CONFIG.chave.trim());
  const txidLimpo = txid.replace(/[^A-Za-z0-9]/g, '').slice(0, 25) || '***';

  const semCrc =
    campo('00', '01') +
    campo('26', contaPix) +
    campo('52', '0000') +
    campo('53', '986') +
    campo('54', valor.toFixed(2)) +
    campo('58', 'BR') +
    campo('59', normalizar(PIX_CONFIG.nomeTitular, 25)) +
    campo('60', normalizar(PIX_CONFIG.cidade, 15)) +
    campo('62', campo('05', txidLimpo)) +
    '6304';

  return semCrc + crc16(semCrc);
}
