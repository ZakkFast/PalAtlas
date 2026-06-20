import type { Metadata } from "next";
import { AppHeader } from "@/components/layout/AppHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "PalAtlas",
  description: "A free Palworld map companion for custom markers and notes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeScript = `
    (() => {
      const storageKey = "palatlas-theme";
      const root = document.documentElement;
      let theme = "dark";

      try {
        const storedTheme = window.localStorage.getItem(storageKey);
        const hasStoredTheme = storedTheme === "light" || storedTheme === "dark";
        const prefersLight =
          window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: light)").matches;

        theme = hasStoredTheme ? storedTheme : prefersLight ? "light" : "dark";
      } catch {
        theme = "dark";
      }

      root.dataset.theme = theme;
      root.style.colorScheme = theme;
    })();
  `;

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
