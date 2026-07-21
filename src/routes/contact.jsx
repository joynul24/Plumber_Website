import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import cta from "@/assets/plumber-cta.png";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Fixnow Plumbing" },
      {
        name: "description",
        content:
          "Get in touch with Fixnow for plumbing quotes, service booking and 24/7 emergency calls.",
      },
      { property: "og:title", content: "Contact Us — Fixnow Plumbing" },
      {
        property: "og:description",
        content: "Reach the Fixnow team for quotes, bookings and emergency plumbing.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" current="Contact Us" />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold">Get In Touch</h2>
          <p className="mt-3 text-sm text-muted-foreground max-w-2xl">
            Organically grow the holistic world view of disruptive innovation via workplace
            diversity and empowerment.
          </p>
          <div className="mt-10 grid md:grid-cols-3 gap-6 text-center">
            {[
              {
                icon: MapPin,
                title: "Location",
                a: "54B, Tailstoi Town 5238 MT,",
                b: "La city, IA 522364",
              },
              { icon: Phone, title: "Phone & Fax", a: "1800 456 7890", b: "123 456 7890" },
              {
                icon: Mail,
                title: "Email Address",
                a: "contact@example.com",
                b: "mail@example.com",
              },
            ].map((c) => (
              <div key={c.title} className="p-6">
                <c.icon className="h-8 w-8 text-brand-blue mx-auto" />
                <h3 className="mt-3 font-bold text-lg">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.a}</p>
                <p className="text-sm text-muted-foreground">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-10 items-center">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder="First name"
                className="w-full border bg-white rounded-sm px-4 py-3 text-sm outline-none focus:border-brand-red"
              />
              <input
                placeholder="Last name"
                className="w-full border bg-white rounded-sm px-4 py-3 text-sm outline-none focus:border-brand-red"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder="Email"
                type="email"
                className="w-full border bg-white rounded-sm px-4 py-3 text-sm outline-none focus:border-brand-red"
              />
              <input
                placeholder="Phone number"
                className="w-full border bg-white rounded-sm px-4 py-3 text-sm outline-none focus:border-brand-red"
              />
            </div>
            <input
              placeholder="Subject"
              className="w-full border bg-white rounded-sm px-4 py-3 text-sm outline-none focus:border-brand-red"
            />
            <textarea
              placeholder="Message"
              rows={5}
              className="w-full border bg-white rounded-sm px-4 py-3 text-sm outline-none focus:border-brand-red"
            />
            <button
              type="submit"
              className="inline-flex rounded-sm bg-brand-red hover:bg-brand-red-dark text-white px-6 py-3 text-sm font-semibold"
            >
              Submit now
            </button>
          </form>
          <div className="flex justify-center">
            <img src={cta} alt="Plumber" loading="lazy" className="max-h-[500px] object-contain" />
          </div>
        </div>
      </section>

      <section className="h-[400px] w-full">
        <iframe
          title="Location map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=144.75,-37.95,145.15,-37.75&layer=mapnik"
          className="w-full h-full border-0"
          loading="lazy"
        />
      </section>
    </>
  );
}
