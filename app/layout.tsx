import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "School Automation | Save Teachers 10+ Hours/Week",
  description: "AI automation for Hong Kong schools. Instant grading, auto-reports, parent updates, attendance tracking. Built for teachers, by teachers.",
  keywords: "school automation, AI grading, education automation, Hong Kong schools, DSE, teacher tools",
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
