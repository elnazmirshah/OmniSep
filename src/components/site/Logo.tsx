import logo from "@/assets/omnisep-logo.svg.asset.json";

/** Official OmniSEP wordmark. The supplied asset is white, so it is used on navy surfaces. */
export function Logo({ className = "h-[18px]" }: { className?: string }) {
  return <img src={logo.url} alt="OmniSEP" className={`w-auto ${className}`} />;
}
