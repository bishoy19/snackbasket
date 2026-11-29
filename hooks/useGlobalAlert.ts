'use client';

import { useSyncExternalStore } from 'react';
import {
  dismissActiveDialog,
  getAlertSnapshot,
  subscribeAlertStore,
  type AlertStoreSnapshot,
} from '@/helpers/alerts';

const SERVER_SNAPSHOT: AlertStoreSnapshot = {
  loadingMessage: null,
  dialog: null,
};

function getServerSnapshot(): AlertStoreSnapshot {
  return SERVER_SNAPSHOT;
}

/** Subscribes UI components to the centralized alert/loading store. */
export function useGlobalAlert() {
  const snapshot = useSyncExternalStore(
    subscribeAlertStore,
    getAlertSnapshot,
    getServerSnapshot,
  );

  return {
    loadingMessage: snapshot.loadingMessage,
    dialog: snapshot.dialog,
    dismissDialog: dismissActiveDialog,
  };
}
