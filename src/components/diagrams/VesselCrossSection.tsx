type Variant = "LV" | "LL" | "LLV";

const titles: Record<Variant, string> = {
  LV: "Two-phase gas/liquid separator cross-section",
  LL: "Two-phase liquid/liquid separator cross-section",
  LLV: "Three-phase separator cross-section",
};

/**
 * Schematic cross-section of a horizontal separator vessel.
 * Geometry is illustrative; no calculated or fabricated values are shown.
 */
export function VesselCrossSection({
  variant,
  className,
  onDark = false,
}: {
  variant: Variant;
  className?: string;
  onDark?: boolean;
}) {
  const labelFill = onDark ? "fill-navy-muted" : "fill-muted-foreground";
  const dimStroke = onDark ? "stroke-navy-muted" : "stroke-steel";
  const dimFill = onDark ? "fill-navy-muted" : "fill-steel";
  const maskFill = onDark ? "fill-navy" : "fill-background";
  const shellStroke = onDark ? "stroke-navy-foreground/70" : "stroke-navy-line";
  const lineStroke = onDark ? "stroke-navy-line" : "stroke-border";
  const nozzleStroke = onDark ? "stroke-navy-foreground/70" : "stroke-navy-line";
  const nozzleFill = onDark ? "fill-navy-foreground/70" : "fill-navy-line";
  // Interface heights within the vessel body (y coordinates, body spans 24 → 96)
  const interfaces =
    variant === "LV"
      ? [{ y: 72, label: "Gas / liquid interface" }]
      : variant === "LL"
        ? [{ y: 60, label: "Liquid / liquid interface" }]
        : [
            { y: 54, label: "Gas / liquid interface" },
            { y: 76, label: "Liquid / liquid interface" },
          ];

  return (
    <svg
      viewBox="0 0 320 140"
      role="img"
      aria-label={titles[variant]}
      className={className}
      fill="none"
    >
      <title>{titles[variant]}</title>

      {/* Vessel shell */}
      <path
        d="M60 24 H260 A34 36 0 0 1 260 96 H60 A34 36 0 0 1 60 24 Z"
        className={shellStroke}
        strokeWidth="1.5"
      />
      {/* Head seams */}
      <path d="M60 24 A34 36 0 0 0 60 96" className={lineStroke} strokeWidth="1" />
      <path d="M260 24 A34 36 0 0 1 260 96" className={lineStroke} strokeWidth="1" />

      {/* Phase fills */}
      {interfaces.map((i, idx) => (
        <rect
          key={i.label}
          x="60"
          y={i.y}
          width="200"
          height={96 - i.y}
          className={idx === 0 ? "fill-primary/8" : "fill-accent/15"}
        />
      ))}

      {/* Interface lines */}
      {interfaces.map((i, idx) => (
        <g key={`line-${i.label}`}>
          <line
            x1="30"
            y1={i.y}
            x2="290"
            y2={i.y}
            className={idx === 0 ? "stroke-primary" : "stroke-accent"}
            strokeWidth="1.25"
            strokeDasharray={idx === 0 ? "0" : "5 3"}
          />
          <circle cx="290" cy={i.y} r="2" className={idx === 0 ? "fill-primary" : "fill-accent"} />
        </g>
      ))}

      {/* Inlet nozzle */}
      <line x1="26" y1="40" x2="52" y2="40" className={nozzleStroke} strokeWidth="1.5" />
      <path d="M46 36 L52 40 L46 44 Z" className={nozzleFill} />
      <text x="26" y="32" className={`${labelFill} font-mono text-[8px]`}>
        INLET
      </text>

      {/* Gas outlet (top), present for LV and LLV */}
      {variant !== "LL" && (
        <>
          <line x1="200" y1="24" x2="200" y2="8" className={nozzleStroke} strokeWidth="1.5" />
          <path d="M196 14 L200 8 L204 14 Z" className={nozzleFill} />
          <text x="208" y="13" className={`${labelFill} font-mono text-[8px]`}>
            GAS
          </text>
        </>
      )}

      {/* Liquid outlets (bottom) */}
      <line x1="120" y1="96" x2="120" y2="118" className={nozzleStroke} strokeWidth="1.5" />
      <path d="M116 112 L120 118 L124 112 Z" className={nozzleFill} />
      <text x="98" y="130" className={`${labelFill} font-mono text-[8px]`}>
        {variant === "LV" ? "LIQUID" : "LIGHT LIQ."}
      </text>

      {variant !== "LV" && (
        <>
          <line x1="228" y1="96" x2="228" y2="118" className={nozzleStroke} strokeWidth="1.5" />
          <path d="M224 112 L228 118 L232 112 Z" className={nozzleFill} />
          <text x="206" y="130" className={`${labelFill} font-mono text-[8px]`}>
            HEAVY LIQ.
          </text>
        </>
      )}

      {/* Length dimension line */}
      <g className={dimStroke}>
        <line x1="60" y1="14" x2="60" y2="20" strokeWidth="0.75" />
        <line x1="260" y1="14" x2="260" y2="20" strokeWidth="0.75" />
        <line x1="60" y1="17" x2="260" y2="17" strokeWidth="0.75" strokeDasharray="2 2" />
      </g>
      <rect x="148" y="10" width="24" height="13" className={maskFill} />
      <text x="152" y="20" className={`${dimFill} font-mono text-[9px]`}>
        L
      </text>

      {/* Diameter dimension line */}
      <g className={dimStroke}>
        <line x1="300" y1="24" x2="308" y2="24" strokeWidth="0.75" />
        <line x1="300" y1="96" x2="308" y2="96" strokeWidth="0.75" />
        <line x1="304" y1="24" x2="304" y2="96" strokeWidth="0.75" strokeDasharray="2 2" />
      </g>
      <rect x="298" y="52" width="14" height="14" className={maskFill} />
      <text x="301" y="63" className={`${dimFill} font-mono text-[9px]`}>
        D
      </text>
    </svg>
  );
}
