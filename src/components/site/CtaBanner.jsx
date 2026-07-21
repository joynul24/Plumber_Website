import plumber from "@/assets/plumber-cta.png";
import { Link } from "@tanstack/react-router";

export function CtaBanner() {
  return (
    <section className="bg-cta-gradient relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 items-end">
        <div className="hidden md:block">
          <img
            src={plumber}
            alt="Plumber"
            loading="lazy"
            className="h-64 md:h-80 object-contain object-bottom"
          />
        </div>
        <div className="text-white py-10 md:py-14 md:pl-6">
          <p className="text-sm text-white/80 mb-2 flex items-center gap-3">
            We have 25 years experience in plumbing
            <span className="h-px w-10 bg-white/60" />
          </p>
          <h3 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Have you any plumbing problem ?
          </h3>
          <p className="mt-4 text-white/90 text-lg">
            Call us : <span className="font-bold">1800 456 7890</span>
            <span className="mx-3 text-white/60">OR</span>
            <Link to="/contact" className="underline underline-offset-4 hover:text-white">
              contact us
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
