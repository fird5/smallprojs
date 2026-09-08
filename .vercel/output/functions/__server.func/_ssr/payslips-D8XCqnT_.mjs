import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as CardDescription, i as CardContent, n as Button, o as CardHeader, r as Card, s as CardTitle, t as AppShell, u as usePayrollStore } from "./card-BQNRsnJw.mjs";
import { r as Select, t as Input } from "./input-w4ulvUms.mjs";
import { i as netPay, r as grossPay } from "./calc-DPBY_CJu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payslips-D8XCqnT_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function csvCell(value) {
	const str = String(value);
	if (/[",\n]/.test(str)) return `"${str.replace(/"/g, "\"\"")}"`;
	return str;
}
function toCsv(headers, rows) {
	return [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
}
function downloadCsv(filename, csv) {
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
function buildPayrollRegisterCsv(month, employees, lines) {
	const byId = new Map(employees.map((e) => [e.id, e]));
	return toCsv([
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
		"Account No."
	], lines.map((line) => {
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
			emp?.bankAccount ?? ""
		];
	}));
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
function buildCpfSubmissionCsv(month, employees, lines) {
	const byId = new Map(employees.map((e) => [e.id, e]));
	return toCsv([
		"NRIC",
		"Employee Name",
		"Citizenship",
		"Date of Birth",
		"Wage Month",
		"Ordinary Wage",
		"Additional Wage",
		"Employee CPF Contribution",
		"Employer CPF Contribution",
		"Total CPF Contribution"
	], lines.filter((line) => (byId.get(line.employeeId)?.cpfEnabled ?? false) && (line.cpfEmployee > 0 || line.cpfEmployer > 0)).map((line) => {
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
			line.cpfEmployee + line.cpfEmployer
		];
	}));
}
function currentMonth() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function fmt(n) {
	return n.toLocaleString("en-SG", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
}
function PayslipsPage() {
	const [month, setMonth] = import_react.useState(currentMonth());
	const mosqueName = usePayrollStore((s) => s.mosqueName);
	const employees = usePayrollStore((s) => s.employees);
	const lines = usePayrollStore((s) => s.runs[month])?.lines ?? [];
	const byId = new Map(employees.map((e) => [e.id, e]));
	const [selectedId, setSelectedId] = import_react.useState("");
	const selectedLine = lines.find((l) => l.employeeId === selectedId) ?? lines[0];
	const selectedEmployee = selectedLine ? byId.get(selectedLine.employeeId) : void 0;
	function exportRegister() {
		downloadCsv(`payroll-register-${month}.csv`, buildPayrollRegisterCsv(month, employees, lines));
	}
	function exportCpf() {
		downloadCsv(`cpf-submission-staging-${month}.csv`, buildCpfSubmissionCsv(month, employees, lines));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold text-fg",
					children: "Payslips & export"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg-muted",
					children: "Print individual payslips, or export the month for your records / CPF submission."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-xs font-medium text-fg-muted",
						children: "Pay month"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "month",
						value: month,
						onChange: (e) => setMonth(e.target.value),
						className: "w-40"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "no-print",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, { children: ["Export ", month] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "The CPF file is a staging CSV (NRIC, wages, employer/employee CPF) meant to be pasted into CPF's own e-Submission / EZPay+ upload template — we don't have the exact spec for the .txt / .DAP / .DTL fixed-format files some banks use, so check the columns against what your CPF portal expects before uploading." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: exportRegister,
						disabled: lines.length === 0,
						children: "Download full payroll register (CSV)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: exportCpf,
						disabled: lines.length === 0,
						children: "Download CPF submission staging file (CSV)"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "no-print",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Print a payslip" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg-subtle",
					children: [
						"No pay lines for ",
						month,
						" yet — generate a payroll run first."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-64 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-medium text-fg-muted",
							children: "Staff member"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
							value: selectedLine?.employeeId ?? "",
							onChange: (e) => setSelectedId(e.target.value),
							children: lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: l.employeeId,
								children: byId.get(l.employeeId)?.name ?? l.employeeId
							}, l.employeeId))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => window.print(),
						children: "Print this payslip"
					})]
				}) })]
			}),
			selectedLine && selectedEmployee && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "print:mt-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Payslip, {
					mosqueName,
					month,
					employee: selectedEmployee,
					line: selectedLine
				})
			})
		]
	}) });
}
function Payslip({ mosqueName, month, employee, line }) {
	const gross = grossPay(line);
	const net = netPay(line);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "mx-auto max-w-2xl print:border-0 print:shadow-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5 flex items-start justify-between border-b border-border pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-lg font-semibold text-fg",
						children: mosqueName || "Mosque"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm text-fg-muted",
						children: ["Payslip for ", month]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right text-sm text-fg-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-fg",
								children: employee.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: employee.nric }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: employee.role })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
					className: "w-full text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Employment type",
							value: employee.employmentType === "full-time" ? "Full-time" : "Part-time"
						}),
						employee.salaryBasis === "hourly" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Hours worked",
							value: String(line.hoursWorked)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Basic pay",
							value: `S$${fmt(line.basicPay)}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Other pay / allowance",
							value: `S$${fmt(line.otherPay)}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Reimbursement",
							value: `S$${fmt(line.reimbursement)}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Gross pay",
							value: `S$${fmt(gross)}`,
							strong: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Employee CPF",
							value: `− S$${fmt(line.cpfEmployee)}`
						}),
						line.communityFundAmount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: `${employee.communityFund.toUpperCase()} contribution`,
							value: `− S$${fmt(line.communityFundAmount)}`
						}),
						line.otherDeductions > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Other deductions",
							value: `− S$${fmt(line.otherDeductions)}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Net pay",
							value: `S$${fmt(net)}`,
							strong: true,
							highlight: true
						})
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 rounded-lg bg-bg-subtle p-3 text-xs text-fg-muted",
					children: [
						"Employer contributions (not deducted from staff): CPF employer S$",
						fmt(line.cpfEmployer),
						", SDL S$",
						fmt(line.sdl),
						"."
					]
				})
			]
		})
	});
}
function Row({ label, value, strong, highlight }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
		className: highlight ? "border-t-2 border-border" : "border-b border-border/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: `py-1.5 ${strong ? "font-semibold text-fg" : "text-fg-muted"}`,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: `py-1.5 text-right ${strong ? "font-semibold text-primary" : "text-fg"}`,
			children: value
		})]
	});
}
//#endregion
export { PayslipsPage as component };
