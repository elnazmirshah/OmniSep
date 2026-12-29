import { createFileRoute, redirect } from "@tanstack/react-router";

// The consultancy content has been consolidated into the EPC solution.
export const Route = createFileRoute("/solutions/consultancies")({
  beforeLoad: () => {
    throw redirect({ to: "/solutions/epc-engineering", statusCode: 301 });
  },
});
