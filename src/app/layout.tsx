import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Allura } from "next/font/google";
import "./globals.css";
import { proposalContent } from "@/data/proposalContent";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-allura",
  display: "swap",
});

export const metadata: Metadata = {
  title: proposalContent.couple.title,
  description:
    "An intimate, bespoke romantic experience created by Wajahat exclusively for Zoya.",
};

export const viewport: Viewport = {
  themeColor: "#35101F",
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
      className={`${cormorant.variable} ${dmSans.variable} ${allura.variable}`}
    >
      <body className="antialiased selection:bg-[#C7A66A]/30 selection:text-[#FAF4EC]">
        {children}
      </body>
    </html>
  );
}
