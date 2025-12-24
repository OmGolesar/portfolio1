import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"; // Using Geist as it's the default and highly legible
import "./globals.css";
import { cn } from "@/lib/utils";
import IDCard from "@/components/id-card";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Om Golesar - DevSecOps Engineer", // Using the name from the request context/link
  description: "Personal portfolio of Om Golesar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          "antialiased bg-zinc-950 text-zinc-100 min-h-screen selection:bg-zinc-800 selection:text-zinc-100"
        )}
      >
        <IDCard />
        <div className="mx-auto max-w-2xl px-6 py-20 md:py-24">
          {children}
        </div>
      </body>
    </html>
  );
}
