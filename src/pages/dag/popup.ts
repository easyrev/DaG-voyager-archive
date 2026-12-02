import { StorageKeys } from '@/core/types/common';
import { getCachedLocale, getTranslationSync, initI18n } from '@/utils/i18n';

import { readingControls, readingSettings, type ReadingSetting, watchReading } from './reading';

async function openSettings(): Promise<void> {
  await initI18n();
  document.documentElement.lang = getCachedLocale();
  const host = document.querySelector<HTMLElement>('#reading')!;
  const renders = new Map<ReadingSetting, (value: number) => void>();
  const labels = { width: 'chatWidth', body: 'chatFontSize', heading: 'dagHeadingSize' } as const;
  for (const setting of readingSettings) {
    const rule = readingControls[setting];
    const label = document.createElement('label');
    label.className = 'setting';
    label.htmlFor = setting;
    label.textContent = getTranslationSync(labels[setting]);
    const value = document.createElement('output');
    label.append(value);
    const input = document.createElement('input');
    input.type = 'range';
    input.id = setting;
    input.min = String(rule.min);
    input.max = String(rule.max);
    input.step = String(rule.step);
    const show = (n: number) => {
      input.value = String(n);
      value.value = n + rule.unit;
      input.setAttribute('aria-valuetext', value.value);
    };
    show(rule.initial);
    renders.set(setting, show);
    input.addEventListener('input', () => show(input.valueAsNumber));
    input.addEventListener(
      'change',
      () => void chrome.storage.local.set({ [rule.key]: input.valueAsNumber }),
    );
    host.append(label, input);
  }
  const stop = watchReading((setting, n) => renders.get(setting)?.(n));
  window.addEventListener('pagehide', stop, { once: true });
  const checkbox = document.querySelector<HTMLInputElement>('#isolation')!;
  const key = StorageKeys.GV_ACCOUNT_ISOLATION_ENABLED_GEMINI;
  document.querySelector('#account-label')!.textContent = getTranslationSync('dagAccountFolders');
  checkbox.checked = (await chrome.storage.sync.get(key))[key] === true;
  checkbox.disabled = false;
  checkbox.addEventListener(
    'change',
    () => void chrome.storage.sync.set({ [key]: checkbox.checked }),
  );
}

void openSettings();
