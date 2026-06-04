import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Invisalign Sherman Oaks | Dr. Balabegian | Clear Aligners",
  description:
    "Straighten your teeth discreetly with Invisalign at Sherman Oaks Dental. Board-certified orthodontist Dr. Tenny Balabegian offers Invisalign, traditional braces, and INBRACE. Schedule today.",
};

const comparisonRows = [
  {
    feature: "Appearance",
    invisalign: "Nearly invisible clear aligners",
    braces: "Visible metal or ceramic brackets and wires",
  },
  {
    feature: "Removability",
    invisalign: "Removable for eating, brushing, and flossing",
    braces: "Fixed for the duration of treatment",
  },
  {
    feature: "Comfort",
    invisalign: "Smooth plastic with no sharp edges",
    braces: "May cause irritation to cheeks and lips",
  },
  {
    feature: "Diet Restrictions",
    invisalign: "No restrictions — remove aligners to eat",
    braces: "Avoid hard, sticky, and crunchy foods",
  },
  {
    feature: "Treatment Time",
    invisalign: "Typically 6 to 18 months",
    braces: "Typically 12 to 36 months",
  },
  {
    feature: "Office Visits",
    invisalign: "Check-ins every 6 to 8 weeks",
    braces: "Adjustments every 4 to 6 weeks",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Consultation",
    description:
      "Dr. Balabegian evaluates your teeth, bite, and jaw alignment, discusses your goals, and determines whether Invisalign is the right solution for you.",
  },
  {
    step: "02",
    title: "Custom Treatment Plan",
    description:
      "Using advanced 3D imaging, we map out every stage of your tooth movement and show you a digital preview of your final result before treatment begins.",
  },
  {
    step: "03",
    title: "Wear Your Aligners",
    description:
      "You will receive a series of custom aligners, each worn for about two weeks. Simply switch to the next set on schedule — no office visits required for each change.",
  },
  {
    step: "04",
    title: "Reveal Your Beautiful Smile",
    description:
      "Once your treatment is complete, enjoy your new straight smile. We provide retainers to keep your teeth in their perfect position for years to come.",
  },
];

export default function InvisalignPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-[#0891b2]">
            Orthodontics
          </p>
          <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl">
            Invisalign Clear Aligners
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#94a3b8]">
            Straighten your teeth without metal brackets or wires. Board-certified
            orthodontist Dr. Tenny Balabegian brings specialized expertise and
            precision to every Invisalign treatment at Sherman Oaks Dental.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Schedule Your Invisalign Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* What is Invisalign */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl text-[#0f172a] md:text-4xl">
                What Is Invisalign?
              </h2>
              <p className="mt-6 leading-relaxed text-[#64748b]">
                Invisalign is a modern orthodontic system that uses a series of
                custom-made, virtually invisible aligners to gradually move your
                teeth into their ideal position. Each set of aligners is
                precision-engineered using 3D scanning technology and worn for
                approximately two weeks before progressing to the next set.
              </p>
              <p className="mt-4 leading-relaxed text-[#64748b]">
                Because the aligners are removable, you can eat, drink, brush,
                and floss normally throughout your treatment. Most people will
                not even notice you are wearing them — making Invisalign the
                preferred choice for adults and teens who want to straighten
                their teeth without the look and feel of traditional braces.
              </p>
              <p className="mt-4 leading-relaxed text-[#64748b]">
                At Sherman Oaks Dental, your Invisalign treatment is overseen by
                Dr. Balabegian, a board-certified orthodontist with advanced
                training in dentofacial orthopedics and a track record of
                exceptional results.
              </p>
            </div>
            <div className="relative h-80 overflow-hidden rounded-2xl lg:h-96">
              <Image
                src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=80"
                alt="Invisalign clear aligners for discreet teeth straightening"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Invisalign vs Braces Comparison */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            Invisalign vs. Traditional Braces
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#64748b]">
            Both options can deliver beautiful results. Here is how they compare.
          </p>

          {/* Desktop Table */}
          <div className="mt-12 hidden overflow-hidden rounded-2xl bg-white shadow-sm md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-8 py-5 text-left font-serif text-lg text-[#0f172a]">
                    Feature
                  </th>
                  <th className="px-8 py-5 text-left font-serif text-lg text-[#0891b2]">
                    Invisalign
                  </th>
                  <th className="px-8 py-5 text-left font-serif text-lg text-[#0f172a]">
                    Traditional Braces
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={row.feature}
                    className={
                      index < comparisonRows.length - 1
                        ? "border-b border-gray-50"
                        : ""
                    }
                  >
                    <td className="px-8 py-4 font-medium text-[#0f172a]">
                      {row.feature}
                    </td>
                    <td className="px-8 py-4 text-[#64748b]">
                      {row.invisalign}
                    </td>
                    <td className="px-8 py-4 text-[#64748b]">{row.braces}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="mt-12 space-y-4 md:hidden">
            {comparisonRows.map((row) => (
              <div key={row.feature} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-medium text-[#0f172a]">{row.feature}</h3>
                <div className="mt-3 space-y-2">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-[#0891b2]">
                      Invisalign
                    </span>
                    <p className="mt-1 text-sm text-[#64748b]">
                      {row.invisalign}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-[#64748b]">
                      Braces
                    </span>
                    <p className="mt-1 text-sm text-[#64748b]">{row.braces}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-[#0f172a] md:text-4xl">
            Your Invisalign Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#64748b]">
            From consultation to your final reveal, the path to a straighter
            smile is simple and convenient.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0891b2] font-serif text-lg font-bold text-white">
                  {step.step}
                </div>
                <h3 className="mt-4 font-serif text-lg text-[#0f172a]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Also Offer */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-[#0f172a] md:text-4xl">
              We Also Offer
            </h2>
            <p className="mt-4 text-lg text-[#64748b]">
              Invisalign is not the only path to a straighter smile. Dr.
              Balabegian is experienced in a full range of orthodontic solutions.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="font-serif text-xl text-[#0f172a]">
                Traditional Braces
              </h3>
              <p className="mt-3 leading-relaxed text-[#64748b]">
                Time-tested and highly effective for complex orthodontic cases.
                Modern braces are smaller, more comfortable, and more efficient
                than ever before. Available in metal and clear ceramic options.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="font-serif text-xl text-[#0f172a]">
                INBRACE Lingual Braces
              </h3>
              <p className="mt-3 leading-relaxed text-[#64748b]">
                A truly invisible option. INBRACE braces are placed behind your
                teeth, so no one sees them at all. Ideal for patients who want
                the precision of braces with complete aesthetic discretion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Start Your Journey to a Straighter Smile
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#94a3b8]">
            Schedule a consultation with Dr. Balabegian to find out if
            Invisalign is the right choice for you. Your new smile is closer
            than you think.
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
