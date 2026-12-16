import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shots By Hanif | Cinematic Wedding Photography & Film — Birmingham & UK",
  description:
    "Rated 4.8★ across 142 Google reviews. Natural, unscripted wedding photography and cinema across Birmingham, the West Midlands, and the UK.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#D4AF6A] selection:text-[#0E0C0A]">
        {children}
      </body>
    </html>
  );
}
