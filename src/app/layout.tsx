import type { Metadata } from "next";
import { cvData } from "@/data/cv";
import "./globals.css";

export const metadata: Metadata = {
  title: `${cvData.name} — ${cvData.title}`,
  description: cvData.summary,
  openGraph: {
    title: `${cvData.name} — ${cvData.title}`,
    description: cvData.summary,
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">{children}</body>
    </html>
  );
}
