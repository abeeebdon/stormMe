import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Viewer } from "@/features/auth/role";

export type AuthState = {
  viewer: Viewer;
};

const initialState: AuthState = {
  viewer: {} as Viewer,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    viewerSet(state, action: PayloadAction<Viewer>) {
      state.viewer = action.payload;
    },
  },
});

export const { viewerSet } = authSlice.actions;
export const authReducer = authSlice.reducer;
