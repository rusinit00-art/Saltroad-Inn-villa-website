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
  title: "Saltroad Inn | Coastal Villa & Upstairs Restaurant in Weligama, Sri Lanka",
  description:
    "Stay at Saltroad Inn, 159 New Galle Road, Paranakade, Weligama. Spacious Family Room & Double Rooms with kitchen, private bathroom, breakfast included & upstairs restaurant. Book direct: +94 76 740 6735.",
  keywords: [
    "Saltroad Inn Weligama",
    "Weligama Villa",
    "Weligama Guest House",
    "Restaurant in Weligama",
    "Family Room Weligama Sri Lanka",
  ],
  openGraph: {
    title: "Saltroad Inn | Coastal Villa & Restaurant, Weligama",
    description:
      "Comfortable Family & Double Rooms with breakfast included and authentic upstairs restaurant in Weligama, Sri Lanka. Direct reservations: 076 740 6735.",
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
      "Coastal Villa and Upstairs Restaurant in Weligama offering Family and Double Rooms with kitchen, private bathrooms, and breakfast included.",
    telephone: "+94767406735",
    email: "saltroadinn128@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "159, New Galle Road, Paranakade",
      addressLocality: "Weligama",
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