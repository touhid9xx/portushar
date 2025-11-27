// components/ThemeSelector.tsx
"use client";

import { useDispatch, useSelector } from "react-redux";
import { setThemeColor, ThemeState } from "@/lib/features/themeSlice";
import { RootState } from "@/lib/store";

const ThemeSelector = () => {
  const dispatch = useDispatch();
  const currentColor = useSelector((state: RootState) => state.theme.color);

  const themes: ThemeState["color"][] = ["blue", "green", "purple"];

  return (
    <div className="flex space-x-3">
      {themes.map((theme) => (
        <button
          key={theme}
          onClick={() => dispatch(setThemeColor(theme))}
          className={`w-6 h-6 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            theme === "blue"
              ? "bg-blue-500"
              : theme === "green"
              ? "bg-emerald-500"
              : "bg-violet-500"
          } ${currentColor === theme ? "ring-white" : "ring-transparent"}`}
          aria-label={`Select ${theme} theme`}
        />
      ))}
    </div>
  );
};

export default ThemeSelector;
