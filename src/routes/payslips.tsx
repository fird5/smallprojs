import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/payroll/shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { usePayrollStore } from "@/lib/payroll/store";
import { grossPay, netPay } from "@/lib/payroll/calc";
import { buildCpfSubmissionCsv, buildPayrollRegisterCsv, downloadCsv } from "@/lib/payroll/csv";
import type { Employee, PayrollLine } from "@/lib/payroll/types";

export const Route = createFileRoute("/payslips")({
  component: PayslipsPage,
});

function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function fmt(n: number): string {
  return n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function PayslipsPage() {
  const [month, setMonth] = React.useState(currentMonth());
  const mosqueName = usePayrollStore((s) => s.mosqueName);
  const employees = usePayrollStore((s) => s.employees);
  const run = usePayrollStore((s) => s.runs[month]);
  const lines = run?.lines ?? [];
  const byId = new Map(employees.map((e) => [e.id, e]));
  const [selectedId, setSelectedId] = React.useState<string>("");

  const selectedLine = lines.find((l) => l.employeeId === selectedId) ?? lines[0];
  const selectedEmployee = selectedLine ? byId.get(selectedLine.employeeId) : undefined;

  function exportRegister() {
    downloadCsv(`payroll-register-${month}.csv`, buildPayrollRegisterCsv(month, employees, lines));
  }
  function exportCpf() {
    downloadCsv(`cpf-submission-staging-${month}.csv`, buildCpfSubmissionCsv(month, employees, lines));
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="no-print flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-fg">Payslips & export</h1>
            <p className="text-sm text-fg-muted">Print individual payslips, or export the month for your records / CPF submission.</p>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-fg-muted">Pay month</label>
            <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-40" />
          </div>
        </div>

        <Card className="no-print">
          <CardHeader>
            <CardTitle>Export {month}</CardTitle>
            <CardDescription>
              The CPF file is a staging CSV (NRIC, wages, employer/employee CPF) meant to be pasted into CPF's own
              e-Submission / EZPay+ upload template — we don't have the exact spec for the .txt / .DAP / .DTL
              fixed-format files some banks use, so check the columns against what your CPF portal expects before
              uploading.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={exportRegister} disabled={lines.length === 0}>
              Download full payroll register (CSV)
            </Button>
            <Button variant="secondary" onClick={exportCpf} disabled={lines.length === 0}>
              Download CPF submission staging file (CSV)
            </Button>
          </CardContent>
        </Card>

        <Card className="no-print">
          <CardHeader>
            <CardTitle>Print a payslip</CardTitle>
          </CardHeader>
          <CardContent>
            {lines.length === 0 ? (
              <p className="text-sm text-fg-subtle">No pay lines for {month} yet — generate a payroll run first.</p>
            ) : (
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-64 space-y-1.5">
                  <label className="text-xs font-medium text-fg-muted">Staff member</label>
                  <Select value={selectedLine?.employeeId ?? ""} onChange={(e) => setSelectedId(e.target.value)}>
                    {lines.map((l) => (
                      <option key={l.employeeId} value={l.employeeId}>
                        {byId.get(l.employeeId)?.name ?? l.employeeId}
                      </option>
                    ))}
                  </Select>
                </div>
                <Button onClick={() => window.print()}>Print this payslip</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {selectedLine && selectedEmployee && (
          <div className="print:mt-0">
            <Payslip mosqueName={mosqueName} month={month} employee={selectedEmployee} line={selectedLine} />
          </div>
        )}
      </div>
    </AppShell>
  );
}

function Payslip({
  mosqueName,
  month,
  employee,
  line,
}: {
  mosqueName: string;
  month: string;
  employee: Employee;
  line: PayrollLine;
}) {
  const gross = grossPay(line);
  const net = netPay(line);
  return (
    <Card className="mx-auto max-w-2xl print:border-0 print:shadow-none">
      <CardContent className="pt-6">
        <div className="mb-5 flex items-start justify-between border-b border-border pb-4">
          <div>
            <div className="font-display text-lg font-semibold text-fg">{mosqueName || "Mosque"}</div>
            <div className="text-sm text-fg-muted">Payslip for {month}</div>
          </div>
          <div className="text-right text-sm text-fg-muted">
            <div className="font-medium text-fg">{employee.name}</div>
            <div>{employee.nric}</div>
            <div>{employee.role}</div>
          </div>
        </div>

        <table className="w-full text-sm">
          <tbody>
            <Row label="Employment type" value={employee.employmentType === "full-time" ? "Full-time" : "Part-time"} />
            {employee.salaryBasis === "hourly" && <Row label="Hours worked" value={String(line.hoursWorked)} />}
            <Row label="Basic pay" value={`S$${fmt(line.basicPay)}`} />
            <Row label="Other pay / allowance" value={`S$${fmt(line.otherPay)}`} />
            <Row label="Reimbursement" value={`S$${fmt(line.reimbursement)}`} />
            <Row label="Gross pay" value={`S$${fmt(gross)}`} strong />
            <Row label="Employee CPF" value={`− S$${fmt(line.cpfEmployee)}`} />
            {line.communityFundAmount > 0 && (
              <Row label={`${employee.communityFund.toUpperCase()} contribution`} value={`− S$${fmt(line.communityFundAmount)}`} />
            )}
            {line.otherDeductions > 0 && <Row label="Other deductions" value={`− S$${fmt(line.otherDeductions)}`} />}
            <Row label="Net pay" value={`S$${fmt(net)}`} strong highlight />
          </tbody>
        </table>

        <div className="mt-5 rounded-lg bg-bg-subtle p-3 text-xs text-fg-muted">
          Employer contributions (not deducted from staff): CPF employer S${fmt(line.cpfEmployer)}, SDL S${fmt(line.sdl)}.
        </div>
      </CardContent>
    </Card>
  );
}

function Row({ label, value, strong, highlight }: { label: string; value: string; strong?: boolean; highlight?: boolean }) {
  return (
    <tr className={highlight ? "border-t-2 border-border" : "border-b border-border/50"}>
      <td className={`py-1.5 ${strong ? "font-semibold text-fg" : "text-fg-muted"}`}>{label}</td>
      <td className={`py-1.5 text-right ${strong ? "font-semibold text-primary" : "text-fg"}`}>{value}</td>
    </tr>
  );
}
