import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { PageViews } from "@/components/page-views";
import { publicPages } from "@/lib/discovery";
import { origin } from "@/lib/origin";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  const endpoint = process.env.PLAUSIBLE_ENDPOINT;
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        {children}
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
