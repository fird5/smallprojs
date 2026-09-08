import type {
  CommunityFundBand,
  Employee,
  PayrollLine,
  StatutorySettings,
} from "./types";

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Age as at 1 January of the payroll month's year — CPF's convention for picking a rate band. */
export function ageAtJan1(dateOfBirth: string, month: string): number | null {
  if (!dateOfBirth) return null;
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return null;
  const year = Number(month.split("-")[0]);
  if (!year) return null;
  let age = year - dob.getFullYear();
  // If the birthday hasn't happened yet by Jan 1, that's automatic (Jan 1 is
  // always before or on the birth month/day only if born Jan 1) — CPF uses
  // age attained by 1 Jan, so subtract one more year unless born on Jan 1.
  if (dob.getMonth() !== 0 || dob.getDate() !== 1) age -= 1;
  return Math.max(age, 0);
}

export function pickCpfBand(age: number, settings: StatutorySettings) {
  const bands = [...settings.cpfAgeBands].sort((a, b) => a.maxAge - b.maxAge);
  return bands.find((b) => age <= b.maxAge) ?? bands[bands.length - 1] ?? null;
}

export interface CpfResult {
  employee: number;
  employer: number;
  /** True when the wage falls below the "full formula" floor, so the split employee share is an approximation. */
  approximate: boolean;
}

export function calcCpf(
  employee: Employee,
  totalWage: number,
  month: string,
  settings: StatutorySettings,
): CpfResult {
  if (!employee.cpfEnabled || employee.citizenship === "other") {
    return { employee: 0, employer: 0, approximate: false };
  }
  if (totalWage < settings.cpfLowWageFloor) {
    return { employee: 0, employer: 0, approximate: false };
  }
  const age = ageAtJan1(employee.dateOfBirth, month);
  const band = age === null ? null : pickCpfBand(age, settings);
  if (!band) return { employee: 0, employer: 0, approximate: false };

  const cappedWage = Math.min(totalWage, settings.cpfOwCeiling);
  const employerFull = cappedWage * (band.employerRatePct / 100);
  const employeeFull = cappedWage * (band.employeeRatePct / 100);

  if (totalWage >= settings.cpfFullContributionFloor) {
    return { employee: round(employeeFull), employer: round(employerFull), approximate: false };
  }

  // Below the full-contribution floor CPF Board uses a graduated table.
  // This is a linear approximation between the low-wage floor (employee
  // share $0) and the full-contribution floor (employee share = full rate).
  // Flagged as approximate — check the official CPF calculator for these cases.
  const span = settings.cpfFullContributionFloor - settings.cpfLowWageFloor;
  const phase = span > 0 ? (totalWage - settings.cpfLowWageFloor) / span : 1;
  const employeeShare = employeeFull * Math.min(Math.max(phase, 0), 1);
  return { employee: round(employeeShare), employer: round(employerFull), approximate: true };
}

export function calcSdl(totalWage: number, settings: StatutorySettings): number {
  if (totalWage <= 0) return 0;
  const raw = totalWage * (settings.sdlRatePct / 100);
  const clamped = Math.min(Math.max(raw, settings.sdlMinAmount), settings.sdlMaxAmount);
  return round(clamped);
}

function bandsFor(fund: Employee["communityFund"], settings: StatutorySettings): CommunityFundBand[] {
  switch (fund) {
    case "mbmf":
      return settings.mbmfBands;
    case "cdac":
      return settings.cdacBands;
    case "sinda":
      return settings.sindaBands;
    case "ecf":
      return settings.ecfBands;
    default:
      return [];
  }
}

export function calcCommunityFund(employee: Employee, totalWage: number, settings: StatutorySettings): number {
  if (employee.communityFund === "none" || employee.communityFundOptOut) return 0;
  const bands = [...bandsFor(employee.communityFund, settings)].sort((a, b) => a.maxWage - b.maxWage);
  const match = bands.find((b) => totalWage <= b.maxWage) ?? bands[bands.length - 1];
  return match ? round(match.amount) : 0;
}

export interface LineInput {
  basicPay: number;
  hoursWorked: number;
  otherPay: number;
  reimbursement: number;
  otherDeductions: number;
}

export function suggestBasicPay(employee: Employee, hoursWorked: number): number {
  if (employee.salaryBasis === "hourly") return round(employee.hourlyRate * hoursWorked);
  return employee.monthlySalary;
}

export function computeLine(employee: Employee, input: LineInput, month: string, settings: StatutorySettings): PayrollLine {
  const totalWage = round(input.basicPay + input.otherPay);
  const cpf = calcCpf(employee, totalWage, month, settings);
  const sdl = calcSdl(totalWage, settings);
  const communityFundAmount = calcCommunityFund(employee, totalWage, settings);
  return {
    employeeId: employee.id,
    basicPay: round(input.basicPay),
    hoursWorked: input.hoursWorked,
    otherPay: round(input.otherPay),
    reimbursement: round(input.reimbursement),
    cpfEmployee: cpf.employee,
    cpfEmployer: cpf.employer,
    sdl,
    communityFundAmount,
    otherDeductions: round(input.otherDeductions),
    manuallyEdited: false,
  };
}

export function grossPay(line: PayrollLine): number {
  return round(line.basicPay + line.otherPay + line.reimbursement);
}

export function netPay(line: PayrollLine): number {
  return round(
    line.basicPay +
      line.otherPay +
      line.reimbursement -
      line.cpfEmployee -
      line.communityFundAmount -
      line.otherDeductions,
  );
}

export function employerCost(line: PayrollLine): number {
  return round(line.basicPay + line.otherPay + line.reimbursement + line.cpfEmployer + line.sdl);
}
