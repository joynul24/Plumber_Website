import { createFileRoute } from "@tanstack/react-router";
import { Target, Users, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBanner } from "@/components/site/CtaBanner";
import plumbing from "@/assets/service-plumbing.jpg";
import faucet from "@/assets/service-faucet.jpg";
import drain from "@/assets/service-drain.jpg";
import experience from "@/assets/experience.jpg";
import cta from "@/assets/plumber-cta.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Fixnow Plumbing" },
      {
        name: "description",
        content:
          "Fixnow is a certified plumbing company with 25+ years of experience and a dedicated team of expert plumbers.",
      },
      { property: "og:title", content: "About Us — Fixnow Plumbing" },
      {
        property: "og:description",
        content: "Learn about Fixnow's mission, values and expert plumbing team.",
      },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Michale Joe", role: "Senior Plumber", img: cta },
  { name: "Robert Smith", role: "Junior Plumber", img: plumbing },
  { name: "Michale John", role: "Senior Plumber", img: faucet },
  { name: "Robert Smith", role: "Junior Plumber", img: drain },
  { name: "Michale John", role: "Senior Plumber", img: cta },
];

function AboutPage() {
  return (
    <>
      <PageHero title="About Us" current="About Us" />

      {/* Certified */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
              We are Certified Plumbing Company
              <span className="h-0.5 w-10 bg-brand-red" />
            </h2>
            <p className="mt-4 italic text-muted-foreground">
              Organically grow the holistic world view of disruptive innovation via workplace
              diversity and empowerment.
            </p>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Bring to the table win-win survival strategies to ensure proactive domination. At the
              end of the day, going forward, a new normal that has evolved from generation X is on
              the runway heading towards a streamlined cloud solution.
            </p>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              User generated content in real-time will have multiple touchpoints has evolved from
              generation X is on the runway heading towards a streamlined cloud solution.
            </p>
          </div>
          <img
            src={plumbing}
            alt="Certified plumbers"
            className="rounded-md w-full"
            loading="lazy"
          />
        </div>
      </section>

      {/* Mission */}
      <section className="grid md:grid-cols-2">
        <img
          src={experience}
          alt="Mission"
          loading="lazy"
          className="w-full h-full object-cover min-h-[380px]"
        />
        <div className="bg-brand-blue text-white p-10 md:p-16">
          <h3 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
            Our Mission <span className="h-0.5 w-10 bg-white/70" />
          </h3>
          <p className="mt-4 italic text-white/90">
            Organically grow the holistic world view of disruptive innovation via workplace
            diversity and empowerment.
          </p>
          <p className="mt-4 text-sm text-white/85 leading-relaxed">
            Bring to the table win-win survival strategies to ensure proactive domination. At the
            end of the day, going forward, a new normal that has evolved from generation X is on the
            runway heading towards. A streamlined cloud solution.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { icon: Target, l: "Dedicated Team" },
              { icon: Users, l: "Best Engineers" },
              { icon: Phone, l: "24/7 Supports" },
            ].map((x) => (
              <div key={x.l} className="flex items-center gap-2 text-sm">
                <x.icon className="h-6 w-6" />
                <span className="font-semibold leading-tight">{x.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
              Our Expert Team <span className="h-0.5 w-10 bg-brand-red" />
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Going forward, a new normal that has evolved from generation X is on the runway
              heading towards. A streamlined cloud solution.
            </p>
            <a
              href="#"
              className="mt-4 inline-block text-brand-red underline underline-offset-4 text-sm"
            >
              View full team
            </a>
          </div>
          <div className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((m, i) => (
              <div key={i} className="text-center">
                <div className="overflow-hidden rounded-md">
                  <img
                    src={m.img}
                    alt={m.name}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <h4 className="mt-4 font-semibold">{m.name}</h4>
                <p className="text-sm text-brand-red italic">{m.role}</p>
                <span className="mt-1 mx-auto block h-0.5 w-8 bg-border" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
