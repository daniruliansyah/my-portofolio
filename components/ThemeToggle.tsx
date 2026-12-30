"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

function BarcaCrestIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer gold crest outline */}
      <path
        d="M4 4.5C4 3.67 4.67 3 5.5 3h13C19.33 3 20 3.67 20 4.5v6.2c0 5.1-3.35 8.95-8 10.3-4.65-1.35-8-5.2-8-10.3V4.5z"
        fill="#004D98"
        stroke="#EDBB00"
        strokeWidth="1.6"
      />
      {/* Top left white quadrant with St. George cross */}
      <path d="M4.8 4.2h7.2v5.3H4.8z" fill="#ffffff" />
      <path d="M8.4 4.2v5.3M4.8 6.85h7.2" stroke="#d30005" strokeWidth="1.5" />
      {/* Top right Senyera stripes */}
      <path d="M12 4.2h7.2v5.3H12z" fill="#EDBB00" />
      <path d="M13.8 4.2v5.3M16.6 4.2v5.3" stroke="#d30005" strokeWidth="1.3" />
      {/* Bottom Blaugrana vertical stripes */}
      <path d="M5.4 11.2h13.2c-.6 3.7-3.1 6.7-6.6 8-3.5-1.3-6-4.3-6.6-8z" fill="#004D98" />
      <path d="M8.4 11.2v6.1M12 11.2v7.8M15.6 11.2v6.1" stroke="#A50044" strokeWidth="1.7" />
      {/* Center gold band & football */}
      <path d="M4.8 10.3h14.4" stroke="#EDBB00" strokeWidth="1.6" />
      <circle cx="12" cy="14.6" r="2.1" fill="#EDBB00" stroke="#060d1f" strokeWidth="0.7" />
    </svg>
  );
}

const NEXT_LABEL: Record<string, string> = {
  light:      "Switch to Dark Mode",
  dark:       "Switch to ViscaBarça Mode",
  viscabarca: "Switch to Light Mode",
};

export function ThemeToggle() {
  const { theme, cycleTheme } = useTheme();

  return (
    <button
      onClick={cycleTheme}
      aria-label={NEXT_LABEL[theme]}
      title={NEXT_LABEL[theme]}
      className={`flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 ${
        theme === "viscabarca"
          ? "bg-[#0b1633] border border-[#EDBB00]/60 hover:border-[#EDBB00]"
          : "bg-th-soft text-th-ink hover:opacity-75"
      }`}
    >
      {theme === "light"      && <Sun size={16} />}
      {theme === "dark"       && <Moon size={16} />}
      {theme === "viscabarca" && <BarcaCrestIcon size={18} />}
    </button>
  );
}
