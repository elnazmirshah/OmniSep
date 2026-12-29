import heroSchematic from "@/assets/hero-schematic.webp";

export function HeroSchematic({ className }: { className?: string }) {
  return (
    <img
      src={heroSchematic}
      alt="Schematic of a three-phase separator showing process inputs, vessel geometry and engineering outputs"
      width={2048}
      height={1322}
      className={className}
    />
  );
}
