import { Moon, Sun } from "lucide-react";
import { useDarkMode } from "@/hooks/use-preferences";

export default function ThemeToggle({ className = "" }) {
  const [dark, toggle] = useDarkMode();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`icon-button ${className}`}
    >
      {/* CSS picks the icon, so it is right before JavaScript loads. */}
      <Sun className="h-4 w-4 dark:hidden" aria-hidden="true" />
      <Moon className="hidden h-4 w-4 dark:block" aria-hidden="true" />
    </button>
  );
}
