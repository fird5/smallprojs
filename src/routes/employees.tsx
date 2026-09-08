import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/payroll/shell";
import { EmployeeForm } from "@/components/payroll/employee-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePayrollStore, emptyEmployee } from "@/lib/payroll/store";
import type { Employee, EmploymentType } from "@/lib/payroll/types";

export const Route = createFileRoute("/employees")({
  component: EmployeesPage,
});

function EmployeesPage() {
  const employees = usePayrollStore((s) => s.employees);
  const upsertEmployee = usePayrollStore((s) => s.upsertEmployee);
  const removeEmployee = usePayrollStore((s) => s.removeEmployee);
  const setEmployeeActive = usePayrollStore((s) => s.setEmployeeActive);

  const [editing, setEditing] = React.useState<Employee | null>(null);

  const fullTime = employees.filter((e) => e.employmentType === "full-time");
  const partTime = employees.filter((e) => e.employmentType === "part-time");

  function startNew(type: EmploymentType) {
    setEditing(emptyEmployee(type));
  }

  function save(e: Employee) {
    upsertEmployee(e);
    setEditing(null);
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-fg">Staff</h1>
            <p className="text-sm text-fg-muted">Full-time and part-time employees, with CPF and contribution settings.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => startNew("part-time")}>
              + Part-time staff
            </Button>
            <Button onClick={() => startNew("full-time")}>+ Full-time staff</Button>
          </div>
        </div>

        {editing && (
          <Card>
            <CardHeader>
              <CardTitle>{employees.some((e) => e.id === editing.id) ? "Edit staff record" : "New staff record"}</CardTitle>
              <CardDescription>Fields marked optional can be left blank and filled in later.</CardDescription>
            </CardHeader>
            <CardContent>
              <EmployeeForm employee={editing} onSave={save} onCancel={() => setEditing(null)} />
            </CardContent>
          </Card>
        )}

        <StaffSection
          title="Full-time staff"
          hint="Monthly salaried, typically CPF-contributing."
          list={fullTime}
          onEdit={setEditing}
          onRemove={removeEmployee}
          onToggleActive={setEmployeeActive}
        />
        <StaffSection
          title="Part-time staff"
          hint="Hourly or monthly, CPF optional per person."
          list={partTime}
          onEdit={setEditing}
          onRemove={removeEmployee}
          onToggleActive={setEmployeeActive}
        />
      </div>
    </AppShell>
  );
}

function StaffSection({
  title,
  hint,
  list,
  onEdit,
  onRemove,
  onToggleActive,
}: {
  title: string;
  hint: string;
  list: Employee[];
  onEdit: (e: Employee) => void;
  onRemove: (id: string) => void;
  onToggleActive: (id: string, active: boolean) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {title} <span className="ml-1 text-sm font-normal text-fg-muted">({list.length})</span>
        </CardTitle>
        <CardDescription>{hint}</CardDescription>
      </CardHeader>
      <CardContent>
        {list.length === 0 ? (
          <p className="py-6 text-center text-sm text-fg-subtle">No staff added yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle">
                  <th className="py-2 pr-3">Name</th>
                  <th className="py-2 pr-3">Role</th>
                  <th className="py-2 pr-3">Pay</th>
                  <th className="py-2 pr-3">CPF</th>
                  <th className="py-2 pr-3">Fund</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((emp) => (
                  <tr key={emp.id} className="border-b border-border/60 last:border-0">
                    <td className="py-2.5 pr-3 font-medium text-fg">{emp.name || "Unnamed"}</td>
                    <td className="py-2.5 pr-3 text-fg-muted">{emp.role || "—"}</td>
                    <td className="py-2.5 pr-3 text-fg-muted">
                      {emp.salaryBasis === "monthly"
                        ? `S$${emp.monthlySalary.toLocaleString()}/mo`
                        : `S$${emp.hourlyRate}/hr`}
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge tone={emp.cpfEnabled ? "good" : "muted"}>{emp.cpfEnabled ? "Yes" : "No"}</Badge>
                    </td>
                    <td className="py-2.5 pr-3 text-fg-muted">
                      {emp.communityFund === "none" ? "—" : emp.communityFund.toUpperCase()}
                      {emp.communityFund !== "none" && emp.communityFundOptOut ? " (opted out)" : ""}
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge tone={emp.active ? "primary" : "muted"}>{emp.active ? "Active" : "Inactive"}</Badge>
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex justify-end gap-1.5">
                        <Button size="sm" variant="ghost" onClick={() => onEdit(emp)}>
                          Edit
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => onToggleActive(emp.id, !emp.active)}>
                          {emp.active ? "Deactivate" : "Activate"}
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => {
                            if (confirm(`Remove ${emp.name || "this staff record"}? This cannot be undone.`)) {
                              onRemove(emp.id);
                            }
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
