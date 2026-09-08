import type { Employee, PayrollLine } from "./types";
import { grossPay, netPay } from "./calc";

function csvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

function toCsv(headers: string[], rows: (string | number)[][]): string {
  return [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** Full payroll register — every column, for the mosque's own records. */
export function buildPayrollRegisterCsv(month: string, employees: Employee[], lines: PayrollLine[]): string {
  const byId = new Map(employees.map((e) => [e.id, e]));
  const headers = [
    "Month",
    "Name",
    "NRIC",
    "Employment Type",
    "Citizenship",
    "Basic Pay",
    "Other Pay",
    "Reimbursement",
    "Gross Pay",
    "Employee CPF",
    "Employer CPF",
    "SDL",
    "Community Fund",
    "Other Deductions",
    "Net Pay",
    "Bank",
    "Account No.",
  ];
  const rows = lines.map((line) => {
    const emp = byId.get(line.employeeId);
    return [
      month,
      emp?.name ?? line.employeeId,
      emp?.nric ?? "",
      emp?.employmentType ?? "",
      emp?.citizenship ?? "",
      line.basicPay,
      line.otherPay,
      line.reimbursement,
      grossPay(line),
      line.cpfEmployee,
      line.cpfEmployer,
      line.sdl,
      line.communityFundAmount,
      line.otherDeductions,
      netPay(line),
      emp?.bankName ?? "",
      emp?.bankAccount ?? "",
    ];
  });
  return toCsv(headers, rows);
}

/**
 * Staging CSV for CPF e-Submission. CPF's own upload tools (EZPay+ /
 * e-Submission) generally accept CPF's own template or a CSV with these
 * fields — but the exact .txt / .DAP / .DTL fixed-format files some banks
 * and CPF interfaces use are proprietary byte layouts we don't have a spec
 * for here. Use this as a clean staging sheet: open it and paste the
 * columns into CPF's official upload template, or hand it to your bank to
 * match their exact format.
 */
export function buildCpfSubmissionCsv(month: string, employees: Employee[], lines: PayrollLine[]): string {
  const byId = new Map(employees.map((e) => [e.id, e]));
  const headers = [
    "NRIC",
    "Employee Name",
    "Citizenship",
    "Date of Birth",
    "Wage Month",
    "Ordinary Wage",
    "Additional Wage",
    "Employee CPF Contribution",
    "Employer CPF Contribution",
    "Total CPF Contribution",
  ];
  const rows = lines
    .filter((line) => (byId.get(line.employeeId)?.cpfEnabled ?? false) && (line.cpfEmployee > 0 || line.cpfEmployer > 0))
    .map((line) => {
      const emp = byId.get(line.employeeId);
      return [
        emp?.nric ?? "",
        emp?.name ?? "",
        emp?.citizenship ?? "",
        emp?.dateOfBirth ?? "",
        month,
        line.basicPay,
        line.otherPay,
        line.cpfEmployee,
        line.cpfEmployer,
        line.cpfEmployee + line.cpfEmployer,
      ];
    });
  return toCsv(headers, rows);
}
