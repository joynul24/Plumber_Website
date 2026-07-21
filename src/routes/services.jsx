import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import faucet from "@/assets/service-faucet.jpg";
import plumbing from "@/assets/service-plumbing.jpg";
import commercial from "@/assets/service-commercial.jpg";
import drain from "@/assets/service-drain.jpg";
import sewer from "@/assets/project-sewer.jpg";
import kitchen from "@/assets/project-kitchen.jpg";
import bathroom from "@/assets/project-bathroom.jpg";
import experience from "@/assets/experience.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Fixnow Plumbing" },
      {
        name: "description",
        content:
          "Full range of plumbing services: faucet repairs, drain cleaning, commercial plumbing, heating & cooling, gas line and more.",
      },
      { property: "og:title", content: "Services — Fixnow Plumbing" },
      {
        property: "og:description",
        content: "Explore Fixnow's full range of professional plumbing services.",
      },
    ],
  }),
  component: ServicesPage,
});

const items = [
  { title: "Plumbing Services", img: plumbing },
  { title: "Faucet Repairs", img: faucet },
  { title: "Sewer Cleaning & Repairs", img: sewer },
  { title: "Drain Cleaning", img: drain },
  { title: "Heating & Cooling", img: bathroom },
  { title: "Gas Line Services", img: experience },
  { title: "Commercial Plumbing", img: commercial },
  { title: "Renovation Service", img: kitchen },
];

function ServicesPage() {
  return (
    <>
      <PageHero title="Services" current="All Services" />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
            What we offer <span className="h-0.5 w-10 bg-brand-red" />
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Bring to the table win-win survival strategies to ensure proactive domination. At the
            end of the day, going forward, a new normal that has evolved from generation X is on the
            runway heading towards
          </p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((it) => (
              <div key={it.title} className="group">
                <div className="overflow-hidden rounded-md">
                  <img
                    src={it.img}
                    alt={it.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="mt-4 font-bold text-lg group-hover:text-brand-red transition-colors">
                  {it.title}
                </h3>
                <span className="mt-2 block h-0.5 w-8 bg-brand-red" />
                <span className="mt-2 block h-px w-16 bg-border" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
