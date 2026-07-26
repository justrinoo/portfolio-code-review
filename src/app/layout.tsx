import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Code Review Dashboard | GitHub PR Analytics",
  description:
    "Real-time PR metrics, code quality analysis, and team analytics powered by GitHub API. Built with Next.js 14 + Tailwind + Recharts.",
  keywords: [
    "code review",
    "github",
    "pr dashboard",
    "pull request analytics",
    "developer tools",
    "next.js portfolio",
  ],
  openGraph: {
    title: "Code Review Dashboard",
    description: "GitHub PR analytics with real-time metrics & charts",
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
      <body>{children}</body>
    </html>
  );
}
