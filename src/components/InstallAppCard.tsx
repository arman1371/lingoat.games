import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { t } from '@/i18n';
import { useInstallPrompt } from '@/lib/installPrompt';

/** "Add to home screen": a button where the browser allows it, a hint on iOS, nothing otherwise. */
export function InstallAppCard() {
  const { state, install } = useInstallPrompt();
  if (state === 'none') return null;
  return (
    <Card className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold text-ink">{t('install.title')}</h2>
      <p className="text-muted">{t(state === 'ios' ? 'install.iosHint' : 'install.text')}</p>
      {state === 'prompt' && (
        <Button icon={<Icon name="download" size={20} />} onClick={() => void install()}>
          {t('install.button')}
        </Button>
      )}
    </Card>
  );
}
