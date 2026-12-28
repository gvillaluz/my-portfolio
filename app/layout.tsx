import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { PageViews } from "@/components/page-views";
import { publicPages } from "@/lib/discovery";
import { origin } from "@/lib/origin";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  const endpoint =
    process.env.PLAUSIBLE_ENDPOINT ||
    (process.env.VERCEL_ENV === "production" ? "vercel" : undefined);
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        {children}
        <footer className="mx-auto flex max-w-5xl items-start justify-between gap-2 border-t px-6 py-8 text-sm text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Kian Salaysay
            <span className="mt-1 block">Designed and built in Bulacan.</span>
          </span>
          <a className="shrink-0" href="/">
            Home ↑
          </a>
        </footer>
        {endpoint && (
          <PageViews
            endpoint={endpoint}
            origin={origin}
            paths={publicPages.map(({ path }) => path)}
          />
        )}
      </body>
    </html>
  );
}
