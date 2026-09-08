import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Employee, PayrollLine, PayrollRun, PayrollState, StatutorySettings } from "./types";
import { defaultStatutorySettings } from "./defaults";

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

function nowIso(): string {
  return new Date().toISOString();
}

export function emptyEmployee(employmentType: Employee["employmentType"]): Employee {
  const ts = nowIso();
  return {
    id: uid(),
    name: "",
    nric: "",
    role: "",
    employmentType,
    dateOfBirth: "",
    citizenship: "citizen",
    salaryBasis: employmentType === "full-time" ? "monthly" : "hourly",
    monthlySalary: 0,
    hourlyRate: 0,
    defaultMonthlyHours: 0,
    cpfEnabled: employmentType === "full-time",
    communityFund: "none",
    communityFundOptOut: false,
    bankName: "",
    bankAccount: "",
    active: true,
    notes: "",
    createdAt: ts,
    updatedAt: ts,
  };
}

interface PayrollStore extends PayrollState {
  setMosqueName: (name: string) => void;
  upsertEmployee: (employee: Employee) => void;
  removeEmployee: (id: string) => void;
  setEmployeeActive: (id: string, active: boolean) => void;
  ensureRun: (month: string) => PayrollRun;
  setLine: (month: string, line: PayrollLine) => void;
  setLines: (month: string, lines: PayrollLine[]) => void;
  setRunStatus: (month: string, status: PayrollRun["status"]) => void;
  updateSettings: (settings: StatutorySettings) => void;
  resetSettingsToDefault: () => void;
}

export const usePayrollStore = create<PayrollStore>()(
  persist(
    (set, get) => ({
      mosqueName: "",
      employees: [],
      runs: {},
      settings: defaultStatutorySettings(),

      setMosqueName: (name) => set({ mosqueName: name }),

      upsertEmployee: (employee) =>
        set((state) => {
          const exists = state.employees.some((e) => e.id === employee.id);
          const updated = { ...employee, updatedAt: nowIso() };
          return {
            employees: exists
              ? state.employees.map((e) => (e.id === employee.id ? updated : e))
              : [...state.employees, updated],
          };
        }),

      removeEmployee: (id) =>
        set((state) => ({ employees: state.employees.filter((e) => e.id !== id) })),

      setEmployeeActive: (id, active) =>
        set((state) => ({
          employees: state.employees.map((e) =>
            e.id === id ? { ...e, active, updatedAt: nowIso() } : e,
          ),
        })),

      ensureRun: (month) => {
        const existing = get().runs[month];
        if (existing) return existing;
        const run: PayrollRun = { month, status: "draft", lines: [], createdAt: nowIso(), updatedAt: nowIso() };
        set((state) => ({ runs: { ...state.runs, [month]: run } }));
        return run;
      },

      setLine: (month, line) =>
        set((state) => {
          const run = state.runs[month] ?? { month, status: "draft" as const, lines: [], createdAt: nowIso(), updatedAt: nowIso() };
          const exists = run.lines.some((l) => l.employeeId === line.employeeId);
          const lines = exists
            ? run.lines.map((l) => (l.employeeId === line.employeeId ? line : l))
            : [...run.lines, line];
          return { runs: { ...state.runs, [month]: { ...run, lines, updatedAt: nowIso() } } };
        }),

      setLines: (month, lines) =>
        set((state) => {
          const run = state.runs[month] ?? { month, status: "draft" as const, lines: [], createdAt: nowIso(), updatedAt: nowIso() };
          return { runs: { ...state.runs, [month]: { ...run, lines, updatedAt: nowIso() } } };
        }),

      setRunStatus: (month, status) =>
        set((state) => {
          const run = state.runs[month];
          if (!run) return state;
          return { runs: { ...state.runs, [month]: { ...run, status, updatedAt: nowIso() } } };
        }),

      updateSettings: (settings) => set({ settings }),

      resetSettingsToDefault: () => set({ settings: defaultStatutorySettings() }),
    }),
    { name: "mosque-payroll-sg" },
  ),
);
