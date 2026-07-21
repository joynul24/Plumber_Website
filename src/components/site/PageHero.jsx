import { Link } from "react-router-dom";
import { LuChevronRight as ChevronRight } from "react-icons/lu";

export function PageHero({ title, current }) {
  return (
    <section className="bg-hero-gradient pt-40 pb-24 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_50%,white,transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">{title}</h1>
        <div className="mt-4 flex items-center justify-center gap-2 text-sm">
          <Link to="/" className="text-brand-red">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-brand-red" />
          <span className="text-white/80">{current}</span>
        </div>
      </div>
    </section>
  );
}
