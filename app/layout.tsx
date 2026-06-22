import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "American Share by ben",
  description: "เว็บคำนวณเงินที่ต้องจ่ายให้เพื่อนในกลุ่ม",
  keywords: ["American Share", "คำนวณเงิน", "เพื่อน", "แบ่งเงิน"],
  authors: [{ name: "ben" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={prompt.className}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
