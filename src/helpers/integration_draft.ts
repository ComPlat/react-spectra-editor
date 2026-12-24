export interface PendingIntegrationDraft {
  jcampIdx?: number;
  dataLength?: number;
  cancel?: () => void;
}

let pendingIntegrationDraft: PendingIntegrationDraft | null = null;

const cancelMessage = 'You are currently creating an integration. Are you sure you want to cancel it?';

const hasPendingIntegrationDraft = (): boolean => !!pendingIntegrationDraft;

const setPendingIntegrationDraft = (draft: PendingIntegrationDraft | null): void => {
  pendingIntegrationDraft = draft;
};

const forgetPendingIntegrationDraft = (): void => {
  pendingIntegrationDraft = null;
};

const clearPendingIntegrationDraft = (): void => {
  const draft = pendingIntegrationDraft;
  pendingIntegrationDraft = null;
  if (draft && typeof draft.cancel === 'function') {
    draft.cancel();
  }
};

const confirmCancelPendingIntegration = (): boolean => {
  if (!hasPendingIntegrationDraft()) return true;

  const shouldCancel = typeof window === 'undefined'
    || typeof window.confirm !== 'function'
    // This confirmation intentionally protects an in-progress two-click integration.
    // eslint-disable-next-line no-alert
    || window.confirm(cancelMessage);

  if (shouldCancel) {
    clearPendingIntegrationDraft();
  }

  return shouldCancel;
};

const isDraftForCurve = (jcampIdx: number, dataLength: number): boolean => {
  if (!pendingIntegrationDraft) return false;
  return pendingIntegrationDraft.jcampIdx === jcampIdx
    && pendingIntegrationDraft.dataLength === dataLength;
};

export {
  clearPendingIntegrationDraft,
  confirmCancelPendingIntegration,
  forgetPendingIntegrationDraft,
  hasPendingIntegrationDraft,
  isDraftForCurve,
  setPendingIntegrationDraft,
};
