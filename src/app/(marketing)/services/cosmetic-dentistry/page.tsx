import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cosmetic Dentistry Sherman Oaks | Veneers, Whitening & More",
  description:
    "Enhance your smile with cosmetic dentistry at Sherman Oaks Dental. We offer porcelain veneers, professional teeth whitening, composite bonding, crowns, gum contouring, and complete smile makeovers.",
};

const cosmeticServices = [
  {
    name: "Porcelain Veneers",
    description:
      "Ultra-thin, custom-crafted porcelain shells bonded to the front of your teeth to correct chips, gaps, discoloration, and misalignment. The result is a flawless, natural-looking smile that can last 15 years or more.",
  },
  {
    name: "Professional Teeth Whitening",
    description:
      "Dramatically brighten your smile with professional-grade whitening treatments that are safer and more effective than over-the-counter options. Choose in-office whitening for immediate results or custom take-home trays for convenience.",
  },
  {
    name: "Composite Bonding",
    description:
      "A fast, affordable way to repair chips, cracks, gaps, and discoloration. Tooth-colored composite resin is sculpted directly onto your teeth and shaped to blend seamlessly with your natural smile.",
  },
  {
    name: "Porcelain Crowns",
    description:
      "Restore damaged or weakened teeth with all-porcelain crowns that match the color and translucency of your natural teeth. Durable, beautiful, and designed for long-lasting results.",
  },
  {
    name: "Gum Contouring",
    description:
      "Reshape your gumline with precision soft tissue laser treatment to correct a gummy smile or uneven gum levels. Minimally invasive with fast healing and dramatic aesthetic improvement.",
  },
  {
    name: "Complete Smile Makeovers",
    description:
      "A comprehensive plan combining multiple cosmetic procedures — veneers, whitening, bonding, crowns, and more — to completely transform your smile into one you are proud to show off.",
  },
];

export default function CosmeticDentistryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-[#0891b2]">
            Cosmetic Dentistry
          </p>
          <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl">
            The Smile You Have Always Wanted
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#94a3b8]">
            At Sherman Oaks Dental, cosmetic dentistry is about more than
            aesthetics — it is about giving you the confidence that comes with
            a smile you truly love. From subtle enhancements to dramatic
            transformations, we tailor every treatment to your unique goals.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Schedule a Cosmetic Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            Our Cosmetic Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#64748b]">
            Each treatment is planned with precision and delivered with
            artistry, so your results look natural and feel like you.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cosmeticServices.map((service) => (
              <div
                key={service.name}
                className="rounded-2xl bg-white p-8 shadow-sm"
              >
                <h3 className="font-serif text-xl text-[#0f172a]">
                  {service.name}
                </h3>
                <p className="mt-3 leading-relaxed text-[#64748b]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-[#0f172a] md:text-4xl">
              Before &amp; After Gallery
            </h2>
            <p className="mt-4 text-lg text-[#64748b]">
              See the transformative results our patients have achieved with
              cosmetic dentistry at Sherman Oaks Dental.
            </p>

            <div className="mt-12 rounded-2xl border-2 border-dashed border-gray-200 bg-[#faf9f6] p-12">
              <div className="flex flex-col items-center">
                <svg
                  className="h-12 w-12 text-[#64748b]/40"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
                  />
                </svg>
                <p className="mt-4 font-medium text-[#0f172a]">
                  Photo Gallery Coming Soon
                </p>
                <p className="mt-2 text-sm text-[#64748b]">
                  We are currently preparing our before-and-after gallery.
                  In the meantime, ask to see results during your consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Ready to Transform Your Smile?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#94a3b8]">
            Schedule a cosmetic consultation to explore the possibilities. We
            will discuss your goals, review your options, and create a plan that
            works for you.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Book Your Consultation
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
