import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-[#0c1425] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
          Ready for a Healthier, More Beautiful Smile?
        </h2>
        <p className="text-[#94a3b8] text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
          Schedule your appointment today and experience the Sherman Oaks Dental
          difference.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-14 px-8 bg-[#0891b2] hover:bg-[#0e7490] text-white font-sans font-medium text-base rounded-full transition-colors duration-200"
          >
            Book Appointment
          </Link>
          <a
            href="tel:+18187813411"
            className="inline-flex items-center justify-center h-14 px-8 border-2 border-white text-white font-sans font-medium text-base rounded-full hover:bg-white hover:text-[#0c1425] transition-colors duration-200"
          >
            Call Us: (818) 781-3411
          </a>
        </div>
      </div>
    </section>
  );
}
