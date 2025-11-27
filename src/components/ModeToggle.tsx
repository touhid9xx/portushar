// components/ModeToggle.tsx
"use client";

import { useDispatch, useSelector } from "react-redux";
import { toggleThemeMode } from "@/lib/features/themeSlice";
import { RootState } from "@/lib/store";
import { FiSun, FiMoon } from "react-icons/fi";

const ModeToggle = () => {
  const dispatch = useDispatch();
  const themeMode = useSelector((state: RootState) => state.theme.mode);
  const color = useSelector((state: RootState) => state.theme.color);

  // Define icon colors based on the current mode and color theme
  const iconColor = themeMode === "dark" ? "text-white" : `text-${color}-600`;

  return (
    <button
      onClick={() => dispatch(toggleThemeMode())}
      className={`p-2 rounded-full backdrop-blur-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary`}
      aria-label="Toggle light/dark mode"
    >
      {themeMode === "dark" ? (
        <FiSun className={`w-5 h-5 ${iconColor}`} />
      ) : (
        <FiMoon className={`w-5 h-5 ${iconColor}`} />
      )}
    </button>
  );
};

export default ModeToggle;
