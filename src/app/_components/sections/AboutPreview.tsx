import Image from "next/image";
import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="bg-[#faf9f6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80"
                alt="Sherman Oaks Dental team providing personalized patient care"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div
              className="absolute -top-4 -right-4 w-32 h-32 bg-[#0891b2]/10 rounded-2xl -z-10"
              aria-hidden="true"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-6">
              Meet Your Sherman Oaks Dental Team
            </h2>
            <div className="space-y-4 text-[#64748b] text-lg leading-relaxed mb-8">
              <p>
                Led by Dr. Mark J. Fotovat, DDS and Dr. Tenny Balabegian, DDS,
                our team combines advanced training with genuine compassion.
                Both doctors are proud graduates of NYU College of Dentistry and
                bring decades of combined experience to every patient
                interaction.
              </p>
              <p>
                Our Sherman Oaks office is equipped with the latest digital
                imaging, laser dentistry, and CAD/CAM technology, ensuring
                precise diagnoses and comfortable treatments. We believe every
                patient deserves care that is thorough, transparent, and
                tailored to their unique needs.
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#0891b2] font-medium text-base hover:text-[#0e7490] transition-colors"
            >
              Meet Our Team
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path
                  fillRule="evenodd"
                  d="M5 10a.75.75 0 0 1 .75-.75h6.638L10.23 7.29a.75.75 0 1 1 1.04-1.08l3.5 3.25a.75.75 0 0 1 0 1.08l-3.5 3.25a.75.75 0 1 1-1.04-1.08l2.158-1.96H5.75A.75.75 0 0 1 5 10Z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
