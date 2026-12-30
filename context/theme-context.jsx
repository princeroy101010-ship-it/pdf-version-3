'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

/* =========================================================
   DEFAULT THEME
   Keep this in sync with THEME in app/layout.js
========================================================= */

const DEFAULT_THEME = {
  primary: '#D24726',
  light: '#FDF0EC',
};

const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  setTheme: (_theme) => {},
  resetTheme: () => {},
});

/* =========================================================
   PROVIDER
   Wrap this around { children } in app/layout.js
========================================================= */

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
}) {
  const [theme, setThemeState] = useState(defaultTheme);

  const setTheme = useCallback((nextTheme) => {
    if (!nextTheme) {
      return;
    }

    setThemeState((current) => ({
      ...current,
      ...nextTheme,
    }));
  }, []);

  const resetTheme = useCallback(() => {
    setThemeState(defaultTheme);
  }, [defaultTheme]);

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, resetTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

/* =========================================================
   HOOK: read current theme (e.g. inside AIChatBox)
========================================================= */

export function useTheme() {
  return useContext(ThemeContext);
}

/* =========================================================
   HOOK: set the page's theme on mount, reset on unmount
   Use this inside each tool page (client component), e.g.:

     usePageTheme({ primary: '#0d9488', light: '#e6f6f4' });

   This updates the shared theme so SiteHeader / AIChatBox
   both reflect the current tool's color automatically.
========================================================= */

export function usePageTheme(pageTheme) {
  const { setTheme, resetTheme } = useTheme();

  // Keep latest pageTheme without re-triggering the effect
  // on every render if the caller passes a new object literal.
  const themeRef = useRef(pageTheme);
  themeRef.current = pageTheme;

  const primary = pageTheme?.primary;
  const light = pageTheme?.light;

  useEffect(() => {
    if (themeRef.current) {
      setTheme(themeRef.current);
    }

    return () => {
      resetTheme();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [primary, light]);
}

/* =========================================================
   COMPONENT: PageThemeSync
   Drop this into any page — even a server component page
   like app/page.jsx — without needing "use client" on the
   page itself. Renders nothing, just syncs the theme.

   Usage inside a server component page:

     import { PageThemeSync } from "@/context/theme-context";

     export default function Home() {
       return (
         <div>
           <PageThemeSync theme={THEME} />
           <SiteHeader theme={THEME} />
           ...
         </div>
       );
     }
========================================================= */

export function PageThemeSync({ theme }) {
  usePageTheme(theme);
  return null;
}