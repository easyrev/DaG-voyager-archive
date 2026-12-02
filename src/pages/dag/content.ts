import { PluginScope } from '@/features/plugins/runtime/pluginScope';
import { geminiAdapter } from '@/features/plugins/sites/adapters/gemini';
import { startGeminiFolders } from '@/features/plugins/verbs/folders/gemini/activate';
import { buildChatWidthCss } from '@/pages/content/chatWidth/chatWidthCss';
import { openGeminiFolderSession } from '@/pages/content/folder/session/geminiFolderSessions';
import { startFolderProject } from '@/pages/content/folderProject';
import { ensureScheme, stopScheme } from '@/pages/content/platformTheme/scheme';

import { watchReading } from './reading';
import './site.css';

const scope = new PluginScope();
const root = document.documentElement;
root.dataset.gvPlatform = 'gemini';
ensureScheme(geminiAdapter.theme ?? null);
const width = document.createElement('style');
width.id = 'gv-dag-reading-width';
document.head.append(width);
const stopReading = watchReading((key, value) => {
  if (key === 'width') width.textContent = buildChatWidthCss(value);
  if (key === 'body') root.style.setProperty('--gv-dag-body', value + 'px');
  if (key === 'heading') root.style.setProperty('--gv-dag-heading', String(value / 100));
});

const lease = openGeminiFolderSession();
startGeminiFolders(scope);
void lease.ready.then(() => {
  if (!scope.isDisposed) startFolderProject(lease.session);
});

window.addEventListener('pagehide', (event) => {
  if (event.persisted) return;
  stopReading();
  width.remove();
  stopScheme();
  void scope.dispose();
  void lease.release();
});
