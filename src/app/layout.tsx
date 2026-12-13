import type { Metadata } from "next";
import "./globals.css";
import MotionProvider from "@/components/motion/MotionProvider";
import { profile } from "@/data/portfolio";

const title = `${profile.name} | ${profile.title}`;

export const metadata: Metadata = {
  title,
  description: profile.description,
  keywords: [
    profile.title,
    "SecOps",
    "DFIR",
    "Security Operations",
    "Threat Detection",
    "네트워크 보안",
    "포트폴리오",
    "Python",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description: profile.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="antialiased font-sans overflow-x-hidden">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
