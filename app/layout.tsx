import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ShoppingBag from "./components/ShoppingBag"; // ⬅️ 1. ADD THIS IMPORT LINE HERE

export const metadata: Metadata = {
  title: "Café Aura | Aesthetic Artisan Coffee",
  description: "Experience premium, micro-lot coffee roasted to perfection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased bg-[#FDFBF7] text-[#1A0F0A] min-h-screen flex flex-col justify-between">
        <Navbar />
        <ShoppingBag /> {/* ⬅️ 2. MOUNT THE COMPONENT HERE */}
        
        <div className="pt-24 flex-grow w-full">
          {children}
        </div>
        
        <Footer />
      </body>
    </html>
  );
}
