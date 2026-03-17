import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neal Desai — Engineering instincts. AI frontier.",
  description:
    "Builder, systems thinker, and technical communicator at the frontier of applied AI.",
  openGraph: {
    title: "Neal Desai",
    description:
      "Builder, systems thinker, and technical communicator at the frontier of applied AI.",
    url: "https://nealdes.ai",
    siteName: "nealdes.ai",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Neal Desai",
    description:
      "Builder, systems thinker, and technical communicator at the frontier of applied AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
