import roadriderLogo from "@/assets/roadrider-logo.png";

interface BrandLogoProps {
  className?: string;
  height?: number;
  withTagline?: boolean;
}

export function BrandLogo({
  className = "",
  height = 42,
  withTagline = false,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={roadriderLogo}
        alt="RoadRider — Aapke Safar Ka Saarthi"
        style={{ height: `${height}px`, width: "auto" }}
        className="object-contain select-none"
        decoding="async"
      />
      {withTagline && (
        <span className="hidden sm:inline-block border-l border-white/15 pl-3 text-[11px] font-medium tracking-[0.14em] uppercase text-[#C9C2BA]">
          One Platform. Every Journey.
        </span>
      )}
    </span>
  );
}
