import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "InterviewIQ — Ace Your AI-Powered Job Interview",
  description:
    "The AI interview coach that trains you to succeed in modern hiring pipelines. Practice with real-world scenarios, get instant feedback, and outperform the bots.",
  openGraph: {
    title: "InterviewIQ — Ace Your AI-Powered Job Interview",
    description:
      "Train for AI-screened interviews with personalized coaching, role-specific question banks, and real-time performance analytics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
