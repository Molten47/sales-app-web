"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";
import { buttonClass, errorClass, inputClass } from "@/components/AuthShell";
import { api } from "@/lib/api";
import { toMinor } from "@/lib/money";
import type { Order } from "@/lib/types";

const CURRENCIES = ["NGN", "USD", "GBP", "EUR"];

export default function NewOrderPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("NGN");
  const [localError, setLocalError] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: (body: { total_minor: number; currency: string }) =>
      api<Order>("/api/v1/orders", { method: "POST", body }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["orders"] });
      router.push("/orders");
    },
  });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-primary text-2xl font-semibold text-ink">
        New order
      </h1>

      <form
        className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-4"
        onSubmit={(e) => {
          e.preventDefault();
          const minor = toMinor(amount);
          if (minor === null) {
            setLocalError(
              "Enter an amount greater than zero, like 5000 or 5000.50.",
            );
            return;
          }
          setLocalError(null);
          create.mutate({ total_minor: minor, currency });
        }}
      >
        <label className="flex flex-col gap-1 text-sm text-muted">
          Amount
          <input
            inputMode="decimal"
            placeholder="5000.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-muted">
          Currency
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className={inputClass}
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        {(localError || create.error) && (
          <p role="alert" className={errorClass}>
            {localError ?? create.error?.message}
          </p>
        )}

        <button
          type="submit"
          disabled={create.isPending}
          className={buttonClass}
        >
          {create.isPending ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <Plus className="size-5" />
          )}
          {create.isPending ? "Placing order…" : "Place order"}
        </button>
      </form>
    </div>
  );
}