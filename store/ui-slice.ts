import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UiState = {
  lastRoomId: string | null;
  lastChannelId: string | null;
  questionDrafts: Record<string, string>;
};

const initialState: UiState = {
  lastRoomId: null,
  lastChannelId: null,
  questionDrafts: {},
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    lastVisitedSet(
      state,
      action: PayloadAction<{ roomId: string; channelId: string | null }>,
    ) {
      state.lastRoomId = action.payload.roomId;
      state.lastChannelId = action.payload.channelId;
    },
    questionDraftSet(
      state,
      action: PayloadAction<{ channelId: string; text: string }>,
    ) {
      state.questionDrafts[action.payload.channelId] = action.payload.text;
    },
    questionDraftCleared(state, action: PayloadAction<string>) {
      delete state.questionDrafts[action.payload];
    },
  },
});

export const { lastVisitedSet, questionDraftSet, questionDraftCleared } =
  uiSlice.actions;
export const uiReducer = uiSlice.reducer;
