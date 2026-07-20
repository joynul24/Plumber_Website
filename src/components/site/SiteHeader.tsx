import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Menu, X, Droplet, Phone, MapPin } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      {/* Top bar */}
      <div className="hidden md:block border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-xs text-white/80">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            <span>Po Box 1677, Bellevue, Nebraska 68005</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Booking on Call:</span>
            <span className="font-bold text-white">1800.879.5247</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto max-w-7xl px-4 md:px-6 pt-3 md:pt-4">
        <div className="flex items-stretch rounded-md overflow-hidden">
          {/* Logo block */}
          <Link to="/" className="flex items-center gap-2 bg-navy-dark px-6 py-4 text-white">
            <Droplet className="h-6 w-6 fill-brand-blue text-brand-blue" />
            <span className="text-xl font-bold tracking-tight">Fixnow</span>
          </Link>

          {/* Nav */}
          <div className="flex-1 bg-navy-dark/95 backdrop-blur px-4 md:px-8 flex items-center justify-end gap-6">
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
              {nav.map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={
                      active
                        ? "text-brand-red"
                        : "text-white/90 hover:text-brand-red transition-colors"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
              <span className="h-5 w-px bg-white/25" />
              <button aria-label="Search" className="text-white/90 hover:text-brand-red">
                <Search className="h-4 w-4" />
              </button>
            </nav>

            {/* Mobile toggle */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden mt-2 rounded-md bg-navy-dark/95 text-white p-4 space-y-3">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`block text-sm ${pathname === item.to ? "text-brand-red" : "text-white/90"}`}
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-3 text-xs text-white/70 flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" /> 1800.879.5247
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
