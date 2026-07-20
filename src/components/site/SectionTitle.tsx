import type { ReactNode } from "react";

export function SectionTitle({
  children,
  className = "",
  center = false,
}: {
  children: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <h2
      className={`relative inline-flex items-center gap-3 text-3xl md:text-4xl font-extrabold text-foreground ${center ? "justify-center" : ""} ${className}`}
    >
      {children}
      <span className="inline-block h-0.5 w-10 bg-brand-red" aria-hidden />
    </h2>
  );
}
