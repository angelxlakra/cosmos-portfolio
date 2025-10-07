import type { Metadata } from "next";
import { Inter, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { Starfield } from "@/components/ui/Starfield";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Display font for headings, hero text, mission names
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cosmos Portfolio | Angel Lakra",
  description:
    "Interactive portfolio exploring AI, LLMs, and frontend craftsmanship",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-family-body antialiased">
        <Starfield />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
