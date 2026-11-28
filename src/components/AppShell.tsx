"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Package,
  PlusCircle,
  type LucideIcon,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/lib/auth";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  staffOnly?: boolean;
};

const NAV: NavItem[] = [
  { href: "/orders", label: "Orders", icon: Package },
  { href: "/orders/new", label: "New order", icon: PlusCircle },
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    staffOnly: true,
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/orders") {
    // the list and order details, but not the "new" form
    return (
      pathname === "/orders" ||
      (pathname.startsWith("/orders/") && pathname !== "/orders/new")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

const iconButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:bg-brand-soft";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { session, logout } = useAuth();
  const items = NAV.filter((i) => !i.staffOnly || session?.role === "staff");

  return (
    <div className="min-h-dvh md:flex">
      {/* Laptop: sidebar */}
      <aside className="hidden md:sticky md:top-0 md:flex md:h-dvh md:w-60 md:shrink-0 md:flex-col md:border-r md:border-line md:bg-surface md:p-4">
        <p className="px-2 font-primary text-xl font-semibold text-ink">
          Sales App
        </p>
        <nav className="mt-6 flex flex-1 flex-col gap-1">
          {items.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${
                  active
                    ? "bg-brand-soft font-medium text-brand"
                    : "text-muted hover:bg-page hover:text-ink"
                }`}
              >
                <Icon className="size-5" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
          <span className="text-sm capitalize text-muted">{session?.role}</span>
          <div className="flex gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={logout}
              aria-label="Sign out"
              className={iconButton}
            >
              <LogOut className="size-5" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Phone: top bar */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface px-4 py-2 md:hidden">
          <p className="font-primary text-lg font-semibold text-ink">
            Sales App
          </p>
          <div className="flex gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={logout}
              aria-label="Sign out"
              className={iconButton}
            >
              <LogOut className="size-5" />
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 p-4 pb-28 md:pb-8">
          {children}
        </main>
      </div>

      {/* Phone: bottom tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
        {items.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs ${
                active ? "font-medium text-brand" : "text-muted"
              }`}
            >
              <Icon className="size-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}