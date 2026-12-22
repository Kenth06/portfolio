import { useTheme } from "../useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      className="-my-3 py-3 text-meta text-ink-2 transition-colors hover:text-ink"
    >
      {next === "dark" ? "Dark mode" : "Light mode"}
    </button>
  );
}
