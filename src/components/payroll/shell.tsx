import * as React from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { usePayrollStore } from "@/lib/payroll/store";

const NAV = [
  { to: "/", label: "Dashboard" },
  { to: "/employees", label: "Employees" },
  { to: "/payroll", label: "Payroll Run" },
  { to: "/payslips", label: "Payslips & Export" },
  { to: "/settings", label: "Settings" },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const mosqueName = usePayrollStore((s) => s.mosqueName);

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-10 border-b border-border bg-bg-elevated/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-fg">
              <StarCrescentIcon className="size-5" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-base font-semibold text-fg">
                {mosqueName || "Mosque Payroll"}
              </div>
              <div className="text-xs text-fg-muted">Singapore payroll & CPF workbook</div>
            </div>
          </div>
          <nav className="-mx-1 flex flex-wrap gap-1">
            {NAV.map((item) => {
              const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    active ? "bg-primary text-primary-fg" : "text-fg-muted hover:bg-bg-subtle hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}

function StarCrescentIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.5 3.5a8 8 0 1 0 6 12.9A9.5 9.5 0 0 1 14.5 3.5Z"
        fill="currentColor"
      />
      <path
        d="m19.2 4.4.55 1.62 1.62.55-1.62.55-.55 1.62-.55-1.62-1.62-.55 1.62-.55.55-1.62Z"
        fill="currentColor"
      />
    </svg>
  );
}
