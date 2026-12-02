import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";

import { MotionProvider } from "@/components/motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  // The optical size axis, so headings can be forced to opsz 36 (heading-36pt).
  axes: ["opsz"],
});
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: {
    default: "GoatAI — Artificial Intelligence, powered by humans",
    template: "%s — GoatAI",
  },
  description:
    "Born in a university lab in Modena, we build AI and computer vision tailored to your needs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${newsreader.variable}`}>
      <body className="flex min-h-svh flex-col">
        <MotionProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
