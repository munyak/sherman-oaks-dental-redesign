import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dental Implants in Sherman Oaks, CA | Sherman Oaks Dental",
  description:
    "Restore missing teeth with dental implants at Sherman Oaks Dental. We offer single tooth implants, implant-supported bridges, All-on-4, bone grafting, and more. Schedule your consultation today.",
  openGraph: {
    title: "Dental Implants in Sherman Oaks, CA | Sherman Oaks Dental",
    description:
      "Permanent, natural-looking tooth replacement. Single implants, All-on-4, implant-supported bridges and dentures. Call (818) 781-3411.",
  },
};

const implantTypes = [
  {
    name: "Single Tooth Implants",
    description:
      "Replace an individual missing tooth with a titanium post and custom porcelain crown that looks, feels, and functions like your natural tooth.",
  },
  {
    name: "Implant-Supported Bridges",
    description:
      "Bridge the gap of multiple missing teeth using two implant posts to support a fixed, natural-looking bridge — no adhesives, no removable parts.",
  },
  {
    name: "All-on-4 Full-Arch Restoration",
    description:
      "Restore an entire arch of teeth using just four strategically placed implants. A life-changing solution for patients with significant tooth loss.",
  },
  {
    name: "Implant-Supported Dentures",
    description:
      "Secure your dentures with implant anchors for a stable, comfortable fit that eliminates slipping and restores full chewing function.",
  },
  {
    name: "Bone Grafting",
    description:
      "If bone density has diminished, we can rebuild the jawbone with grafting procedures to create a strong foundation for successful implant placement.",
  },
];

const benefits = [
  {
    title: "Look and Feel Natural",
    description:
      "Implants are designed to match your natural teeth in color, shape, and function — most people cannot tell the difference.",
  },
  {
    title: "Preserve Jawbone Health",
    description:
      "Unlike bridges or dentures, implants stimulate the jawbone and prevent the bone deterioration that follows tooth loss.",
  },
  {
    title: "Built to Last a Lifetime",
    description:
      "With proper care, dental implants can last decades — often a lifetime — making them one of the most durable restorations available.",
  },
  {
    title: "Eat What You Love",
    description:
      "Implants restore full chewing power, so you can enjoy your favorite foods without restriction or discomfort.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We examine your oral health, take digital X-rays, and discuss your goals to determine whether implants are right for you.",
  },
  {
    step: "02",
    title: "Treatment Planning",
    description:
      "Using advanced imaging, we create a precise, personalized treatment plan that maps every detail of your implant procedure.",
  },
  {
    step: "03",
    title: "Implant Placement",
    description:
      "The titanium implant post is surgically placed into the jawbone with precision and care, under local anesthesia or sedation.",
  },
  {
    step: "04",
    title: "Healing & Osseointegration",
    description:
      "Over three to six months, the implant fuses with your jawbone, creating a permanent, rock-solid foundation for your restoration.",
  },
  {
    step: "05",
    title: "Final Restoration",
    description:
      "Once healed, a custom-crafted porcelain crown, bridge, or denture is attached to your implant for a beautiful, functional result.",
  },
];

const faqs = [
  {
    question: "How much do dental implants cost?",
    answer:
      "The cost of dental implants varies depending on the number of implants, the type of restoration, and whether preparatory procedures like bone grafting are needed. During your consultation, we provide a detailed estimate and discuss financing options including CareCredit, LendingClub, and our in-house payment plans. Many PPO dental insurance plans also cover a portion of implant treatment.",
  },
  {
    question: "How long does the implant process take from start to finish?",
    answer:
      "The entire process typically takes four to eight months. After implant placement, a healing period of three to six months allows the implant to fuse with the bone. Once osseointegration is complete, the final crown or restoration is placed. In select cases, same-day temporary restorations may be possible.",
  },
  {
    question: "Is the dental implant procedure painful?",
    answer:
      "Most patients report that the procedure is far more comfortable than they expected. We use local anesthesia and offer sedation options for added comfort. Post-procedure discomfort is typically mild and manageable with over-the-counter pain medication, and most patients return to normal activities within a day or two.",
  },
  {
    question: "Am I a candidate for dental implants?",
    answer:
      "Most adults with good general health are candidates for dental implants. Adequate jawbone density is important, but even patients who have experienced bone loss may qualify after a bone grafting procedure. Conditions such as uncontrolled diabetes or heavy smoking may affect eligibility. The best way to find out is to schedule a consultation.",
  },
];

export default function DentalImplantsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-[#0891b2]">
            Restorative Dentistry
          </p>
          <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl">
            Dental Implants in Sherman Oaks
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#94a3b8]">
            Replace missing teeth with permanent, natural-looking dental
            implants. Our experienced team uses advanced technology and
            meticulous planning to restore your smile, your confidence, and your
            quality of life.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Schedule Your Implant Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* What Are Dental Implants */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl text-[#0f172a] md:text-4xl">
                What Are Dental Implants?
              </h2>
              <p className="mt-6 leading-relaxed text-[#64748b]">
                A dental implant is a small titanium post that is surgically
                placed into the jawbone to serve as an artificial tooth root.
                Once the implant integrates with the bone — a process called
                osseointegration — a custom crown, bridge, or denture is
                attached on top, creating a restoration that looks, feels, and
                functions just like a natural tooth.
              </p>
              <p className="mt-4 leading-relaxed text-[#64748b]">
                Unlike traditional bridges or removable dentures, implants do
                not require altering adjacent healthy teeth and actually help
                preserve the jawbone by providing the stimulation it needs to
                maintain its density and shape.
              </p>
            </div>
            <div className="relative h-80 overflow-hidden rounded-2xl lg:h-96">
              <Image
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80"
                alt="Modern dental implant technology at Sherman Oaks Dental"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Types We Offer */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            Types of Dental Implants We Offer
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#64748b]">
            Every patient is unique. We offer a full range of implant solutions
            to match your specific needs.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {implantTypes.map((type) => (
              <div key={type.name} className="rounded-2xl bg-white p-8 shadow-sm">
                <h3 className="font-serif text-lg text-[#0f172a]">
                  {type.name}
                </h3>
                <p className="mt-3 leading-relaxed text-[#64748b]">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            Benefits of Dental Implants
          </h2>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0891b2]/10">
                  <svg
                    className="h-6 w-6 text-[#0891b2]"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-lg text-[#0f172a]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            The Implant Process
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#64748b]">
            From your first consultation to your final restoration, we guide
            you through every step with clarity and care.
          </p>

          <div className="mt-16 space-y-8">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="flex gap-6 rounded-2xl bg-white p-8 shadow-sm"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#0891b2] font-serif text-lg font-bold text-white">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#0f172a]">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-[#64748b]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-16 max-w-3xl space-y-8">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-gray-100 pb-8">
                <h3 className="font-serif text-lg text-[#0f172a]">
                  {faq.question}
                </h3>
                <p className="mt-3 leading-relaxed text-[#64748b]">
                  {faq.answer}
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
            Schedule Your Implant Consultation
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#94a3b8]">
            Find out if dental implants are right for you. Our team will
            evaluate your oral health, answer your questions, and create a
            personalized treatment plan.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Book a Consultation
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
