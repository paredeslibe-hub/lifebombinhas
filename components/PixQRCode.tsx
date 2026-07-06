'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export default function PixQRCode({ payload }: { payload: string }) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;
    QRCode.toDataURL(payload, { width: 240, margin: 1 }).then((url) => {
      if (ativo) setDataUrl(url);
    });
    return () => {
      ativo = false;
    };
  }, [payload]);

  if (!dataUrl) {
    return <div className="h-48 w-48 animate-pulse rounded-xl bg-dark/5" />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={dataUrl}
      alt="QR Code PIX"
      className="h-48 w-48 rounded-xl ring-1 ring-dark/10"
    />
  );
}
