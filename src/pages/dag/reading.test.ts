import { describe, expect, it, vi } from 'vitest';

import { watchReading } from './reading';

describe('DaG reading settings', () => {
  it('keeps an incoming slider change when an older read returns, and loads its siblings', async () => {
    let complete!: (values: Record<string, unknown>) => void;
    const snapshot = new Promise<Record<string, unknown>>((resolve) => {
      complete = resolve;
    });
    vi.mocked(chrome.storage.local.get).mockImplementationOnce(() => snapshot);
    const shown = new Map<string, number>();
    const stop = watchReading((setting, n) => shown.set(setting, n));
    const listener = vi.mocked(chrome.storage.onChanged.addListener).mock.lastCall![0];
    try {
      listener({ dagHeadingScale: { newValue: 155 } }, 'local');
      complete({ dagHeadingScale: 100, dagBodySize: 18, dagReadingWidth: 'bad data' });
      await snapshot;
      expect(Object.fromEntries(shown)).toEqual({ heading: 155, body: 18, width: 800 });
      listener({ dagHeadingScale: { oldValue: 155 } }, 'local');
      expect(shown.get('heading')).toBe(125);
    } finally {
      stop();
    }
  });
});
