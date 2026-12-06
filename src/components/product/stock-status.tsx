import type { StockState } from "@/lib/catalog";

const dot: Record<StockState, string> = {
  "in-stock": "bg-success",
  "low-stock": "bg-sale",
  "sold-out": "bg-subtle",
};

/** Small coloured dot + message. The text always carries the meaning on its own. */
export function StockStatus({ state, children }: { state: StockState; children: React.ReactNode }) {
  return (
    <p className="caption flex items-center gap-2 text-ink">
      <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${dot[state]}`} />
      {children}
    </p>
  );
}
