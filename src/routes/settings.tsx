import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/payroll/shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { BandEditor } from "@/components/payroll/band-editor";
import { usePayrollStore } from "@/lib/payroll/store";
import type { CpfAgeBand, StatutorySettings } from "@/lib/payroll/types";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const mosqueName = usePayrollStore((s) => s.mosqueName);
  const setMosqueName = usePayrollStore((s) => s.setMosqueName);
  const settings = usePayrollStore((s) => s.settings);
  const updateSettings = usePayrollStore((s) => s.updateSettings);
  const resetSettingsToDefault = usePayrollStore((s) => s.resetSettingsToDefault);

  const [draft, setDraft] = React.useState<StatutorySettings>(settings);
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);

  function set<K extends keyof StatutorySettings>(key: K, value: StatutorySettings[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function updateAgeBand(id: string, patch: Partial<CpfAgeBand>) {
    set(
      "cpfAgeBands",
      draft.cpfAgeBands.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold text-fg">Settings</h1>
          <p className="text-sm text-fg-muted">
            Statutory rates and thresholds — CPF, SDL and community-fund tables all change from time to time. Review
            and edit these against the current official tables before you run payroll for real.
          </p>
        </div>

        <Card className="border-accent/50 bg-accent-subtle/40">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-5">
            <label className="flex items-center gap-3 text-sm text-fg">
              <Switch checked={draft.ratesVerified} onCheckedChange={(v) => set("ratesVerified", v)} />
              I have checked these rates against the current official CPF Board / MUIS tables
            </label>
            {!draft.ratesVerified && <span className="text-xs font-medium text-accent-fg">⚠ Rates unverified — figures below are placeholders</span>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Organisation</CardTitle>
          </CardHeader>
          <CardContent className="max-w-sm space-y-1.5">
            <Label>Mosque name (shown on payslips)</Label>
            <Input value={mosqueName} onChange={(e) => setMosqueName(e.target.value)} placeholder="e.g. Masjid Al-Falah" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>CPF contribution rates</CardTitle>
            <CardDescription>Rates apply by age as at 1 January of the pay year, up to the Ordinary Wage ceiling.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Ordinary Wage ceiling (S$/month)</Label>
                <Input type="number" value={draft.cpfOwCeiling} onChange={(e) => set("cpfOwCeiling", Number(e.target.value))} />
              </div>
              <div className="space-y-1.5">
                <Label>No CPF below (S$)</Label>
                <Input type="number" value={draft.cpfLowWageFloor} onChange={(e) => set("cpfLowWageFloor", Number(e.target.value))} />
              </div>
              <div className="space-y-1.5">
                <Label>Full formula applies from (S$)</Label>
                <Input
                  type="number"
                  value={draft.cpfFullContributionFloor}
                  onChange={(e) => set("cpfFullContributionFloor", Number(e.target.value))}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle">
                    <th className="py-2 pr-3">Age band</th>
                    <th className="py-2 pr-3">Up to age</th>
                    <th className="py-2 pr-3">Employer %</th>
                    <th className="py-2 pr-3">Employee %</th>
                  </tr>
                </thead>
                <tbody>
                  {draft.cpfAgeBands.map((b) => (
                    <tr key={b.id} className="border-b border-border/60 last:border-0">
                      <td className="py-2 pr-3">
                        <Input value={b.label} onChange={(e) => updateAgeBand(b.id, { label: e.target.value })} />
                      </td>
                      <td className="py-2 pr-3">
                        <Input type="number" className="w-24" value={b.maxAge} onChange={(e) => updateAgeBand(b.id, { maxAge: Number(e.target.value) })} />
                      </td>
                      <td className="py-2 pr-3">
                        <Input
                          type="number"
                          step="0.1"
                          className="w-24"
                          value={b.employerRatePct}
                          onChange={(e) => updateAgeBand(b.id, { employerRatePct: Number(e.target.value) })}
                        />
                      </td>
                      <td className="py-2 pr-3">
                        <Input
                          type="number"
                          step="0.1"
                          className="w-24"
                          value={b.employeeRatePct}
                          onChange={(e) => updateAgeBand(b.id, { employeeRatePct: Number(e.target.value) })}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-fg-subtle">
              Wages below the "full formula" floor use a linear approximation between $0 (employee share) at the "no
              CPF" floor and the full rate at the full-formula floor — CPF Board's actual graduated table may differ
              slightly. Check low-wage part-timers against the official CPF calculator.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skills Development Levy (SDL)</CardTitle>
            <CardDescription>Employer-paid, applies to almost all employees regardless of citizenship.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <Label>Rate (%)</Label>
              <Input type="number" step="0.01" value={draft.sdlRatePct} onChange={(e) => set("sdlRatePct", Number(e.target.value))} />
            </div>
            <div className="space-y-1.5">
              <Label>Minimum (S$)</Label>
              <Input type="number" step="0.01" value={draft.sdlMinAmount} onChange={(e) => set("sdlMinAmount", Number(e.target.value))} />
            </div>
            <div className="space-y-1.5">
              <Label>Maximum (S$)</Label>
              <Input type="number" step="0.01" value={draft.sdlMaxAmount} onChange={(e) => set("sdlMaxAmount", Number(e.target.value))} />
            </div>
            <div className="space-y-1.5">
              <Label>Wage cap for max (S$)</Label>
              <Input type="number" value={draft.sdlWageCapForMax} onChange={(e) => set("sdlWageCapForMax", Number(e.target.value))} />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <FundCard title="MBMF (Mosque Building & Mendaki Fund)" bands={draft.mbmfBands} onChange={(b) => set("mbmfBands", b)} idPrefix="mbmf" />
          <FundCard title="CDAC" bands={draft.cdacBands} onChange={(b) => set("cdacBands", b)} idPrefix="cdac" />
          <FundCard title="SINDA" bands={draft.sindaBands} onChange={(b) => set("sindaBands", b)} idPrefix="sinda" />
          <FundCard title="ECF" bands={draft.ecfBands} onChange={(b) => set("ecfBands", b)} idPrefix="ecf" />
        </div>

        <div className="no-print sticky bottom-4 flex justify-end gap-2">
          <Card className="flex items-center gap-2 px-3 py-2 shadow-md">
            <Button
              variant="secondary"
              onClick={() => {
                if (confirm("Reset all statutory settings to the built-in defaults? Your edits will be lost.")) {
                  resetSettingsToDefault();
                  setDraft(usePayrollStore.getState().settings);
                }
              }}
            >
              Reset to defaults
            </Button>
            <Button disabled={!dirty} onClick={() => updateSettings(draft)}>
              Save settings
            </Button>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function FundCard({
  title,
  bands,
  onChange,
  idPrefix,
}: {
  title: string;
  bands: StatutorySettings["mbmfBands"];
  onChange: (bands: StatutorySettings["mbmfBands"]) => void;
  idPrefix: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>Fixed contribution by monthly wage band. Employees can opt out per staff record.</CardDescription>
      </CardHeader>
      <CardContent>
        <BandEditor bands={bands} onChange={onChange} idPrefix={idPrefix} />
      </CardContent>
    </Card>
  );
}
