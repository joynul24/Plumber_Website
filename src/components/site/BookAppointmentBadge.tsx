import { Link } from "@tanstack/react-router";

export function BookAppointmentBadge() {
  return (
    <Link
      to="/contact"
      className="fixed right-0 top-1/2 z-50 -translate-y-1/2 hidden md:block"
      aria-label="Book Appointment"
    >
      <div className="bg-brand-red hover:bg-brand-red-dark text-white text-xs font-semibold tracking-wider px-2 py-6 rounded-l-md shadow-lg [writing-mode:vertical-rl] rotate-180">
        Book Appointment
      </div>
    </Link>
  );
}
