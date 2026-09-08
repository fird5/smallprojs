//#region node_modules/.nitro/vite/services/ssr/assets/calc-DPBY_CJu.js
function round(n) {
	return Math.round(n * 100) / 100;
}
/** Age as at 1 January of the payroll month's year — CPF's convention for picking a rate band. */
function ageAtJan1(dateOfBirth, month) {
	if (!dateOfBirth) return null;
	const dob = new Date(dateOfBirth);
	if (Number.isNaN(dob.getTime())) return null;
	const year = Number(month.split("-")[0]);
	if (!year) return null;
	let age = year - dob.getFullYear();
	if (dob.getMonth() !== 0 || dob.getDate() !== 1) age -= 1;
	return Math.max(age, 0);
}
function pickCpfBand(age, settings) {
	const bands = [...settings.cpfAgeBands].sort((a, b) => a.maxAge - b.maxAge);
	return bands.find((b) => age <= b.maxAge) ?? bands[bands.length - 1] ?? null;
}
function calcCpf(employee, totalWage, month, settings) {
	if (!employee.cpfEnabled || employee.citizenship === "other") return {
		employee: 0,
		employer: 0,
		approximate: false
	};
	if (totalWage < settings.cpfLowWageFloor) return {
		employee: 0,
		employer: 0,
		approximate: false
	};
	const age = ageAtJan1(employee.dateOfBirth, month);
	const band = age === null ? null : pickCpfBand(age, settings);
	if (!band) return {
		employee: 0,
		employer: 0,
		approximate: false
	};
	const cappedWage = Math.min(totalWage, settings.cpfOwCeiling);
	const employerFull = cappedWage * (band.employerRatePct / 100);
	const employeeFull = cappedWage * (band.employeeRatePct / 100);
	if (totalWage >= settings.cpfFullContributionFloor) return {
		employee: round(employeeFull),
		employer: round(employerFull),
		approximate: false
	};
	const span = settings.cpfFullContributionFloor - settings.cpfLowWageFloor;
	const phase = span > 0 ? (totalWage - settings.cpfLowWageFloor) / span : 1;
	return {
		employee: round(employeeFull * Math.min(Math.max(phase, 0), 1)),
		employer: round(employerFull),
		approximate: true
	};
}
function calcSdl(totalWage, settings) {
	if (totalWage <= 0) return 0;
	const raw = totalWage * (settings.sdlRatePct / 100);
	return round(Math.min(Math.max(raw, settings.sdlMinAmount), settings.sdlMaxAmount));
}
function bandsFor(fund, settings) {
	switch (fund) {
		case "mbmf": return settings.mbmfBands;
		case "cdac": return settings.cdacBands;
		case "sinda": return settings.sindaBands;
		case "ecf": return settings.ecfBands;
		default: return [];
	}
}
function calcCommunityFund(employee, totalWage, settings) {
	if (employee.communityFund === "none" || employee.communityFundOptOut) return 0;
	const bands = [...bandsFor(employee.communityFund, settings)].sort((a, b) => a.maxWage - b.maxWage);
	const match = bands.find((b) => totalWage <= b.maxWage) ?? bands[bands.length - 1];
	return match ? round(match.amount) : 0;
}
function suggestBasicPay(employee, hoursWorked) {
	if (employee.salaryBasis === "hourly") return round(employee.hourlyRate * hoursWorked);
	return employee.monthlySalary;
}
function computeLine(employee, input, month, settings) {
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
		manuallyEdited: false
	};
}
function grossPay(line) {
	return round(line.basicPay + line.otherPay + line.reimbursement);
}
function netPay(line) {
	return round(line.basicPay + line.otherPay + line.reimbursement - line.cpfEmployee - line.communityFundAmount - line.otherDeductions);
}
function employerCost(line) {
	return round(line.basicPay + line.otherPay + line.reimbursement + line.cpfEmployer + line.sdl);
}
//#endregion
export { suggestBasicPay as a, netPay as i, employerCost as n, grossPay as r, computeLine as t };
