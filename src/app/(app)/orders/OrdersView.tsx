"use client";

import Link from "next/link";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";
import { OrderCard } from "@/components/OrderCard";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { OrderPage } from "@/lib/types";

export default function OrdersPage() {
  const { session } = useAuth();
  const isStaff = session?.role === "staff";

  const orders = useInfiniteQuery({
    queryKey: ["orders", session?.userId],
    queryFn: ({ pageParam }) =>
      api<OrderPage>(
        `/api/v1/orders?limit=20${pageParam ? `&cursor=${encodeURIComponent(pageParam)}` : ""}`,
      ),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.next_cursor,
    enabled: !!session,
  });

  const items = orders.data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-primary text-2xl font-semibold text-ink">
            {isStaff ? "All orders" : "My orders"}
          </h1>
          <p className="text-sm text-muted">Newest first</p>
        </div>
        <Link
          href="/orders/new"
          className="hidden items-center gap-2 rounded-lg bg-brand px-4 py-2.5 font-medium text-on-brand hover:opacity-90 md:inline-flex"
        >
          <Plus className="size-5" />
          New order
        </Link>
      </div>

      {orders.isPending && (
        <div className="flex flex-col gap-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-line" />
          ))}
        </div>
      )}

      {orders.error && (
        <div
          role="alert"
          className="rounded-xl border border-line bg-surface p-4"
        >
          <p className="text-red-600 dark:text-red-400">
            {orders.error.message}
          </p>
          <button
            type="button"
            onClick={() => orders.refetch()}
            className="mt-3 rounded-lg border border-line px-4 py-2 text-ink hover:bg-brand-soft"
          >
            Try again
          </button>
        </div>
      )}

      {orders.isSuccess && items.length === 0 && (
        <div className="rounded-xl border border-dashed border-line p-8 text-center">
          <p className="text-ink">No orders yet.</p>
          <Link href="/orders/new" className="mt-1 inline-block text-brand hover:underline">
            Place the first one
          </Link>
        </div>
      )}

      {items.map((o) => (
        <OrderCard key={o.id} order={o} />
      ))}

      {orders.hasNextPage && (
        <button
          type="button"
          onClick={() => orders.fetchNextPage()}
          disabled={orders.isFetchingNextPage}
          className="flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-ink hover:bg-brand-soft disabled:opacity-50"
        >
          {orders.isFetchingNextPage && (
            <Loader2 className="size-5 animate-spin" />
          )}
          {orders.isFetchingNextPage ? "Loading…" : "Load more"}
        </button>
      )}
    </div>
  );
}