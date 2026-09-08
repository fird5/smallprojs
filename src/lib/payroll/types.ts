// Domain types for the mosque payroll system.
// Kept deliberately explicit (no `any`) since these shapes are persisted to localStorage.

export type EmploymentType = "full-time" | "part-time";
export type Citizenship = "citizen" | "pr" | "other";
export type SalaryBasis = "monthly" | "hourly";
export type CommunityFund = "none" | "mbmf" | "cdac" | "sinda" | "ecf";

export interface Employee {
  id: string;
  name: string;
  nric: string;
  role: string;
  employmentType: EmploymentType;
  dateOfBirth: string; // ISO yyyy-mm-dd, used for CPF age band
  citizenship: Citizenship;
  salaryBasis: SalaryBasis;
  /** Monthly basic salary, used when salaryBasis === "monthly". */
  monthlySalary: number;
  /** Hourly rate, used when salaryBasis === "hourly". */
  hourlyRate: number;
  /** Default hours/month, only used to prefill a new payroll run for hourly staff. */
  defaultMonthlyHours: number;
  cpfEnabled: boolean;
  communityFund: CommunityFund;
  communityFundOptOut: boolean;
  bankName: string;
  bankAccount: string;
  active: boolean;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface PayrollLine {
  employeeId: string;
  /** Basic pay for the period (monthly salary, or hours * rate). */
  basicPay: number;
  hoursWorked: number;
  /** Allowances / additional wage on top of basic pay, also CPF-able. */
  otherPay: number;
  /** Non-CPF-able reimbursements or one-off amounts, added straight to net pay. */
  reimbursement: number;
  cpfEmployee: number;
  cpfEmployer: number;
  sdl: number;
  communityFundAmount: number;
  otherDeductions: number;
  /** True once a figure has been hand-edited, so "Recalculate" won't clobber it silently. */
  manuallyEdited: boolean;
}

export type PayrollRunStatus = "draft" | "finalized";

export interface PayrollRun {
  /** yyyy-mm */
  month: string;
  status: PayrollRunStatus;
  lines: PayrollLine[];
  createdAt: string;
  updatedAt: string;
}

export interface CpfAgeBand {
  id: string;
  label: string;
  /** Age as at 1 Jan of the wage month; band applies when age <= maxAge (and > previous band's maxAge). */
  maxAge: number;
  employerRatePct: number;
  employeeRatePct: number;
}

export interface CommunityFundBand {
  id: string;
  /** Contribution applies when monthly wage <= maxWage. Use a very large number for the top band. */
  maxWage: number;
  amount: number;
}

export interface StatutorySettings {
  cpfOwCeiling: number;
  cpfAgeBands: CpfAgeBand[];
  cpfLowWageFloor: number; // below this wage, no CPF at all
  cpfFullContributionFloor: number; // at/above this wage, full % formula applies
  sdlRatePct: number;
  sdlMinAmount: number;
  sdlMaxAmount: number;
  sdlWageCapForMax: number;
  mbmfBands: CommunityFundBand[];
  cdacBands: CommunityFundBand[];
  sindaBands: CommunityFundBand[];
  ecfBands: CommunityFundBand[];
  ratesVerified: boolean;
  ratesVerifiedNote: string;
}

export interface PayrollState {
  mosqueName: string;
  employees: Employee[];
  runs: Record<string, PayrollRun>; // keyed by month
  settings: StatutorySettings;
}
