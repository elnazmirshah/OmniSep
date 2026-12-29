/**
 * Annotated view of the kind of panel an engineer works in: process inputs on
 * one side, design criteria on the other, with the link between them called
 * out. Field names only, no calculated or fabricated values.
 */
export function InputCriteriaPanel({
  className = "",
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const shell = onDark
    ? "border-navy-line bg-navy-foreground/[0.03]"
    : "border-border bg-background";
  const head = onDark ? "border-navy-line bg-navy-foreground/[0.04]" : "border-border bg-surface";
  const label = onDark ? "text-navy-muted" : "text-muted-foreground";
  const value = onDark ? "text-navy-foreground" : "text-foreground";
  const line = onDark ? "bg-navy-line" : "bg-border";

  const inputs = ["Gas flow rate", "Liquid flow rate", "Operating pressure", "Operating temperature", "Densities and viscosities"];
  const criteria = ["Residence time", "Droplet separation basis", "Level settings", "Length to diameter limits", "Design margin"];

  return (
    <figure className={`overflow-hidden rounded-lg border ${shell} ${className}`}>
      <figcaption className={`flex items-center justify-between border-b px-5 py-3 ${head}`}>
        <span className={`label-mono ${label}`}>Design inputs and criteria</span>
        <span className="font-mono text-[11px] text-accent">Set by the engineer</span>
      </figcaption>
      <div className={`grid gap-px ${onDark ? "bg-navy-line" : "bg-border"} sm:grid-cols-2`}>
        {[
          { title: "Process data", items: inputs, note: "Entered from the case you are working to." },
          { title: "Design criteria", items: criteria, note: "Adjustable, and always visible with the result." },
        ].map((col) => (
          <div key={col.title} className={onDark ? "bg-navy p-5 lg:p-6" : "bg-background p-5 lg:p-6"}>
            <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.items.map((i) => (
                <li key={i} className="flex items-baseline gap-3">
                  <span className={`text-[13px] ${value}`}>{i}</span>
                  <span className={`h-px flex-1 ${line}`} />
                  <span className={`font-mono text-[12px] ${label}`}>input</span>
                </li>
              ))}
            </ul>
            <p className={`mt-5 text-[12px] leading-relaxed ${label}`}>{col.note}</p>
          </div>
        ))}
      </div>
      <div className={`flex items-center gap-3 border-t px-5 py-4 ${onDark ? "border-navy-line" : "border-border"}`}>
        <span className="font-mono text-[11px] tracking-[0.14em] text-accent">RESULT</span>
        <span className={`h-px flex-1 ${line}`} />
        <span className={`font-mono text-[11px] ${label}`}>
          Sized geometry traceable to the values above
        </span>
      </div>
    </figure>
  );
}
