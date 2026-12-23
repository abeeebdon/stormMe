import type { AuthState } from "@/store/auth-slice";
import type { UiState } from "@/store/ui-slice";

export interface RootReducerType {
  auth: AuthState;
  ui: UiState;
}
