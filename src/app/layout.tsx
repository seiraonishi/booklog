import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/header";
import MenuBar from "@/app/components/menubar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Booklog",
  description: "My personal book log",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="ja">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          antialiased
          min-h-screen
          bg-[#faf7f2]       /* クリーム色の紙 */
          text-[#3b2f2f]     /* 濃いブラウン */
        `}
      >
        <Header />
        <MenuBar />
        <main className="w-full px-6 py-6">{children}</main>
      </body>
    </html>
  );
}
