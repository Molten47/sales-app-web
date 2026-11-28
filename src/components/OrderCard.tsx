import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, formatMoney } from "@/lib/money";
import type { Order } from "@/lib/types";

export function OrderCard({ order }: { order: Order }) {
  return (
    <article className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-primary text-lg font-semibold text-ink">
            {formatMoney(order.total_minor, order.currency)}
          </p>
          <p className="mt-0.5 text-sm text-muted">
            #{order.id.slice(0, 8)} · {formatDate(order.created_at)}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>
    </article>
  );
}