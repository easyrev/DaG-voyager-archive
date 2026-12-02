import { buildChatWidthCss } from '@/pages/content/chatWidth/chatWidthCss';

import { watchReading } from './reading';
import './site.css';

const root = document.documentElement;
root.dataset.gvPlatform = 'gemini';
const width = document.createElement('style');
width.id = 'gv-dag-reading-width';
document.head.append(width);
const stopReading = watchReading((key, value) => {
  if (key === 'width') width.textContent = buildChatWidthCss(value);
  if (key === 'body') root.style.setProperty('--gv-dag-body', value + 'px');
  if (key === 'heading') root.style.setProperty('--gv-dag-heading', String(value / 100));
});

window.addEventListener('pagehide', (event) => {
  if (event.persisted) return;
  stopReading();
  width.remove();
});
