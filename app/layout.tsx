import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClientFlow CRM - Manage Leads. Grow Relationships. Close More Deals.",
  description: "A modern CRM for sales teams, agencies, and growing businesses. Pipeline management, lead tracking, analytics, and AI insights.",
  openGraph: {
    title: "ClientFlow CRM",
    description: "The CRM built for teams that move fast.",
    url: "https://clientflow.io"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
    (function() {
      try {
        var t = localStorage.getItem('cf-theme') ||
          (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark', t === 'dark');
        localStorage.setItem('cf-theme', t);
      } catch (e) {}
    })();
  `
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
