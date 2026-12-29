import lv from "@/assets/separator-lv.webp";
import ll from "@/assets/separator-ll.webp";
import llv from "@/assets/separator-llv.webp";

type Variant = "LV" | "LL" | "LLV";

const diagrams = {
  LV: { src: lv, height: 1062, alt: "Gas/liquid separator cross-section" },
  LL: { src: ll, height: 926, alt: "Liquid/liquid separator schematic" },
  LLV: { src: llv, height: 926, alt: "Three-phase separator cross-section" },
};

export function VesselCrossSection({
  variant,
  className,
  onDark = false,
}: {
  variant: Variant;
  className?: string;
  onDark?: boolean;
}) {
  const diagram = diagrams[variant];
  return (
    <img
      src={diagram.src}
      alt={diagram.alt}
      width={2048}
      height={diagram.height}
      className={`h-auto object-contain ${onDark ? "rounded bg-white" : ""} ${className ?? ""}`}
    />
  );
}
