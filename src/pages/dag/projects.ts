import { PluginScope } from '@/features/plugins/runtime/pluginScope';
import { geminiAdapter } from '@/features/plugins/sites/adapters/gemini';
import { startGeminiFolders } from '@/features/plugins/verbs/folders/gemini/activate';
import { openGeminiFolderSession } from '@/pages/content/folder/session/geminiFolderSessions';
import { startFolderProject } from '@/pages/content/folderProject';
import { ensureScheme, stopScheme } from '@/pages/content/platformTheme/scheme';

import './projects.css';

const scope = new PluginScope();
ensureScheme(geminiAdapter.theme ?? null);
const lease = openGeminiFolderSession();
startGeminiFolders(scope);
void lease.ready.then(() => {
  if (!scope.isDisposed) startFolderProject(lease.session);
});

window.addEventListener('pagehide', (event) => {
  if (event.persisted) return;
  stopScheme();
  void scope.dispose();
  void lease.release();
});
