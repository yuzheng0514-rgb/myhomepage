import type { Metadata } from "next";
import "@fontsource/allura/latin-400.css";
import "@fontsource-variable/lora";
import "@fontsource-variable/source-sans-3";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yuzheng Dong",
  description:
    "Academic homepage of Yuzheng Dong, a Ph.D. student at Renmin University of China working on optimal transport, data subsampling, and time series.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem('theme');
            if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
