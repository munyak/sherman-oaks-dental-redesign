import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Dental Services | Sherman Oaks Dental",
  description:
    "Explore the full range of dental services at Sherman Oaks Dental — from general and family dentistry to cosmetic procedures, dental implants, Invisalign, emergency care, and more.",
};

const services = [
  {
    name: "General & Family Dentistry",
    description:
      "Comprehensive care for the whole family, including professional cleanings, thorough exams, dental sealants, and fluoride treatments to keep smiles healthy at every age.",
    href: null,
  },
  {
    name: "Cosmetic Dentistry",
    description:
      "Transform your smile with porcelain veneers, professional teeth whitening, composite bonding, gum contouring, and complete smile makeovers tailored to your goals.",
    href: "/services/cosmetic-dentistry",
  },
  {
    name: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacement with single implants, implant-supported bridges, All-on-4, and implant-retained dentures placed with precision and care.",
    href: "/services/dental-implants",
  },
  {
    name: "Orthodontics & Invisalign",
    description:
      "Straighten your teeth discreetly with Invisalign clear aligners, traditional braces, or INBRACE lingual braces — all guided by our board-certified orthodontist, Dr. Balabegian.",
    href: "/services/invisalign",
  },
  {
    name: "Emergency Dentistry",
    description:
      "Dental emergencies do not wait, and neither do we. If you are experiencing severe pain, a broken tooth, or trauma, contact us immediately for prompt, compassionate care.",
    href: null,
  },
  {
    name: "Sedation Dentistry",
    description:
      "Dental anxiety should never stand between you and a healthy smile. We offer sedation options to help you relax completely during your treatment.",
    href: null,
  },
  {
    name: "Extractions & Oral Surgery",
    description:
      "From simple extractions to surgical removal of wisdom teeth, our team performs oral surgery procedures with skill and a focus on your comfort and recovery.",
    href: null,
  },
  {
    name: "Oral Appliances",
    description:
      "Custom-fitted oral appliances for sleep apnea, snoring, teeth grinding (bruxism), and TMJ disorders — non-invasive solutions that improve your quality of life.",
    href: null,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl text-white md:text-5xl lg:text-6xl">
            Our Dental Services
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#94a3b8]">
            From preventive care to advanced restorations and orthodontics, we
            provide a complete spectrum of dental services under one roof —
            delivered with precision, compassion, and the latest technology.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const content = (
                <div className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-md">
                  <h2 className="font-serif text-xl text-[#0f172a]">
                    {service.name}
                  </h2>
                  <p className="mt-3 flex-1 leading-relaxed text-[#64748b]">
                    {service.description}
                  </p>
                  {service.href && (
                    <span className="mt-6 inline-flex items-center text-sm font-medium text-[#0891b2]">
                      Learn more
                      <svg
                        className="ml-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </span>
                  )}
                </div>
              );

              return service.href ? (
                <Link key={service.name} href={service.href} className="group">
                  {content}
                </Link>
              ) : (
                <div key={service.name}>{content}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Not Sure Which Service You Need?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#94a3b8]">
            Schedule a consultation and we will create a personalized treatment
            plan that fits your goals and budget.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Schedule a Consultation
            </Link>
            <a
              href="tel:8187813411"
              className="inline-flex items-center rounded-full border border-white/20 px-8 py-3.5 font-medium text-white transition hover:bg-white/10"
            >
              Call (818) 781-3411
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
