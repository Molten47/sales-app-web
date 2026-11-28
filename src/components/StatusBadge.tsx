import type { Order } from "@/lib/types";

const styles: Record<Order["status"], string> = {
  pending:
    "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  paid: "bg-brand-soft text-brand",
  dispatched:
    "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
  delivered:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  cancelled: "bg-line text-muted",
};

export function StatusBadge({ status }: { status: Order["status"] }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${styles[status] ?? styles.pending}`}
    >
      {status}
    </span>
  );
}