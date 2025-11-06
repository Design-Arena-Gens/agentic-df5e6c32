import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexaurro | Digital Service Partner",
  description:
    "Nexaurro delivers digital marketing, web development, UI/UX design, and business solutions that accelerate growth.",
  metadataBase: new URL("https://agentic-df5e6c32.vercel.app"),
  openGraph: {
    title: "Nexaurro | Digital Service Partner",
    description:
      "Partner with Nexaurro for digital marketing, web development, UI/UX design, and business solutions crafted for growth.",
    url: "https://agentic-df5e6c32.vercel.app",
    siteName: "Nexaurro",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexaurro | Digital Service Partner",
    description:
      "End-to-end digital marketing, web design, and business transformation services by Nexaurro.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
