"use client";

import { useEffect } from "react";
import { useAppStore } from "./hooks";
import { subscribeToPersistence } from "./persist";

/**
 * Starts saving persisted slices (auth viewer, UI preferences) back to
 * localStorage. Workspace data now lives behind the API, not in Redux.
 */
export function StoreHydration() {
  const store = useAppStore();

  useEffect(() => {
    return subscribeToPersistence(store);
  }, [store]);

  return null;
}
