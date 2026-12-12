import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXORA — Chess, Reimagined",
  description: "Train your mind. Discover, create and solve chess puzzles.",
  applicationName: "NEXORA",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "NEXORA" },
};

export const viewport: Viewport = {
  themeColor: "#090b14",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
