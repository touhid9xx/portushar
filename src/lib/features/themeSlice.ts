// lib/features/themeSlice.ts (Updated)
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ThemeState {
  color: "blue" | "green" | "purple";
  mode: "dark" | "light"; // Add mode to the state
}

const initialState: ThemeState = {
  color: "blue",
  mode: "dark", // Default to dark mode
};

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setThemeColor: (state, action: PayloadAction<ThemeState["color"]>) => {
      state.color = action.payload;
    },
    toggleThemeMode: (state) => {
      // New reducer for the toggle
      state.mode = state.mode === "dark" ? "light" : "dark";
    },
  },
});

export const { setThemeColor, toggleThemeMode } = themeSlice.actions;
export default themeSlice.reducer;
