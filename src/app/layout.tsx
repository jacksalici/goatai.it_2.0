import type { Metadata, Viewport } from "next";

import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "GoatAI — Under construction",
  description:
    "The GoatAI website is under construction. Our services are running as usual — write to info@goatai.it.",
  robots: "noindex",
};

export const viewport: Viewport = {
  themeColor: "#2b2b26",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
