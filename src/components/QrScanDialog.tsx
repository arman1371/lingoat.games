import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { t } from '@/i18n';
import { TRANSFER_MAX_BYTES } from '@/lib/progressTransfer';
import { createCollector } from '@/lib/qrTransfer';

/** Downscale wide camera frames before decoding; jsQR cost grows with pixel count. */
const MAX_WIDTH = 640;

interface Props {
  /** Called once with the complete JSON text (or an oversized marker), then the dialog should close. */
  onText: (text: string, size: number) => void;
  onClose: () => void;
}

export function QrScanDialog({ onText, onClose }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState<{ got: number; total: number } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    let stream: MediaStream | undefined;
    let raf = 0;
    const add = createCollector();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    async function start() {
      try {
        const [{ default: jsQR }, media] = await Promise.all([
          import('jsqr'),
          navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }),
        ]);
        stream = media;
        if (!live || !video.current || !ctx) return media.getTracks().forEach((x) => x.stop());
        video.current.srcObject = media;
        await video.current.play();

        let busy = false;
        const tick = () => {
          if (!live) return;
          const v = video.current;
          if (v && !busy && v.videoWidth > 0) {
            const scale = Math.min(1, MAX_WIDTH / v.videoWidth);
            canvas.width = Math.round(v.videoWidth * scale);
            canvas.height = Math.round(v.videoHeight * scale);
            ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
            const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(image.data, image.width, image.height, {
              inversionAttempts: 'dontInvert',
            });
            if (code) {
              busy = true;
              void add(code.data).then((r) => {
                busy = false;
                if (!live) return;
                if (r.done === true) onText(r.json, r.json.length);
                else if (r.done === 'too-large') onText('', TRANSFER_MAX_BYTES + 1);
                else if (r.total > 0) setProgress({ got: r.got, total: r.total });
              });
            }
          }
          raf = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        if (live) setFailed(true);
      }
    }
    void start();

    return () => {
      live = false;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((x) => x.stop());
    };
    // onText is the parent's stable-enough callback; re-running would restart the camera.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Dialog
      open
      onClose={onClose}
      title={t('data.qrScan')}
      actions={<Button onClick={onClose}>{t('data.qrClose')}</Button>}
    >
      {failed ? (
        <p role="alert">{t('data.qrCameraError')}</p>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm">{t('data.qrScanHelp')}</p>
          <video
            ref={video}
            muted
            playsInline
            aria-label={t('data.qrVideo')}
            className="aspect-square w-full rounded-xl bg-black object-cover"
          />
          <ProgressBar
            label={t('data.qrScan')}
            value={progress ? progress.got / progress.total : 0}
          />
          <p className="text-center text-sm font-bold" data-testid="qr-progress">
            {progress
              ? t('data.qrScanProgress', { got: progress.got, total: progress.total })
              : t('data.qrScanWaiting')}
          </p>
        </div>
      )}
    </Dialog>
  );
}
