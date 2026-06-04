import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const SITE_URL = "https://shermanoaksdental.com";
const PRACTICE_NAME = "Sherman Oaks Dental";
const PRACTICE_DESCRIPTION =
  "Sherman Oaks Dental provides comprehensive general dentistry and orthodontics in Sherman Oaks, CA. Dr. Mark J. Fotovat and Dr. Tenny Balabegian offer dental implants, cosmetic dentistry, Invisalign, and family dental care.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dentist Sherman Oaks, CA | Sherman Oaks Dental",
    template: "%s | Sherman Oaks Dental",
  },
  description: PRACTICE_DESCRIPTION,
  keywords: [
    "dentist Sherman Oaks",
    "dental implants Sherman Oaks",
    "cosmetic dentistry",
    "Invisalign Sherman Oaks",
    "orthodontist Sherman Oaks",
    "family dentist",
    "Sherman Oaks Dental",
    "Dr. Mark Fotovat",
    "Dr. Tenny Balabegian",
  ],
  authors: [{ name: PRACTICE_NAME }],
  creator: PRACTICE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: PRACTICE_NAME,
    title: "Dentist Sherman Oaks, CA | Sherman Oaks Dental",
    description: PRACTICE_DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sherman Oaks Dental - General Dentistry & Orthodontics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dentist Sherman Oaks, CA | Sherman Oaks Dental",
    description: PRACTICE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: PRACTICE_NAME,
  description: PRACTICE_DESCRIPTION,
  url: SITE_URL,
  telephone: "+1-818-781-3411",
  image: `${SITE_URL}/og-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "4849 Van Nuys Blvd, Suite 101",
    addressLocality: "Sherman Oaks",
    addressRegion: "CA",
    postalCode: "91403",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 34.1554,
    longitude: -118.4487,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
      opens: "08:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Thursday",
      opens: "07:00",
      closes: "16:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  priceRange: "$$",
  medicalSpecialty: ["GeneralDentistry", "Orthodontics"],
  availableService: [
    { "@type": "MedicalProcedure", name: "Dental Implants" },
    { "@type": "MedicalProcedure", name: "Cosmetic Dentistry" },
    { "@type": "MedicalProcedure", name: "Invisalign" },
    { "@type": "MedicalProcedure", name: "General Dentistry" },
    { "@type": "MedicalProcedure", name: "Orthodontics" },
    { "@type": "MedicalProcedure", name: "Teeth Whitening" },
    { "@type": "MedicalProcedure", name: "Dental Crowns" },
    { "@type": "MedicalProcedure", name: "Root Canal Therapy" },
  ],
  employee: [
    {
      "@type": "Dentist",
      name: "Dr. Mark J. Fotovat, DDS",
      jobTitle: "General Dentist",
      medicalSpecialty: "GeneralDentistry",
    },
    {
      "@type": "Dentist",
      name: "Dr. Tenny Balabegian",
      jobTitle: "Orthodontist",
      medicalSpecialty: "Orthodontics",
    },
  ],
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        {children}
        <Script
          id="json-ld-dentist"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
