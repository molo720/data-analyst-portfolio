import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const display = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

const description =
  "Portfolio of Mololuwa Ajiteru (Molo), an entry-level data analyst. Computer science graduate, NLP project work, and remote customer support experience.";

export const metadata: Metadata = {
  description,
  authors: [{ name: "Mololuwa Ajiteru" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Mololuwa Ajiteru (Molo) — Data Analyst",
    description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mololuwa Ajiteru (Molo) — Data Analyst",
    description,
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
