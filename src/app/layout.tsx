import type { Metadata } from "next";
import localFont from "next/font/local";
import { Agentation } from "agentation";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/inter-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../public/fonts/inter-italic-latin.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const oswald = localFont({
  src: "../../public/fonts/oswald-latin.woff2",
  weight: "200 700",
  style: "normal",
  variable: "--font-oswald",
  display: "swap",
});

const tasaOrbiter = localFont({
  src: "../../public/fonts/tasa-orbiter-latin.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-tasa-orbiter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "iMPLEMENTAi.ae | ChatGPT Business Setup & Agentic AI Implementation in Dubai",
  description:
    "Dubai AI implementation consultancy turning repeat weekly team work into governed ChatGPT workflows, reusable Skills, and durable FolderDesk operations for UAE SMEs.",
  openGraph: {
    title: "iMPLEMENTAi.ae | ChatGPT Business Setup & Agentic AI Implementation",
    description:
      "We turn ordinary ChatGPT into a governed agentic AI operating system around your company context, tools, rules, and approvals. Implementation from AED 3,500.",
    type: "website",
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
      className={`${inter.variable} ${oswald.variable} ${tasaOrbiter.variable}`}
    >
      <body>
        <SmoothCursor />
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
