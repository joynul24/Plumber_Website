import { Link } from "react-router-dom";
import {
  LuUserCheck as UserCheck,
  LuHeartHandshake as HeartHandshake,
  LuWrench as Wrench,
  LuCheck as Check,
  LuPlay as Play,
  LuChevronLeft as ChevronLeft,
  LuChevronRight as ChevronRight,
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import { useEffect, useState } from "react";

import hero from "@/assets/plumber-hero.png";
import faucet from "@/assets/service-faucet.jpg";
import plumbing from "@/assets/service-plumbing.jpg";
import commercial from "@/assets/service-commercial.jpg";
import drain from "@/assets/service-drain.jpg";
import experience from "@/assets/experience.jpg";
import bathroom from "@/assets/project-bathroom.jpg";
import kitchen from "@/assets/project-kitchen.jpg";
import sewer from "@/assets/project-sewer.jpg";
import { SectionTitle } from "@/components/site/SectionTitle";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBanner } from "@/components/site/CtaBanner";

const services = [
  { title: "Faucet & Leak Repairs", img: faucet },
  { title: "Plumbing Services", img: plumbing },
  { title: "Commercial Plumbing", img: commercial },
  { title: "Drain Cleaning & Repairs", img: drain },
];

const projectTabs = [
  "All",
  "Bathroom Installation",
  "Kitchen Modeling",
  "Leakages of pipe",
  "Plumbing",
  "Sewer Cleaning",
];
const projects = [bathroom, plumbing, sewer, kitchen, drain, faucet];

const news = [
  {
    date: "May 16, 2018",
    title: "Podcasting operational change management inside.",
    text: "Podcasting operational change management inside of workflows to establish a framework.",
  },
  {
    date: "May 16, 2018",
    title: "Override the digital additional clickthroughs from DevOps.",
    text: "Nanotechnology immersion along the information highway will close the loop.",
  },
  {
    date: "May 16, 2018",
    title: "Immersion along the information highway will close the loop.",
    text: "User generated content in real-time will have multiple touchpoints for offshoring.",
  },
];

const heroSlides = [
  {
    title: "Provide Quality\nPlumbing Services",
    text: "We are a company providing a wide range of maintenance and many other services needed to make your life comfortable and happy. Our high-class experts for any malfunction.",
    img: hero,
  },
  {
    title: "24/7 Emergency\nRepairs Available",
    text: "Burst pipe? Blocked drain? Our licensed plumbers arrive fast, work clean, and get your home back to normal — any hour, any day.",
    img: experience,
  },
  {
    title: "Trusted by\nHomes & Businesses",
    text: "From leaky faucets to commercial installations, our uniformed team delivers dependable workmanship with upfront, honest pricing.",
    img: hero,
  },
];

