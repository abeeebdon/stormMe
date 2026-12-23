import { configureStore, type UnknownAction } from "@reduxjs/toolkit";
import { authReducer, type AuthState } from "./auth-slice";
import type { PersistedState } from "./persist";
import { uiReducer, type UiState } from "./ui-slice";

export type RootState = {
  auth: AuthState;
  ui: UiState;
};

function rootReducer(state: RootState | undefined, action: UnknownAction) {
  const auth = authReducer(state?.auth, action);
  const ui = uiReducer(state?.ui, action);

  if (state && auth === state.auth && ui === state.ui) {
    return state;
  }

  return { auth, ui };
}

/**
 * Creates the Redux store. Only the session viewer and UI preferences stay
 * client-side; workspace data now lives behind the API. On the client the
 * persisted (localStorage) state is passed in as preloaded state.
 */
export function makeStore(persisted?: PersistedState | null) {
  return configureStore({
    reducer: rootReducer,
    preloadedState: persisted
      ? { auth: persisted.auth, ui: persisted.ui }
      : undefined,
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
