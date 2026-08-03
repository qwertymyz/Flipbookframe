import type { Metadata } from "next";
import { Space_Grotesk, Caveat, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "The Digital Flipbook & Frame | Developer & 2D Artist Portfolio",
  description: "Personal portfolio uniting full-stack system architecture (NestJS, Next.js, PostgreSQL) with hand-drawn 2D animation (FlipaClip) and layered illustration (MediBang Paint).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${caveat.variable} h-full antialiased dark`}
    >
      <body className="flex min-h-full flex-col text-neutral-900 dark:text-neutral-100 font-sans">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
