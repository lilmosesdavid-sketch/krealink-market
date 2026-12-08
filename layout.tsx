import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KreaLink — Talent deserves a marketplace",
  description: "Discover creative services and connect with talented people around the world.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}