import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "User Table Tracker",
  description: "Track user data with dynamic tables",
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
