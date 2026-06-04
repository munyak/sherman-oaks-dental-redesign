import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Sherman Oaks Dental | Book Your Appointment",
  description:
    "Contact Sherman Oaks Dental at (818) 781-3411 or book online. Located at 4849 Van Nuys Blvd, Suite 101, Sherman Oaks, CA 91403. Open Mon-Wed 8-5, Thu 7-4, Sat 9-1.",
};

const hours = [
  { day: "Monday", time: "8:00 AM – 5:00 PM" },
  { day: "Tuesday", time: "8:00 AM – 5:00 PM" },
  { day: "Wednesday", time: "8:00 AM – 5:00 PM" },
  { day: "Thursday", time: "7:00 AM – 4:00 PM" },
  { day: "Friday", time: "Closed" },
  { day: "Saturday", time: "9:00 AM – 1:00 PM (by appointment)" },
  { day: "Sunday", time: "Closed" },
];

const insuranceOptions = [
  "PPO Insurance Plans",
  "CareCredit",
  "LendingClub",
  "In-House Financing",
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl text-white md:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#94a3b8]">
            We would love to hear from you. Whether you are ready to schedule an
            appointment, have a question about our services, or need directions
            to our office, we are here to help.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* Left: Contact Form */}
            <div>
              <h2 className="font-serif text-2xl text-[#0f172a] md:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-3 text-[#64748b]">
                Fill out the form below and our team will get back to you within
                one business day.
              </p>

              <form className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[#0f172a]"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="John Smith"
                    className="mt-2 block w-full rounded-xl border border-gray-200 bg-[#faf9f6] px-4 py-3 text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#0891b2] focus:outline-none focus:ring-1 focus:ring-[#0891b2]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#0f172a]"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    className="mt-2 block w-full rounded-xl border border-gray-200 bg-[#faf9f6] px-4 py-3 text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#0891b2] focus:outline-none focus:ring-1 focus:ring-[#0891b2]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-[#0f172a]"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    autoComplete="tel"
                    placeholder="(818) 555-0123"
                    className="mt-2 block w-full rounded-xl border border-gray-200 bg-[#faf9f6] px-4 py-3 text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#0891b2] focus:outline-none focus:ring-1 focus:ring-[#0891b2]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#0f172a]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    className="mt-2 block w-full resize-none rounded-xl border border-gray-200 bg-[#faf9f6] px-4 py-3 text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#0891b2] focus:outline-none focus:ring-1 focus:ring-[#0891b2]"
                  />
                </div>

                <button
                  type="button"
                  className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Right: Contact Info */}
            <div className="space-y-10">
              {/* Address */}
              <div>
                <h2 className="font-serif text-2xl text-[#0f172a] md:text-3xl">
                  Visit Our Office
                </h2>
                <p className="mt-3 text-[#64748b]">
                  Conveniently located in the Sherman Oaks Medical Center, near
                  the 101/405 interchange.
                </p>
                <address className="mt-4 not-italic leading-relaxed text-[#0f172a]">
                  4849 Van Nuys Blvd, Suite 101
                  <br />
                  Sherman Oaks, CA 91403
                </address>
                <a
                  href="tel:8187813411"
                  className="mt-2 inline-block font-medium text-[#0891b2] hover:text-[#0e7490]"
                >
                  (818) 781-3411
                </a>
              </div>

              {/* Map Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#faf9f6]">
                <div className="flex h-64 flex-col items-center justify-center p-8 text-center">
                  <svg
                    className="h-10 w-10 text-[#64748b]/40"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                    />
                  </svg>
                  <p className="mt-3 font-medium text-[#0f172a]">
                    4849 Van Nuys Blvd, Suite 101
                  </p>
                  <p className="text-sm text-[#64748b]">
                    Sherman Oaks, CA 91403
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=4849+Van+Nuys+Blvd+Suite+101+Sherman+Oaks+CA+91403"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-sm font-medium text-[#0891b2] hover:text-[#0e7490]"
                  >
                    Get Directions on Google Maps
                  </a>
                </div>
              </div>

              {/* Office Hours */}
              <div>
                <h3 className="font-serif text-xl text-[#0f172a]">
                  Office Hours
                </h3>
                <div className="mt-4 space-y-2">
                  {hours.map((item) => (
                    <div
                      key={item.day}
                      className="flex justify-between border-b border-gray-50 py-2"
                    >
                      <span className="text-sm font-medium text-[#0f172a]">
                        {item.day}
                      </span>
                      <span className="text-sm text-[#64748b]">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      <section className="bg-[#faf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-[#0f172a] md:text-4xl">
              Insurance &amp; Financing
            </h2>
            <p className="mt-4 text-lg text-[#64748b]">
              We believe cost should never stand in the way of quality dental
              care. We accept a range of insurance plans and offer flexible
              financing to fit your budget.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {insuranceOptions.map((option) => (
              <div
                key={option}
                className="flex items-center justify-center rounded-2xl bg-white p-6 text-center shadow-sm"
              >
                <span className="font-medium text-[#0f172a]">{option}</span>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-xl text-center text-sm text-[#64748b]">
            Not sure if your insurance is accepted? Call us at{" "}
            <a
              href="tel:8187813411"
              className="font-medium text-[#0891b2] hover:text-[#0e7490]"
            >
              (818) 781-3411
            </a>{" "}
            and our team will be happy to verify your coverage.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0c1425] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#94a3b8]">
            New patients are always welcome. Give us a call or send a message to
            schedule your first visit at Sherman Oaks Dental.
          </p>
          <div className="mt-8">
            <a
              href="tel:8187813411"
              className="inline-flex items-center rounded-full bg-[#0891b2] px-8 py-3.5 font-medium text-white transition hover:bg-[#0e7490]"
            >
              Call (818) 781-3411
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
