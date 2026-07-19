import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Public_Sans } from "next/font/google";
import SmoothScroll from "@/components/common/SmoothScroll";
import RefreshHome from "@/components/common/RefreshHome";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  
});

export const metadata: Metadata = {
  title: "Agama",
  description: "Portfolio of Agama",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${publicSans.variable} min-h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <RefreshHome />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
