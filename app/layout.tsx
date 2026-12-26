import type { Metadata } from "next";
import { THEME_BACKGROUND, THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

const themeBootstrapScript = `(() => {
  let theme = 'light';
  try {
    theme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.error('Failed to read the saved theme:', error);
  }
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.backgroundColor = theme === 'dark'
    ? ${JSON.stringify(THEME_BACKGROUND.dark)}
    : ${JSON.stringify(THEME_BACKGROUND.light)};
  root.style.colorScheme = theme;
})();`;

export const metadata: Metadata = {
  title: "Nebro Company | Telehealth & Healthcare Software",
  description:
    "Nebro Company is a New Hampshire-based healthcare IT and software company building telehealth systems and digital tools for organizations across the United States.",
  keywords: [
    "telehealth software development",
    "healthcare IT solutions",
    "healthcare software products",
    "clinic management software",
    "medical practice management software",
    "patient management systems",
    "healthcare AI solutions",
    "custom healthcare software development",
  ],
  openGraph: {
    title: "Nebro Company | Telehealth & Healthcare Software",
    description:
      "Telehealth systems, healthcare software products, and digital tools from a New Hampshire-based team serving the United States.",
    type: "website",
  },
  icons: { icon: "/logo.png" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script
          id="theme-initializer"
          dangerouslySetInnerHTML={{ __html: themeBootstrapScript }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
