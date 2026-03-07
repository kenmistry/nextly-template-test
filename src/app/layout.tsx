import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
// import { PopupWidget }  from "@/components/PopupWidget";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AAAAA",
  description: "AAAAA description",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      new URL("/icon.png", "https://example.com"),
      { url: "/icons/icon.png", media: "(prefers-color-scheme: dark)" },
    ],
    shortcut: ["/icons/favicon-32x32.png"],
    apple: [
      { url: "/icons/apple-touch-icon.png" },
      {
        url: "/icons/android-chrome-192x192.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/icons/apple-touch-icon.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class">
          <Navbar />
          <div>{children}</div>
          <Footer />
          {/* <PopupWidget /> */}
        </ThemeProvider>
      </body>
    </html>
  );
}
