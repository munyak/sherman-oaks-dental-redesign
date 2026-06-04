import type { Metadata } from "next";

import Hero from "./_components/sections/Hero";
import TrustBar from "./_components/sections/TrustBar";
import ServicesGrid from "./_components/sections/ServicesGrid";
import AboutPreview from "./_components/sections/AboutPreview";
import Testimonials from "./_components/sections/Testimonials";
import CTASection from "./_components/sections/CTASection";
import InsuranceBar from "./_components/sections/InsuranceBar";

export const metadata: Metadata = {
  title:
    "Sherman Oaks Dental | Dr. Fotovat & Dr. Balabegian | Dentist in Sherman Oaks, CA",
  description:
    "Sherman Oaks Dental offers dental implants, cosmetic dentistry, Invisalign, emergency care & more. Trusted by families in Sherman Oaks, CA. Call (818) 781-3411.",
  openGraph: {
    title: "Sherman Oaks Dental | Your Smile Deserves Expert Care",
    description:
      "Comprehensive dental care in the heart of Sherman Oaks. From routine cleanings to complete smile makeovers, Drs. Fotovat & Balabegian deliver results you'll love.",
    type: "website",
    locale: "en_US",
    url: "https://shermanoaksdental.com",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AboutPreview />
      <Testimonials />
      <CTASection />
      <InsuranceBar />
    </>
  );
}
