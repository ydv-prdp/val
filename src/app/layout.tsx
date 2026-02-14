import type { Metadata } from "next";
import { Pacifico, Outfit } from "next/font/google";
import "./globals.css";

const pacifico = Pacifico({
  weight: "400",
  variable: "--font-romantic",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Happy Valentine's Day!",
  description: "A special message for my Valentine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${pacifico.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
