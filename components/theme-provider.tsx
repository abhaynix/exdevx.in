import { createContext, use, useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

type Theme = 'dark' | 'light'

type ThemeState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggle: () => void
}

const STORAGE_KEY = 'exdevx-theme'

const ThemeContext = createContext<ThemeState | null>(null)

function readStored(storageKey: string, fallback: Theme): Theme {
  if (typeof window === 'undefined') return fallback
  try {
    const v = localStorage.getItem(storageKey)
    return v === 'light' || v === 'dark' ? v : fallback
  } catch {
    return fallback
  }
}

/**
 * Light by default, matching the design system (#FAFAFA Snow canvas).
 * The choice is stored as a `dark` class on <html> and persisted in localStorage.
 */
export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = STORAGE_KEY,
}: {
  children: ReactNode
  defaultTheme?: Theme
  storageKey?: string
}) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme)

  useEffect(() => {
    setThemeState(readStored(storageKey, defaultTheme))
  }, [storageKey, defaultTheme])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = theme === 'dark' ? '#0A0A0A' : '#FAFAFA'
    })
  }, [theme])

  const setTheme = useCallback(
    (next: Theme) => {
      try {
        localStorage.setItem(storageKey, next)
      } catch {
        // Private windows can refuse storage; the theme still applies.
      }
      setThemeState(next)
    },
    [storageKey],
  )

  const value = useMemo(
    () => ({ theme, setTheme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }),
    [theme, setTheme],
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme() {
  const ctx = use(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

/**
 * Sets the class before first paint. Put it in <head> (Next.js: in the root
 * layout, with `suppressHydrationWarning` on <html>). In a Vite app, the same
 * script can go straight into index.html.
 */
export function ThemeScript({ defaultTheme = 'light', storageKey = STORAGE_KEY }: { defaultTheme?: Theme; storageKey?: string }) {
  const code = `(function(){try{var t=localStorage.getItem(${JSON.stringify(storageKey)});if(t!=='light'&&t!=='dark')t=${JSON.stringify(defaultTheme)};document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t}catch(e){}})()`
  return <script dangerouslySetInnerHTML={{ __html: code }} />
}
