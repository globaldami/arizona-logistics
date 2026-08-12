import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arizona Logistics | Move. Connect. Deliver.",
  description:
    "Safe, reliable and efficient rail freight transportation and export logistics for businesses across local and international markets.",
  keywords: [
    "Arizona Logistics",
    "rail freight",
    "rail export",
    "logistics Nigeria",
    "freight transportation",
    "Apapa logistics",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
