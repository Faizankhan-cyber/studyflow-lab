import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StudyFlow Lab — Plan Smarter. Study Better. Achieve More.",
    template: "%s | StudyFlow Lab",
  },
  description:
    "Practical academic productivity tools for college and university students: Printable PDF planners, Google Sheets trackers, and Notion workspaces.",
  openGraph: {
    title: "StudyFlow Lab — Plan Smarter. Study Better. Achieve More.",
    description:
      "One organised system for managing academic responsibilities throughout the semester — in Printable PDF, Google Sheets, and Notion.",
    type: "website",
    siteName: "StudyFlow Lab",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FAFAF7] font-sans text-[#172554]">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