export default function Home() {
  const [tab, setTab] = useState("All");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(id);
  }, []);

  const prevSlide = () => setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setSlide((s) => (s + 1) % heroSlides.length);
  const current = heroSlides[slide];

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient relative overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_80%_20%,white,transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-24 md:pb-32 grid md:grid-cols-2 gap-10 items-center">
          <div key={`t-${slide}`} className="animate-in fade-in slide-in-from-left-4 duration-700">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] whitespace-pre-line">
              {current.title}
            </h1>
            <p className="mt-6 max-w-md text-white/80 leading-relaxed">{current.text}</p>
            <div className="mt-8 flex items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 py-3 font-semibold text-sm shadow-lg shadow-brand-red/30 transition"
              >
                Our Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 flex gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === slide ? "w-8 bg-brand-red" : "w-2 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              key={`i-${slide}`}
              src={current.img}
              alt="Plumber"
              className="w-full max-w-md mx-auto drop-shadow-2xl animate-in fade-in zoom-in-95 duration-700 object-cover"
              style={{
                borderRadius: "80px 12px 80px 12px",
              }}
            />
            <div className="absolute -bottom-2 right-0 flex gap-1">
              <button
                onClick={prevSlide}
                className="h-9 w-9 grid place-items-center rounded bg-white/10 hover:bg-white/20 border border-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={nextSlide}
                className="h-9 w-9 grid place-items-center rounded bg-white/10 hover:bg-white/20 border border-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="relative -mt-2">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2">
          <div className="bg-white p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
              Welcome to plumbing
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
              A streamlined cloud solution. User generated content in real-time will have multiple
              touchpoints for offshoring.
            </p>
            <div className="mt-6">
              <p className="text-sm font-semibold">Any Plumbing Emergency … Call Us on</p>
              <p className="text-2xl font-bold text-brand-red">1800-456-7890</p>
            </div>
          </div>
          <div className="bg-navy-deep text-white p-8 md:p-12 space-y-8">
            {[
              { icon: UserCheck, title: "Experience Staff" },
              { icon: HeartHandshake, title: "Based on true care & passion" },
              { icon: Wrench, title: "Best hightest equipments" },
            ].map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="shrink-0 h-12 w-12 grid place-items-center rounded-full border border-white/20">
                  <f.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">{f.title}</h4>
                  <p className="mt-1 text-sm text-white/70 leading-relaxed">
                    Bring to the table win-win survival strategies to ensure proactive domination.
                    At the end of the day, going forward.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="bg-secondary/40 py-20 relative">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <SectionTitle>Our Services</SectionTitle>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Podcasting operational change management inside of workflows to establish a
                framework. Bring to the table win-win survival strategies to ensure proactive.
              </p>
            </div>
            <div className="flex gap-1">
              <button className="h-9 w-9 grid place-items-center rounded bg-white shadow-sm border">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button className="h-9 w-9 grid place-items-center rounded bg-brand-red text-white">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link key={s.title} to="/services" className="group block">
                <div className="overflow-hidden rounded-md">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-brand-red transition-colors">
                  {s.title}
                </h3>
                <span className="mt-1 block h-0.5 w-8 bg-brand-red" />
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md bg-brand-blue hover:bg-brand-blue/90 text-white px-6 py-3 text-sm font-semibold"
            >
              View all services
            </Link>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src={experience} alt="Experience" loading="lazy" className="rounded-md w-full" />
            <button className="absolute left-6 -bottom-8 md:left-10 md:-bottom-10 bg-brand-red hover:bg-brand-red-dark text-white rounded-md w-40 h-28 grid place-items-center shadow-2xl">
              <Play className="h-8 w-8 fill-white" />
            </button>
          </div>
          <div>
            <SectionTitle>Experienced Plumbers Offering</SectionTitle>
            <h3 className="mt-2 text-2xl md:text-3xl font-extrabold">Quality Plumbing Services</h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Bring to the table win-win survival strategies to ensure proactive domination. At the
              end of the day, going forward, a new normal that has evolved from generation X.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {[
                "24 Hours Emergency Services",
                "Uniformed, Licensed Plumbers",
                "No Travel Charges",
                "Licensed and Insured",
                "Free Estimates",
              ].map((x) => (
                <li key={x} className="flex items-center gap-2 text-sm">
                  <span className="h-5 w-5 grid place-items-center rounded-full bg-brand-red text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-navy-dark text-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold flex items-center gap-3">
            Featured Projects <span className="h-0.5 w-10 bg-brand-red" />
          </h2>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            {projectTabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`transition-colors ${tab === t ? "text-brand-red" : "text-white/70 hover:text-white"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <div key={i} className="group relative overflow-hidden rounded-md">
                <img
                  src={p}
                  alt={`Project ${i + 1}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Latest News */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold flex items-center gap-3 mb-10">
            Latest News <span className="h-0.5 w-10 bg-brand-red" />
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {news.map((n, i) => (
              <article
                key={i}
                className="rounded-md overflow-hidden border border-border/60 bg-white"
              >
                <div className="relative">
                  <img
                    src={[plumbing, drain, faucet][i]}
                    alt=""
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover"
                  />
                  <span className="absolute left-4 bottom-0 translate-y-1/2 bg-brand-blue text-white text-xs font-semibold px-3 py-1.5 rounded-sm">
                    {n.date}
                  </span>
                </div>
                <div className="p-6 pt-8">
                  <h3 className="font-bold text-foreground hover:text-brand-red transition-colors cursor-pointer">
                    {n.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{n.text}</p>
                  <a href="#" className="mt-4 inline-block text-sm font-semibold text-brand-red">
                    Read More
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />

      {/* Map */}
      <section className="h-[380px] w-full bg-secondary">
        <iframe
          title="Location map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-96.42,41.10,-95.82,41.40&layer=mapnik"
          className="w-full h-full border-0"
          loading="lazy"
        />
      </section>
    </>
  );
}
