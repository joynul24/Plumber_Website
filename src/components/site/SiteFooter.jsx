import { Link } from "react-router-dom";
import {
  FaFacebook as Facebook,
  FaTwitter as Twitter,
  FaLinkedin as Linkedin,
} from "react-icons/fa";
import {
  LuMapPin as MapPin,
  LuMail as Mail,
  LuDroplet as Droplet,
  LuPhone as Phone,
} from "react-icons/lu";

export function SiteFooter() {
  return (
    <footer className="bg-navy-dark text-white/80 mt-0">
      {/* Contact strip */}
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 grid gap-4 md:grid-cols-3">
        {[
          { icon: MapPin, title: "54B, Tailstoi Town 5238 MT,", sub: "La city, IA 522364" },
          { icon: Mail, title: "Email us :", sub: "mail@example.com" },
          { icon: MapPin, title: "24 / 7 Emergency Call", sub: "+1800 456 7890" },
        ].map((c, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-md border border-dashed border-white/20 px-5 py-4"
          >
            <c.icon className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
            <div className="text-sm">
              <div className="text-white/90">{c.title}</div>
              <div className="text-white/60">{c.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 pb-12 grid gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 text-white">
            <Droplet className="h-6 w-6 fill-brand-blue text-brand-blue" />
            <span className="text-xl font-bold">Fixnow</span>
          </Link>
          <p className="mt-4 text-sm text-white/60 leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a
            piece of classical Latin literature making.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {[Facebook, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="h-8 w-8 rounded-full border border-white/25 grid place-items-center hover:bg-brand-red hover:border-brand-red transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/about", l: "About Us" },
              { to: "/contact", l: "Contact Us" },
              { to: "/services", l: "Faq" },
              { to: "/about", l: "Our Team" },
              { to: "/", l: "Testimonial" },
            ].map((x) => (
              <li key={x.l}>
                <Link to={x.to} className="hover:text-brand-red">
                  {x.l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {[
              "Commercial Plumbing",
              "Plumbing Services",
              "Faucet & Leak Repairs",
              "Drain Cleaning & Repairs",
              "Commercial Plumbing",
            ].map((s, i) => (
              <li key={i}>
                <Link to="/services" className="hover:text-brand-red">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-brand-blue mt-0.5" /> 54B, Tailstoi Town 5238 MT, La
              city, IA 522364
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-blue" /> mail@example.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand-blue" /> +1800 456 7890
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© Copyright Fixnow 2026. All rights reserved.</p>
          <p>Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}
