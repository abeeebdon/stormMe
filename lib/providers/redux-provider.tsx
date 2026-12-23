"use client";

import { store } from "@/store/store";
import { Provider } from "react-redux";

// Keeps the demo orders in sync across browser tabs/windows, so the
// admin, consumer and exporter dashboards always show the same shared
// pipeline even when each role is open in its own tab. When another
// tab writes a status change to localStorage (redux-persist), this
// picks it up and re-applies it to the local store.

const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
  return <Provider store={store}>{children}</Provider>;
};

export default ReduxProvider;
