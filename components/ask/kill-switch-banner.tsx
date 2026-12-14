import { Callout } from "@/components/layout/callout";

export function KillSwitchBanner() {
  return (
    <Callout
      variant="warning"
      className="mx-2 !mt-2 !mb-0 shrink-0 !py-3.5 md:mx-3"
    >
      <p className="text-sm">Ask is temporarily disabled. Check back soon.</p>
    </Callout>
  );
}
