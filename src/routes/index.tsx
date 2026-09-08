import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/payroll/shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePayrollStore } from "@/lib/payroll/store";
import { netPay, employerCost } from "@/lib/payroll/calc";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function fmt(n: number): string {
  return n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function Dashboard() {
  const employees = usePayrollStore((s) => s.employees);
  const runs = usePayrollStore((s) => s.runs);
  const settings = usePayrollStore((s) => s.settings);

  const active = employees.filter((e) => e.active);
  const fullTime = active.filter((e) => e.employmentType === "full-time");
  const partTime = active.filter((e) => e.employmentType === "part-time");

  const month = currentMonth();
  const run = runs[month];
  const lines = run?.lines ?? [];
  const monthNet = lines.reduce((sum, l) => sum + netPay(l), 0);
  const monthCost = lines.reduce((sum, l) => sum + employerCost(l), 0);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold text-fg">Assalamualaikum 👋</h1>
          <p className="text-sm text-fg-muted">Here's this month's payroll at a glance.</p>
        </div>

        {!settings.ratesVerified && (
          <Card className="border-accent/50 bg-accent-subtle/40">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-5">
              <p className="text-sm text-fg">
                Statutory rates haven't been marked as verified yet — the CPF, SDL and fund tables shipped with
                placeholder figures.
              </p>
              <Link to="/settings">
                <Button size="sm">Review settings</Button>
              </Link>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Full-time staff" value={String(fullTime.length)} hint="of 5 planned" />
          <StatCard label="Part-time staff" value={String(partTime.length)} hint="10–15 typical" />
          <StatCard label={`${month} net pay`} value={`S$${fmt(monthNet)}`} hint={run ? run.status : "no run yet"} />
          <StatCard label={`${month} employer cost`} value={`S$${fmt(monthCost)}`} hint="incl. CPF employer + SDL" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <QuickLink to="/employees" title="Manage staff" desc="Add or edit full-time and part-time employees." />
          <QuickLink to="/payroll" title="Run payroll" desc="Generate and review this month's pay lines." />
          <QuickLink to="/payslips" title="Payslips & export" desc="Print payslips or export for CPF submission." />
        </div>

        {employees.length === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Get started</CardTitle>
              <CardDescription>You haven't added any staff yet.</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Link to="/employees">
                <Button>Add your first staff member</Button>
              </Link>
              <Link to="/settings">
                <Button variant="secondary">Check statutory settings</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}

function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <Card>
      <CardContent className="pt-5">
        <div className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</div>
        <div className="mt-1 font-display text-2xl font-semibold text-fg">{value}</div>
        <Badge tone="muted" className="mt-2">
          {hint}
        </Badge>
      </CardContent>
    </Card>
  );
}

function QuickLink({ to, title, desc }: { to: string; title: string; desc: string }) {
  return (
    <Link to={to} className="block">
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="pt-5">
          <div className="font-semibold text-fg">{title}</div>
          <div className="mt-1 text-sm text-fg-muted">{desc}</div>
        </CardContent>
      </Card>
    </Link>
  );
}
