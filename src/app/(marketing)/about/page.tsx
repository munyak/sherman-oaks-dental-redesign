import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Sherman Oaks Dental",
  description:
    "Meet Dr. Mark J. Fotovat and Dr. Tenny Balabegian at Sherman Oaks Dental. Learn about our patient-focused approach, advanced technology, and commitment to exceptional dental care in Sherman Oaks, CA.",
};

const doctors = [
  {
    name: "Dr. Mark J. Fotovat, DDS",
    title: "General Dentistry",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    credentials:
      "NYU College of Dentistry (2010) · GPR at St. Francis Hospital · E. Gerard Keen DDS Award for Oral and Maxillofacial Surgery (2011)",
    bio: "Dr. Fotovat brings a warm, patient-focused approach to every visit. With advanced training in general and restorative dentistry, he is dedicated to helping patients achieve optimal oral health in a comfortable, judgment-free environment. His commitment to continuing education ensures that every patient benefits from the latest techniques and technologies in modern dentistry.",
  },
  {
    name: "Dr. Tenny Balabegian, DDS",
    title: "Orthodontics",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    credentials:
      "UCLA Biochemistry (Latin Honors) · NYU Dental Doctorate (Top 1%) · Certificate in Orthodontics and Dentofacial Orthopedics + MBA, Roseman University · Member AAO and PCSO",
    bio: "Dr. Balabegian is a board-certified orthodontist who combines clinical precision with a genuine passion for transforming smiles. Her academic distinction and specialized training allow her to craft personalized treatment plans using the latest in orthodontic technology, including Invisalign, traditional braces, and INBRACE lingual braces.",
  },
];

const technologies = [
  {
    name: "Intra-Oral Camera",
    description:
      "See what we see. Our high-definition intra-oral cameras let you view detailed images of your teeth in real time, so you can make fully informed decisions about your care.",
  },
  {
    name: "Digital X-Rays",
    description:
      "Our digital radiography system reduces radiation exposure by up to 80% compared to traditional film X-rays, while producing clearer, more detailed diagnostic images.",
  },
  {
    name: "Soft Tissue Laser",
    description:
      "Minimally invasive laser treatment allows for precise gum contouring, faster healing times, and greater comfort during soft tissue procedures — often without the need for sutures.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl text-white md:text-5xl lg:text-6xl">
            About Sherman Oaks Dental
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#94a3b8]">
            A modern dental practice built on trust, precision, and a genuine
            commitment to your long-term oral health. We believe every patient
            deserves care that is thorough, transparent, and comfortable.
          </p>
        </div>
      </section>

      {/* Practice Story */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-[#0f172a] md:text-4xl">
              Our Story
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#64748b]">
              Located in the Sherman Oaks Medical Center at 4849 Van Nuys Blvd,
              Sherman Oaks Dental was founded on a simple belief: that
              exceptional dentistry starts with listening. From routine cleanings
              to complex restorations and orthodontic care, our team combines
              advanced training with a warm, unhurried approach to ensure every
              visit exceeds your expectations.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#64748b]">
              Our commitment to excellence extends beyond the dental chair. We
              invest in the latest technology, maintain the highest standards of
              sterilization and safety, and create a welcoming environment where
              patients of all ages feel at ease. Whether you are visiting for a
              routine checkup or considering a full smile transformation, you are
              in experienced, caring hands.
            </p>
          </div>
        </div>
      </section>

      {/* Doctor Cards */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            Meet Your Doctors
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#64748b]">
            Our doctors bring together decades of combined experience, advanced
            specializations, and a shared dedication to patient-centered care.
          </p>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {doctors.map((doctor) => (
              <div
                key={doctor.name}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative h-80 w-full">
                  <Image
                    src={doctor.image}
                    alt={`Portrait of ${doctor.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl text-[#0f172a]">
                    {doctor.name}
                  </h3>
                  <p className="mt-1 font-medium text-[#0891b2]">
                    {doctor.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748b]">
                    {doctor.credentials}
                  </p>
                  <p className="mt-4 leading-relaxed text-[#64748b]">
                    {doctor.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-[#0f172a] md:text-4xl">
              Advanced Technology
            </h2>
            <p className="mt-4 text-lg text-[#64748b]">
              We invest in modern dental technology so you receive the most
              accurate diagnoses and the most comfortable treatments available.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {technologies.map((tech) => (
              <div key={tech.name} className="rounded-2xl bg-[#faf9f6] p-8">
                <h3 className="font-serif text-xl text-[#0f172a]">
                  {tech.name}
                </h3>
                <p className="mt-3 leading-relaxed text-[#64748b]">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Schedule Your Visit Today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#94a3b8]">
            Experience the difference that personalized, technology-driven
            dental care can make. We welcome new patients and look forward to
            meeting you.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Book an Appointment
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
