import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import Navbar from "./components/Navbar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Footer from "./components/Footer";
import LenisProvider from "./components/LenisProvider";
import HeroSlider from "./components/HeroSlider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const articulat = localFont({
  src: "../public/fonts/Articulat-CF-Normal.ttf",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI | Digimind Technology",
  description: "AI | Digimind Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={articulat.className}>
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
