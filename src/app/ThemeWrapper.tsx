// app/ThemeWrapper.tsx (Updated)
"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";

export default function ThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const themeColor = useSelector((state: RootState) => state.theme.color);
  const themeMode = useSelector((state: RootState) => state.theme.mode);

  useEffect(() => {
    // Apply the theme color and mode classes. Removed bg-gray-900.
    document.body.className = `theme-${themeColor} ${themeMode} min-h-screen`;
  }, [themeColor, themeMode]);

  return <>{children}</>;
}
