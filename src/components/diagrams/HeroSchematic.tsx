import heroSchematic from "@/assets/header2.jpeg";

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
