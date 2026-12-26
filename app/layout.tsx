import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Nikhil Anand | Developer Portfolio",
  description: "Personal portfolio of Nikhil Anand — BCA student, software developer in progress, and AIT Thailand Global Innovation Internship alumnus.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Nikhil Anand | Developer Portfolio",
    description: "Building thoughtful digital experiences with code, curiosity and a problem-solving mindset.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-ink text-white antialiased`}>{children}</body>
    </html>
  );
}
