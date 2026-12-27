import { Flame } from 'lucide-react';

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e05a2b] rounded-md"
      aria-label="FRYDRO Restaurant Home"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#d94f23] text-[#fbf8f3] shadow-sm transition-transform duration-200 group-hover:scale-105">
        <Flame className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#fbf8f3]">
          FRYDRO
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#cfc0aa]">
            Bhimavaram
          </span>
        )}
      </span>
    </a>
  );
}
