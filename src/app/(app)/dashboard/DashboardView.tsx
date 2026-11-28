"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function DashboardPage() {
  const router = useRouter();
  const { session } = useAuth();

  useEffect(() => {
    if (session && session.role !== "staff") router.replace("/orders");
  }, [session, router]);

  return (
    <div className="flex flex-col gap-2">
      <h1 className="font-primary text-2xl font-semibold text-ink">Dashboard</h1>
      <p className="text-muted">Charts arrive in a later step.</p>
    </div>
  );
}