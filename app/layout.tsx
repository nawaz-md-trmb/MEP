import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trimble Estimation MEP — Product Overview",
  description:
    "Stop guesstimating. Start estimating. Trimble Estimation MEP helps MEP contractors complete estimates faster and with more confidence — straight from a web browser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
