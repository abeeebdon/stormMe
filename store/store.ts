import {
  type UnknownAction,
  combineReducers,
  configureStore,
} from "@reduxjs/toolkit";

import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from "redux-persist";
import createWebStorage from "redux-persist/lib/storage/createWebStorage";
import { authReducer } from "./auth-slice";
import { uiReducer } from "./ui-slice";
import { RootReducerType } from "@/types/storeTypes";

/** No-op storage used during server rendering, where `localStorage` is absent. */
const createNoopStorage = () => ({
  getItem: () => Promise.resolve(null),
  setItem: () => Promise.resolve(),
  removeItem: () => Promise.resolve(),
});

const appStorage =
  typeof window !== "undefined"
    ? createWebStorage("local")
    : createNoopStorage();

const persistConfig = {
  key: "root",
  storage: appStorage,
  version: 1,
};

const appReducer = combineReducers({
  auth: authReducer,
  ui: uiReducer,
});

const rootReducer = (
  state: RootReducerType | undefined,
  action: UnknownAction,
) => {
  return action.type === "USER_LOGOUT"
    ? appReducer(undefined, action)
    : appReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE],
      },
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
