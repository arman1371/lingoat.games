import { useSyncExternalStore } from 'react';

/** Chrome/Edge/Android fire this before offering "Add to home screen"; Safari never does. */
interface InstallEvent extends Event {
  prompt: () => Promise<void>;
}

let deferred: InstallEvent | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e as InstallEvent;
    emit();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    emit();
  });
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};

const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

/** iPhone/iPad Safari: no install event, the user adds the app by hand (iPadOS reports as a Mac with touch). */
const isIos = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export type InstallState = 'prompt' | 'ios' | 'none';

const snapshot = (): InstallState =>
  deferred ? 'prompt' : isIos() && !isStandalone() ? 'ios' : 'none';

export function useInstallPrompt(): { state: InstallState; install: () => Promise<void> } {
  const state = useSyncExternalStore<InstallState>(subscribe, snapshot, () => 'none');
  return {
    state,
    install: async () => {
      const e = deferred;
      if (!e) return;
      deferred = null; // the browser allows one prompt per event
      emit();
      await e.prompt();
    },
  };
}
