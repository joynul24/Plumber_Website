import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import bathroom from "@/assets/project-bathroom.jpg";
import kitchen from "@/assets/project-kitchen.jpg";
import sewer from "@/assets/project-sewer.jpg";
import faucet from "@/assets/service-faucet.jpg";
import plumbing from "@/assets/service-plumbing.jpg";
import drain from "@/assets/service-drain.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Fixnow Plumbing" },
      {
        name: "description",
        content:
          "Browse our recent plumbing projects: bathroom installations, kitchen modeling, sewer cleaning and more.",
      },
      { property: "og:title", content: "Gallery — Fixnow Plumbing" },
      { property: "og:description", content: "See our recent plumbing work." },
    ],
  }),
  component: GalleryPage,
});

const tabs = [
  "All",
  "Bathroom Installation",
  "Kitchen Modeling",
  "Leakeges of pipe",
  "Plumbing",
  "Sewer Cleaning",
];
const images = [bathroom, plumbing, sewer, kitchen, drain, faucet, kitchen, plumbing, sewer];

function GalleryPage() {
  const [tab, setTab] = useState("All");
  return (
    <>
      <PageHero title="Gallery" current="Gallery Classic" />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 mb-10 text-sm">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`transition-colors ${tab === t ? "text-brand-red border-b-2 border-brand-red pb-1" : "text-muted-foreground hover:text-foreground"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {images.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-md group">
                <img
                  src={img}
                  alt="Gallery item"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
