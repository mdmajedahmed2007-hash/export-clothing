import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCartBar from "@/components/StickyCartBar";
import { CartProvider } from "@/components/CartProvider";

export const metadata: Metadata = {
  title: { default: "Export - Clothing — Premium Men's Winter Wear | Moulvi Bazar, Sylhet", template: "%s | Export - Clothing" },
  description: "Export - Clothing — men's premium winter wear, export quality. Henley, sweater, hoodie, jacket. Buy 3 get 1 free — any 4 for ৳1,299. M Saifur Rahman Road, Moulvi Bazar, Sylhet. Home delivery all over Bangladesh.",
  openGraph: {
    title: "Export - Clothing — Premium Men's Wear, Sylhet",
    description: "Winter premium collection 2026. Buy 3 get 1 free — any 4 for only ৳1,299. Honesty is our identity.",
    type: "website",
  },
  icons: { icon: "/images/logo.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="page-enter">{children}</main>
          <Footer />
          <StickyCartBar />
        </CartProvider>
      </body>
    </html>
  );
}
