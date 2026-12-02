import { StorageKeys } from '@/core/types/common';
import { startBudgetCopies } from '@/pages/background/budgetCopies';
import { startFolderOwner } from '@/pages/background/folderOwner';

startFolderOwner();
startBudgetCopies();

chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === 'install')
    void chrome.storage.sync.set({ [StorageKeys.FOLDER_PROJECT_ENABLED]: true });
});
