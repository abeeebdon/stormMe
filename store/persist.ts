import type { AppStore, RootState } from "./index";
import type { AuthState } from "./auth-slice";
import type { UiState } from "./ui-slice";

export type PersistedState = {
  version: number;
  auth: AuthState;
  ui: UiState;
};

const STORAGE_KEY = "stormme:state";
const PERSIST_VERSION = 4;
const SAVE_DELAY_MS = 200;

export function loadPersistedState(): PersistedState | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as PersistedState;

    if (!parsed || parsed.version !== PERSIST_VERSION) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function savePersistedState(state: RootState) {
  if (typeof window === "undefined") {
    return;
  }

  const payload: PersistedState = {
    version: PERSIST_VERSION,
    auth: { viewer: state.auth.viewer },
    ui: state.ui,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota / private-mode failures; the in-memory store keeps working.
  }
}

/** Saves the persisted slices to localStorage (debounced) whenever they change. */
export function subscribeToPersistence(store: AppStore) {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  const unsubscribe = store.subscribe(() => {
    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(() => {
      timeout = null;
      savePersistedState(store.getState());
    }, SAVE_DELAY_MS);
  });

  return () => {
    if (timeout) {
      clearTimeout(timeout);
    }

    unsubscribe();
  };
}
