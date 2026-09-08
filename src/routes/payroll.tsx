import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/payroll/shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { usePayrollStore } from "@/lib/payroll/store";
import { computeLine, grossPay, netPay, employerCost, suggestBasicPay } from "@/lib/payroll/calc";
import type { PayrollLine } from "@/lib/payroll/types";

export const Route = createFileRoute("/payroll")({
  component: PayrollPage,
});

function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function fmt(n: number): string {
  return n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function PayrollPage() {
  const [month, setMonth] = React.useState(currentMonth());
  const employees = usePayrollStore((s) => s.employees);
  const settings = usePayrollStore((s) => s.settings);
  const run = usePayrollStore((s) => s.runs[month]);
  const setLine = usePayrollStore((s) => s.setLine);
  const setLines = usePayrollStore((s) => s.setLines);
  const setRunStatus = usePayrollStore((s) => s.setRunStatus);

  const activeEmployees = employees.filter((e) => e.active);
  const lines = run?.lines ?? [];
  const finalized = run?.status === "finalized";
  const byId = new Map(employees.map((e) => [e.id, e]));

  const missing = activeEmployees.filter((e) => !lines.some((l) => l.employeeId === e.id));

  function generateMissing() {
    const newLines = missing.map((emp) => {
      const hours = emp.salaryBasis === "hourly" ? emp.defaultMonthlyHours : 0;
      const basicPay = suggestBasicPay(emp, hours);
      return computeLine(emp, { basicPay, hoursWorked: hours, otherPay: 0, reimbursement: 0, otherDeductions: 0 }, month, settings);
    });
    setLines(month, [...lines, ...newLines]);
  }

  function recalcLine(line: PayrollLine) {
    const emp = byId.get(line.employeeId);
    if (!emp) return;
    const recomputed = computeLine(
      emp,
      {
        basicPay: line.basicPay,
        hoursWorked: line.hoursWorked,
        otherPay: line.otherPay,
        reimbursement: line.reimbursement,
        otherDeductions: line.otherDeductions,
      },
      month,
      settings,
    );
    setLine(month, recomputed);
  }

  function patchLine(employeeId: string, patch: Partial<PayrollLine>, markEdited = false) {
    const existing = lines.find((l) => l.employeeId === employeeId);
    if (!existing) return;
    setLine(month, { ...existing, ...patch, manuallyEdited: markEdited || existing.manuallyEdited });
  }

  function removeLine(employeeId: string) {
    setLines(month, lines.filter((l) => l.employeeId !== employeeId));
  }

  const totals = lines.reduce(
    (acc, l) => {
      acc.gross += grossPay(l);
      acc.cpfEmployee += l.cpfEmployee;
      acc.cpfEmployer += l.cpfEmployer;
      acc.sdl += l.sdl;
      acc.fund += l.communityFundAmount;
      acc.net += netPay(l);
      acc.cost += employerCost(l);
      return acc;
    },
    { gross: 0, cpfEmployee: 0, cpfEmployer: 0, sdl: 0, fund: 0, net: 0, cost: 0 },
  );

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-fg">Payroll run</h1>
            <p className="text-sm text-fg-muted">Generate a month's pay lines, review, then finalize.</p>
          </div>
          <div className="flex items-end gap-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-fg-muted">Pay month</label>
              <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-40" />
            </div>
            {run && (
              <Badge tone={finalized ? "good" : "accent"} className="mb-2">
                {finalized ? "Finalized" : "Draft"}
              </Badge>
            )}
          </div>
        </div>

        {missing.length > 0 && !finalized && (
          <Card className="border-accent/40 bg-accent-subtle/40">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-5">
              <p className="text-sm text-fg">
                {missing.length} active staff member{missing.length === 1 ? "" : "s"} not yet in this month's run.
              </p>
              <Button size="sm" onClick={generateMissing}>
                Add {missing.length} to run
              </Button>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>{month} pay lines</CardTitle>
            <CardDescription>
              CPF, SDL and community fund figures are suggested from Settings — edit any figure directly, or use
              Recalculate to reset a row back to the suggested amounts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {lines.length === 0 ? (
              <p className="py-8 text-center text-sm text-fg-subtle">
                No pay lines yet. {activeEmployees.length === 0 ? "Add staff first." : "Click “Add to run” above."}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1080px] text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle">
                      <th className="py-2 pr-3">Name</th>
                      <th className="py-2 pr-3">Hours</th>
                      <th className="py-2 pr-3">Basic pay</th>
                      <th className="py-2 pr-3">Other pay</th>
                      <th className="py-2 pr-3">Reimb.</th>
                      <th className="py-2 pr-3">CPF (emp)</th>
                      <th className="py-2 pr-3">CPF (er)</th>
                      <th className="py-2 pr-3">SDL</th>
                      <th className="py-2 pr-3">Fund</th>
                      <th className="py-2 pr-3">Other ded.</th>
                      <th className="py-2 pr-3">Net pay</th>
                      <th className="py-2 pr-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line) => {
                      const emp = byId.get(line.employeeId);
                      return (
                        <tr key={line.employeeId} className="border-b border-border/60 last:border-0 align-top">
                          <td className="py-2 pr-3 font-medium text-fg">
                            {emp?.name ?? "(removed staff)"}
                            {line.manuallyEdited && (
                              <span className="ml-1.5 text-[10px] font-normal uppercase tracking-wide text-accent-fg">edited</span>
                            )}
                          </td>
                          <Cell>
                            <NumInput
                              value={line.hoursWorked}
                              disabled={finalized || emp?.salaryBasis !== "hourly"}
                              onChange={(v) => {
                                if (!emp) return;
                                patchLine(line.employeeId, { hoursWorked: v, basicPay: suggestBasicPay(emp, v) });
                              }}
                            />
                          </Cell>
                          <Cell>
                            <NumInput value={line.basicPay} disabled={finalized} onChange={(v) => patchLine(line.employeeId, { basicPay: v })} />
                          </Cell>
                          <Cell>
                            <NumInput value={line.otherPay} disabled={finalized} onChange={(v) => patchLine(line.employeeId, { otherPay: v })} />
                          </Cell>
                          <Cell>
                            <NumInput
                              value={line.reimbursement}
                              disabled={finalized}
                              onChange={(v) => patchLine(line.employeeId, { reimbursement: v })}
                            />
                          </Cell>
                          <Cell>
                            <NumInput
                              value={line.cpfEmployee}
                              disabled={finalized}
                              onChange={(v) => patchLine(line.employeeId, { cpfEmployee: v }, true)}
                            />
                          </Cell>
                          <Cell>
                            <NumInput
                              value={line.cpfEmployer}
                              disabled={finalized}
                              onChange={(v) => patchLine(line.employeeId, { cpfEmployer: v }, true)}
                            />
                          </Cell>
                          <Cell>
                            <NumInput value={line.sdl} disabled={finalized} onChange={(v) => patchLine(line.employeeId, { sdl: v }, true)} />
                          </Cell>
                          <Cell>
                            <NumInput
                              value={line.communityFundAmount}
                              disabled={finalized}
                              onChange={(v) => patchLine(line.employeeId, { communityFundAmount: v }, true)}
                            />
                          </Cell>
                          <Cell>
                            <NumInput
                              value={line.otherDeductions}
                              disabled={finalized}
                              onChange={(v) => patchLine(line.employeeId, { otherDeductions: v }, true)}
                            />
                          </Cell>
                          <td className="py-2 pr-3 font-semibold text-primary">S${fmt(netPay(line))}</td>
                          <td className="py-2 pr-3">
                            <div className="flex justify-end gap-1.5">
                              {!finalized && (
                                <>
                                  <Button size="sm" variant="ghost" onClick={() => recalcLine(line)}>
                                    Recalc
                                  </Button>
                                  <Button size="sm" variant="danger" onClick={() => removeLine(line.employeeId)}>
                                    Remove
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-border font-semibold text-fg">
                      <td className="py-2.5 pr-3" colSpan={5}>
                        Totals
                      </td>
                      <td className="py-2.5 pr-3">S${fmt(totals.cpfEmployee)}</td>
                      <td className="py-2.5 pr-3">S${fmt(totals.cpfEmployer)}</td>
                      <td className="py-2.5 pr-3">S${fmt(totals.sdl)}</td>
                      <td className="py-2.5 pr-3">S${fmt(totals.fund)}</td>
                      <td className="py-2.5 pr-3"></td>
                      <td className="py-2.5 pr-3 text-primary">S${fmt(totals.net)}</td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {lines.length > 0 && (
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-5 text-sm">
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-fg-muted">
                <span>
                  Total gross: <strong className="text-fg">S${fmt(totals.gross)}</strong>
                </span>
                <span>
                  Total employer cost: <strong className="text-fg">S${fmt(totals.cost)}</strong>
                </span>
                <span>
                  Total net pay out: <strong className="text-fg">S${fmt(totals.net)}</strong>
                </span>
              </div>
              <Button
                variant={finalized ? "secondary" : "primary"}
                onClick={() => setRunStatus(month, finalized ? "draft" : "finalized")}
              >
                {finalized ? "Reopen for editing" : "Finalize this run"}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}

function Cell({ children }: { children: React.ReactNode }) {
  return <td className="py-2 pr-3">{children}</td>;
}

function NumInput({ value, onChange, disabled }: { value: number; onChange: (v: number) => void; disabled?: boolean }) {
  return (
    <Input
      type="number"
      step="0.01"
      className="w-24"
      value={Number.isFinite(value) ? value : 0}
      disabled={disabled}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
