import type { CommunityFundBand, CpfAgeBand, StatutorySettings } from "./types";

// These figures are best-effort seeds so the app is usable out of the box.
// CPF rates, the OW ceiling, SDL and the community-fund bands all change from
// time to time — the Settings page lets an admin edit every number here.
// Do not treat the seeded values as authoritative; verify against the
// current CPF Board / MUIS tables before relying on a payroll run.

export function defaultCpfAgeBands(): CpfAgeBand[] {
  return [
    { id: "band-55", label: "55 and below", maxAge: 55, employerRatePct: 17, employeeRatePct: 20 },
    { id: "band-60", label: "Above 55 to 60", maxAge: 60, employerRatePct: 15.5, employeeRatePct: 17 },
    { id: "band-65", label: "Above 60 to 65", maxAge: 65, employerRatePct: 12, employeeRatePct: 11.5 },
    { id: "band-70", label: "Above 65 to 70", maxAge: 70, employerRatePct: 9, employeeRatePct: 7.5 },
    { id: "band-99", label: "Above 70", maxAge: 200, employerRatePct: 7.5, employeeRatePct: 5 },
  ];
}

function band(id: string, maxWage: number, amount: number): CommunityFundBand {
  return { id, maxWage, amount };
}

// Placeholder wage-band shape shared by MBMF/CDAC/SINDA/ECF-style funds.
// Replace the amounts in Settings with the current official table.
function placeholderCommunityBands(prefix: string): CommunityFundBand[] {
  return [
    band(`${prefix}-1`, 200, 0),
    band(`${prefix}-2`, 750, 2),
    band(`${prefix}-3`, 1500, 5),
    band(`${prefix}-4`, 3000, 8),
    band(`${prefix}-5`, 999999, 11),
  ];
}

export function defaultStatutorySettings(): StatutorySettings {
  return {
    cpfOwCeiling: 6800,
    cpfAgeBands: defaultCpfAgeBands(),
    cpfLowWageFloor: 50,
    cpfFullContributionFloor: 750,
    sdlRatePct: 0.25,
    sdlMinAmount: 2,
    sdlMaxAmount: 11.25,
    sdlWageCapForMax: 4500,
    mbmfBands: placeholderCommunityBands("mbmf"),
    cdacBands: placeholderCommunityBands("cdac"),
    sindaBands: placeholderCommunityBands("sinda"),
    ecfBands: placeholderCommunityBands("ecf"),
    ratesVerified: false,
    ratesVerifiedNote: "",
  };
}
