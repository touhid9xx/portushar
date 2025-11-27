// components/Navbar.tsx (Updated)
"use client"; // Add this line to make the component client-side

import ThemeSelector from "./ThemeSelector";
import ModeToggle from "./ModeToggle";

const Navbar = () => {
  return (
    // Use the CSS variable for dynamic navbar background
    <nav
      className="p-4 flex justify-between items-center backdrop-blur-md shadow-lg fixed top-0 left-0 right-0 z-10"
      style={{ backgroundColor: "var(--color-background-navbar)" }}
    >
      <div className="text-2xl font-title text-primary">Portfolio</div>
      <div className="flex items-center space-x-4">
        <ModeToggle />
        <ThemeSelector />
      </div>
    </nav>
  );
};

export default Navbar;
