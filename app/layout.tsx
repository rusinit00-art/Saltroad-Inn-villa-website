import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Saltroad Inn Weligama | Coastal Villa, Rooms & Upstairs Restaurant",
  verification: { google: "T-XBzHyqBRq3sV6BfFsneXOrKUeLQPlMvpgGM8AMYCM" },
  description:
    "Stay at Saltroad Inn, 159 New Galle Road, Paranakade, Weligama, Southern Province, Sri Lanka. Family Room & Deluxe Double Rooms with kitchen, private bathroom, breakfast included & upstairs dining. Hotline / WhatsApp: 076 740 6735.",
  keywords: [
    "Saltroad Inn",
    "Saltroad Inn Weligama",
    "Villa in Weligama",
    "Best Guest House in Weligama",
    "Rooms in Weligama Sri Lanka",
    "Weligama Beach Accommodation",
    "Upstairs Restaurant Weligama",
    "Family Room Weligama",
    "Southern Province Villa Sri Lanka",
    "Surf Stay Weligama",
    "Paranakade Weligama Guest House",
  ],
  openGraph: {
    title: "Saltroad Inn | Coastal Villa & Upstairs Dining, Weligama",
    description:
      "Family & Double Rooms with kitchen, private bathroom, breakfast included & upstairs restaurant in Weligama, Southern Province. Direct booking: 076 740 6735.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Saltroad Inn",
    description:
      "Coastal Villa and Upstairs Restaurant in Weligama, Southern Province, Sri Lanka offering Family and Double Rooms with kitchen, private bathrooms, and breakfast included.",
    telephone: "+94767406735",
    email: "saltroadinn128@gmail.com",
    priceRange: "LKR 18,000 - LKR 25,000",
    sameAs: [
      "https://www.facebook.com/share/1KAiqE6VY7/",
      "https://www.instagram.com/saltroadinn?dmpr=MWRlcmV1d29rZDNqcQ==",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "159, New Galle Road, Paranakade",
      addressLocality: "Weligama",
      addressRegion: "Southern Province",
      postalCode: "81700",
      addressCountry: "LK",
    },
    checkinTime: "14:00",
    checkoutTime: "11:00",
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-stone-50 text-stone-900`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}