import { createContext, ReactNode, useContext, useEffect, useState } from "react";

// Sk3tch's palette keys: gray is Monochrome, win95 is Classic, bw-dark is
// 1-Bit B and bw is 1-Bit W (both drawn by styles/globals.css, Sk3tch's chrome too).
// standard is the original gray, kept for now to compare with Monochrome.
export const THEMES = ["gray", "win95", "bw", "bw-dark", "standard"] as const
export type Theme = typeof THEMES[number]

/** Each palette's label, in menu order, for My Computer and the View menu. */
export const PALETTES: { value: Theme, label: string }[] = [
  { value: "gray", label: "Monochrome" },
  { value: "bw-dark", label: "1-Bit B" },
  { value: "bw", label: "1-Bit W" },
  { value: "win95", label: "Classic" },
  { value: "standard", label: "Standard" },
]

export const THEME_STORAGE_KEY = "ev3-p95-theme"
export const DEFAULT_THEME: Theme = "gray"
export const THEME_ATTRIBUTE = "data-p95-theme"

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  setTheme: () => null
})

export const useThemeContext = () => useContext(ThemeContext)

const isTheme = (value: string | null): value is Theme => THEMES.includes(value as Theme)

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME)

  // _document's inline script has already applied any saved palette.
  useEffect(() => {
    const current = document.documentElement.getAttribute(THEME_ATTRIBUTE)
    if (isTheme(current)) setThemeState(current)
  }, [])

  const setTheme = (next: Theme) => {
    document.documentElement.setAttribute(THEME_ATTRIBUTE, next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch (e) {}
    setThemeState(next)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
