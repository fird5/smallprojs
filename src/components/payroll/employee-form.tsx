import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { Employee } from "@/lib/payroll/types";

export function EmployeeForm({
  employee,
  onSave,
  onCancel,
}: {
  employee: Employee;
  onSave: (e: Employee) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = React.useState<Employee>(employee);

  function set<K extends keyof Employee>(key: K, value: Employee[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.name.trim()) return;
    onSave(draft);
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full name">
          <Input value={draft.name} onChange={(e) => set("name", e.target.value)} required />
        </Field>
        <Field label="NRIC / FIN">
          <Input value={draft.nric} onChange={(e) => set("nric", e.target.value.toUpperCase())} placeholder="S1234567A" />
        </Field>
        <Field label="Role / designation">
          <Input value={draft.role} onChange={(e) => set("role", e.target.value)} placeholder="e.g. Imam, Admin Executive" />
        </Field>
        <Field label="Date of birth">
          <Input type="date" value={draft.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} />
        </Field>
        <Field label="Employment type">
          <Select
            value={draft.employmentType}
            onChange={(e) => {
              const type = e.target.value as Employee["employmentType"];
              set("employmentType", type);
              if (type === "full-time") set("salaryBasis", "monthly");
            }}
          >
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
          </Select>
        </Field>
        <Field label="Citizenship">
          <Select value={draft.citizenship} onChange={(e) => set("citizenship", e.target.value as Employee["citizenship"])}>
            <option value="citizen">Singapore Citizen</option>
            <option value="pr">Permanent Resident</option>
            <option value="other">Other / Work Pass</option>
          </Select>
        </Field>
      </div>

      <div className="rounded-lg border border-border bg-bg-subtle/50 p-4">
        <h4 className="mb-3 text-sm font-semibold text-fg">Pay basis</h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Salary basis">
            <Select
              value={draft.salaryBasis}
              onChange={(e) => set("salaryBasis", e.target.value as Employee["salaryBasis"])}
              disabled={draft.employmentType === "full-time"}
            >
              <option value="monthly">Monthly salary</option>
              <option value="hourly">Hourly rate</option>
            </Select>
          </Field>
          {draft.salaryBasis === "monthly" ? (
            <Field label="Monthly salary (S$)">
              <Input
                type="number"
                min={0}
                step="0.01"
                value={draft.monthlySalary || ""}
                onChange={(e) => set("monthlySalary", Number(e.target.value))}
              />
            </Field>
          ) : (
            <>
              <Field label="Hourly rate (S$)">
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  value={draft.hourlyRate || ""}
                  onChange={(e) => set("hourlyRate", Number(e.target.value))}
                />
              </Field>
              <Field label="Typical hours / month">
                <Input
                  type="number"
                  min={0}
                  step="1"
                  value={draft.defaultMonthlyHours || ""}
                  onChange={(e) => set("defaultMonthlyHours", Number(e.target.value))}
                />
              </Field>
            </>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-border bg-bg-subtle/50 p-4">
        <h4 className="mb-3 text-sm font-semibold text-fg">Statutory contributions</h4>
        <div className="flex flex-col gap-4">
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm">
              CPF contributions
              <span className="block text-xs text-fg-muted">
                {draft.citizenship === "other"
                  ? "Not applicable — only citizens and PRs contribute to CPF."
                  : "Auto-calculated using the rates in Settings; you can still override amounts per pay run."}
              </span>
            </span>
            <Switch
              checked={draft.cpfEnabled && draft.citizenship !== "other"}
              onCheckedChange={(v) => set("cpfEnabled", v)}
              disabled={draft.citizenship === "other"}
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Community fund (optional)">
              <Select value={draft.communityFund} onChange={(e) => set("communityFund", e.target.value as Employee["communityFund"])}>
                <option value="none">None</option>
                <option value="mbmf">MBMF (Mosque Building & Mendaki Fund)</option>
                <option value="cdac">CDAC</option>
                <option value="sinda">SINDA</option>
                <option value="ecf">ECF</option>
              </Select>
            </Field>
            <label className="flex items-end justify-between gap-3 pb-1.5">
              <span className="text-sm text-fg-muted">Employee has opted out</span>
              <Switch
                checked={draft.communityFundOptOut}
                onCheckedChange={(v) => set("communityFundOptOut", v)}
                disabled={draft.communityFund === "none"}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Bank name">
          <Input value={draft.bankName} onChange={(e) => set("bankName", e.target.value)} />
        </Field>
        <Field label="Bank account no.">
          <Input value={draft.bankAccount} onChange={(e) => set("bankAccount", e.target.value)} />
        </Field>
      </div>

      <Field label="Notes">
        <Input value={draft.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Optional" />
      </Field>

      <div className="flex justify-end gap-2 pt-1">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save staff record</Button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
