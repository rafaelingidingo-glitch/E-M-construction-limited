import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "E&M Construction Company Limited | Building Quality. Delivering Excellence.",
  description:
    "E&M Construction Company Limited is a Tanzanian construction company offering reliable construction services and quality building material supply — from foundation to completion.",
  keywords: [
    "E&M Construction",
    "construction company Tanzania",
    "building materials supplier",
    "building construction",
    "civil engineering works",
    "cement",
    "steel",
    "roofing materials",
  ],
  icons: {
    icon: "/favicon-em.png",
  },
  openGraph: {
    title: "E&M Construction Company Limited",
    description:
      "Reliable construction services and quality building materials to support your projects from foundation to completion.",
    siteName: "E&M Construction Company Limited",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${inter.variable} antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
