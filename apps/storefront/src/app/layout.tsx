import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudyFlow Lab — Plan Smarter. Study Better. Achieve More.",
  description:
    "Practical academic productivity tools for college and university students: printable PDF planners, Google Sheets trackers, and Notion workspaces.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--color-warm-white)] text-[var(--color-deep-navy)] font-sans">
        {children}
      </body>
    </html>
  );
}
