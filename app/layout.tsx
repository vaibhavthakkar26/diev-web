import type { Metadata } from "next";
import { Inter, Lobster } from "next/font/google";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/component/commons/Header";
import Footer from "@/component/commons/Footer";
import StickyCallbackButton from "@/component/commons/StickyCallbackButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter= Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400",]
});

const lobster = Lobster({
  variable: "--font-lobster",
  subsets: ["latin"],
  weight: ["400",]
});

export const metadata: Metadata = {
  title: "DIEV - Smart. Stylish. Safe.",
  description: "Discover DIEV – the next generation of electric scooters. Built for the bold, powered by electricity, designed for tomorrow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${lobster.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
        
      </body>
    </html>
  );
}
