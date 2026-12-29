/**
 * Hero engineering schematic: process inputs feeding a three-phase separator,
 * with dimension lines and symbolic parameter labels. No calculated values shown.
 */
export function HeroSchematic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="Schematic of a three-phase separator showing process inputs, vessel geometry and engineering outputs"
      className={className}
      fill="none"
    >
      <title>Separator design schematic</title>

      <defs>
        <pattern id="hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0 H0 V32" className="stroke-navy-line" strokeWidth="0.5" opacity="0.5" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#hero-grid)" />

      {/* Input parameter column */}
      <g>
        <text x="24" y="52" className="fill-accent font-mono text-[10px] tracking-[0.16em]">
          PROCESS INPUTS
        </text>
        <line x1="24" y1="60" x2="150" y2="60" className="stroke-navy-line" strokeWidth="1" />
        {[
          "Gas flow rate",
          "Liquid flow rate",
          "Operating pressure",
          "Operating temperature",
          "Phase densities",
          "Design criteria",
        ].map((label, i) => (
          <g key={label}>
            <rect
              x="24"
              y={74 + i * 26}
              width="126"
              height="18"
              className="fill-navy-foreground/5 stroke-navy-line"
              strokeWidth="0.75"
            />
            <text x="32" y={87 + i * 26} className="fill-navy-muted font-mono text-[9px]">
              {label}
            </text>
          </g>
        ))}
      </g>

      {/* Connector into vessel */}
      <path
        d="M156 160 H196"
        className="stroke-accent"
        strokeWidth="1.25"
        strokeDasharray="4 3"
      />
      <path d="M190 156 L198 160 L190 164 Z" className="fill-accent" />

      {/* Vessel */}
      <g>
        <path
          d="M230 112 H470 A40 54 0 0 1 470 220 H230 A40 54 0 0 1 230 112 Z"
          className="stroke-navy-foreground/70"
          strokeWidth="1.75"
        />
        <path d="M230 112 A40 54 0 0 0 230 220" className="stroke-navy-line" strokeWidth="1" />
        <path d="M470 112 A40 54 0 0 1 470 220" className="stroke-navy-line" strokeWidth="1" />

        {/* Phase bands */}
        <rect x="230" y="168" width="240" height="32" className="fill-accent/20" />
        <rect x="230" y="200" width="240" height="20" className="fill-primary/25" />
        <line
          x1="196"
          y1="168"
          x2="512"
          y2="168"
          className="stroke-accent"
          strokeWidth="1.1"
        />
        <line
          x1="196"
          y1="200"
          x2="512"
          y2="200"
          className="stroke-accent/70"
          strokeWidth="1.1"
          strokeDasharray="5 3"
        />
        <text x="516" y="171" className="fill-accent font-mono text-[9px]">
          GAS / LIQUID
        </text>
        <text x="516" y="203" className="fill-navy-muted font-mono text-[9px]">
          LIQUID / LIQUID
        </text>

        {/* Internals: inlet device and mesh pad */}
        <line x1="266" y1="118" x2="266" y2="164" className="stroke-navy-muted" strokeWidth="1" />
        <line x1="256" y1="132" x2="276" y2="132" className="stroke-navy-muted" strokeWidth="1" />
        <rect
          x="392"
          y="122"
          width="56"
          height="14"
          className="stroke-navy-muted"
          strokeWidth="0.9"
          strokeDasharray="3 2"
        />
        <text x="386" y="116" className="fill-navy-muted font-mono text-[8px]">
          INTERNALS
        </text>

        {/* Weir */}
        <line x1="428" y1="168" x2="428" y2="220" className="stroke-navy-muted" strokeWidth="1.2" />
      </g>

      {/* Nozzles */}
      <line x1="196" y1="140" x2="228" y2="140" className="stroke-navy-foreground/70" strokeWidth="1.5" />
      <path d="M222 136 L230 140 L222 144 Z" className="fill-navy-foreground/70" />
      <line x1="350" y1="112" x2="350" y2="82" className="stroke-navy-foreground/70" strokeWidth="1.5" />
      <path d="M346 90 L350 82 L354 90 Z" className="fill-navy-foreground/70" />
      <line x1="300" y1="220" x2="300" y2="252" className="stroke-navy-foreground/70" strokeWidth="1.5" />
      <path d="M296 244 L300 252 L304 244 Z" className="fill-navy-foreground/70" />
      <line x1="452" y1="220" x2="452" y2="252" className="stroke-navy-foreground/70" strokeWidth="1.5" />
      <path d="M448 244 L452 252 L456 244 Z" className="fill-navy-foreground/70" />

      {/* Dimension lines */}
      <g className="stroke-navy-muted">
        <line x1="230" y1="66" x2="230" y2="106" strokeWidth="0.6" />
        <line x1="470" y1="66" x2="470" y2="106" strokeWidth="0.6" />
        <line x1="230" y1="72" x2="470" y2="72" strokeWidth="0.6" strokeDasharray="3 3" />
      </g>
      <text x="338" y="68" className="fill-navy-muted font-mono text-[9px]">
        L (T to T)
      </text>

      <g className="stroke-navy-muted">
        <line x1="536" y1="112" x2="552" y2="112" strokeWidth="0.6" />
        <line x1="536" y1="220" x2="552" y2="220" strokeWidth="0.6" />
        <line x1="544" y1="112" x2="544" y2="220" strokeWidth="0.6" strokeDasharray="3 3" />
      </g>
      <text x="552" y="169" className="fill-navy-muted font-mono text-[9px]">
        D
      </text>

      {/* Output column */}
      <path d="M300 268 H300" className="stroke-navy-line" />
      <g>
        <line x1="120" y1="300" x2="560" y2="300" className="stroke-navy-line" strokeWidth="0.75" />
        {[
          { x: 120, label: "SIZING" },
          { x: 268, label: "WEIGHT ANALYSIS" },
          { x: 452, label: "DATASHEET" },
        ].map((n) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y="288"
              width={n.label.length * 6.4 + 20}
              height="24"
              className="fill-navy stroke-accent/60"
              strokeWidth="0.9"
            />
            <text x={n.x + 10} y="304" className="fill-accent font-mono text-[9px] tracking-[0.12em]">
              {n.label}
            </text>
          </g>
        ))}
      </g>

      <text x="120" y="344" className="fill-navy-muted font-mono text-[9px] tracking-[0.14em]">
        DEFINE → DESIGN → OPTIMISE → DELIVER
      </text>
    </svg>
  );
}
