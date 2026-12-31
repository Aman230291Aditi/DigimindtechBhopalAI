import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const articulat = localFont({
  src: "../public/fonts/Articulat-CF-Normal.ttf",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digimind Technology",
  description:
    "DIGIMIND, established in 2010, is a fastgrowing enterprise solutions company capturing the market with its multi-tenanted cloud and mobile-based enterprise software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={articulat.className}>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
