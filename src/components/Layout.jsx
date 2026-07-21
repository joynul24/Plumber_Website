import { Outlet } from "react-router-dom";

import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BookAppointmentBadge } from "@/components/site/BookAppointmentBadge";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <BookAppointmentBadge />
    </div>
  );
}
