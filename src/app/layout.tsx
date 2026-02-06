import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GIF Explorer - Search and Browse Amazing GIFs",
  description:
    "Discover and explore amazing GIFs from around the web. Search for your favorite GIFs and view them in stunning detail.",
  keywords: ["GIF", "search", "explore", "Giphy", "animated images"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
