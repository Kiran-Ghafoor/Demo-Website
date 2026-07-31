import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: {
    default: "Baig Tours Pakistan | Trips That Make Stories",
    template: "%s | Baig Tours Pakistan",
  },
  description:
    "Premium tour and travel booking across Pakistan and beyond. Hunza, Skardu, Naran, Turkey, Dubai and more — planned end to end.",
  keywords: [
    "Pakistan tours",
    "Hunza tour packages",
    "Skardu tours",
    "Baig Tours Pakistan",
    "Pakistan travel agency",
  ],
  openGraph: {
    title: "Baig Tours Pakistan | Trips That Make Stories",
    description:
      "Premium tour and travel booking across Pakistan and beyond.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
