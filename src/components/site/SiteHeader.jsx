import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  LuSearch as Search,
  LuMenu as Menu,
  LuX as X,
  LuDroplet as Droplet,
  LuPhone as Phone,
  LuMapPin as MapPin,
} from "react-icons/lu";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    navigate(`/services?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <header
        className={
          scrolled
            ? "fixed inset-x-0 top-0 z-40 bg-navy-dark shadow-lg transition-all"
            : "absolute inset-x-0 top-0 z-40 transition-all"
        }
      >
        {/* Top bar - hidden on scroll */}
        <div
          className={`hidden md:block border-b border-white/10 overflow-hidden transition-all duration-300 ${
            scrolled ? "max-h-0 opacity-0" : "max-h-20 opacity-100"
          }`}
        >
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
        <div className={scrolled ? "px-4 md:px-6" : "mx-auto max-w-7xl px-4 md:px-6 pt-3 md:pt-4"}>
          <div className={`flex items-stretch overflow-hidden ${scrolled ? "" : "rounded-md"}`}>
            <Link to="/" className="flex items-center gap-2 bg-navy-dark px-6 py-4 text-white">
              <Droplet className="h-6 w-6 fill-brand-blue text-brand-blue" />
              <span className="text-xl font-bold tracking-tight">Fixnow</span>
            </Link>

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
                <button
                  aria-label="Search"
                  onClick={() => setSearchOpen(true)}
                  className="text-white/90 hover:text-brand-red"
                >
                  <Search className="h-4 w-4" />
                </button>
              </nav>

              <button
                className="lg:hidden text-white p-2"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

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
              <button
                onClick={() => {
                  setOpen(false);
                  setSearchOpen(true);
                }}
                className="flex items-center gap-2 text-sm text-white/90"
              >
                <Search className="h-4 w-4" /> Search
              </button>
              <div className="border-t border-white/10 pt-3 text-xs text-white/70 flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" /> 1800.879.5247
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-dark/90 backdrop-blur flex items-start justify-center pt-32 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={submitSearch}
            className="w-full max-w-2xl"
          >
            <div className="flex items-center gap-3 border-b-2 border-white/40 pb-3">
              <Search className="h-6 w-6 text-white/70" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to search…"
                className="flex-1 bg-transparent text-white text-xl md:text-2xl placeholder:text-white/40 outline-none"
              />

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-white/70 hover:text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <p className="mt-4 text-sm text-white/60">Press Enter to search</p>
          </form>
        </div>
      )}
    </>
  );
}
