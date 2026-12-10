import { useEffect, useState } from 'react';
import qrcode from 'qrcode-generator';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { t } from '@/i18n';
import { encodeFrames } from '@/lib/qrTransfer';

/** Under 3 changes per second, so the cycling codes stay clear of the WCAG flash threshold. */
const FRAME_MS = 350;
const QUIET = 4;

/** One QR as an SVG path of its dark modules; always black on white so phone cameras read it in any theme. */
function Qr({ text }: { text: string }) {
  const qr = qrcode(0, 'L');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + QUIET} ${r + QUIET}h1v1h-1z`;
  const size = n + QUIET * 2;
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={t('data.qrSend')}
      data-testid="qr-code"
      className="mx-auto w-full max-w-72 rounded-xl bg-white"
    >
      <path d={d} fill="#000" />
    </svg>
  );
}

export function QrSendDialog({ json, onClose }: { json: string; onClose: () => void }) {
  const [frames, setFrames] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let live = true;
    void encodeFrames(json, Date.now().toString(36)).then((f) => live && setFrames(f));
    return () => {
      live = false;
    };
  }, [json]);

  useEffect(() => {
    if (!frames || frames.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % frames.length), FRAME_MS);
    return () => clearInterval(timer);
  }, [frames]);

  return (
    <Dialog
      open
      onClose={onClose}
      title={t('data.qrSend')}
      actions={<Button onClick={onClose}>{t('data.qrClose')}</Button>}
    >
      <p className="mb-4 text-sm">{t('data.qrSendHelp')}</p>
      {frames ? (
        <>
          <Qr text={frames[index] ?? ''} />
          <p className="mt-3 text-center text-sm font-bold" data-testid="qr-frame">
            {t('data.qrFrame', { n: index + 1, total: frames.length })}
          </p>
        </>
      ) : (
        <p className="text-center">{t('data.qrPreparing')}</p>
      )}
    </Dialog>
  );
}
