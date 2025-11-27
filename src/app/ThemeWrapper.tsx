// app/ThemeWrapper.tsx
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
    // This hook runs client-side and updates the body class *after* initial render.
    // The CSS rules in ThemeStyles will pick up these classes.
    document.body.className = `theme-${themeColor} ${themeMode} min-h-screen`;
  }, [themeColor, themeMode]);

  return <>{children}</>;
}
