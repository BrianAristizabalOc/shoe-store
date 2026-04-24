import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const font = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });

export const metadata: Metadata = {
  title: "STRYDE | Premium Footwear",
  description: "Calzado de lujo para quienes no se conforman con lo ordinario.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${font.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#080806] text-white" style={{ fontFamily: "var(--font-space), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
