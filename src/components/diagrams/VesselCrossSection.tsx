import lv from "@/assets/LV (2).jpeg";
import ll from "@/assets/LL (2).jpeg";
import llv from "@/assets/LLV (2).jpeg";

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
  uniform = false,
}: {
  variant: Variant;
  className?: string;
  onDark?: boolean;
  uniform?: boolean;
}) {
  const diagram = diagrams[variant];
  if (uniform) {
    return (
      <div className={`flex aspect-[2/1] w-full items-center justify-center p-2 ${className ?? ""}`}>
        <img src={diagram.src} alt={diagram.alt} className="block h-full w-full object-contain" />
      </div>
    );
  }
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
