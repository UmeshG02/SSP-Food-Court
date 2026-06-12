import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import CartSidebar from "@/components/cart/CartSidebar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SSP Food Court | Premium Restaurant & Cafe Experience",
  description: "Discover delicious food, premium coffee, online ordering, and table reservations at SSP Food Court.",
  keywords: "ssp food court, premium restaurant, cafe, online food ordering, table reservation, luxury dining",
  openGraph: {
    title: "SSP Food Court | Premium Restaurant & Cafe Experience",
    description: "Experience delicious food like never before. Fresh ingredients, amazing taste, and unforgettable dining.",
    url: "https://sspfoodcourt.com",
    siteName: "SSP Food Court",
    images: [
      {
        url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "SSP Food Court Fine Dining",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SSP Food Court | Premium Restaurant & Cafe Experience",
    description: "Discover delicious food, premium coffee, online ordering, and table reservations at SSP Food Court.",
    images: ["https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200"],
  },
  alternates: {
    canonical: "https://sspfoodcourt.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0F0F0F] text-white">
        <Navbar />
        <CartSidebar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
