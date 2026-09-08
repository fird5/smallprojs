import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as CardDescription, i as CardContent, n as Button, o as CardHeader, r as Card, s as CardTitle, t as AppShell, u as usePayrollStore } from "./card-BQNRsnJw.mjs";
import { t as Input } from "./input-w4ulvUms.mjs";
import { t as Badge } from "./badge-BhCGX2Ji.mjs";
import { a as suggestBasicPay, i as netPay, n as employerCost, r as grossPay, t as computeLine } from "./calc-DPBY_CJu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payroll-C8RZT_gQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
function PayrollPage() {
	const [month, setMonth] = import_react.useState(currentMonth());
	const employees = usePayrollStore((s) => s.employees);
	const settings = usePayrollStore((s) => s.settings);
	const run = usePayrollStore((s) => s.runs[month]);
	const setLine = usePayrollStore((s) => s.setLine);
	const setLines = usePayrollStore((s) => s.setLines);
	const setRunStatus = usePayrollStore((s) => s.setRunStatus);
	const activeEmployees = employees.filter((e) => e.active);
	const lines = run?.lines ?? [];
	const finalized = run?.status === "finalized";
	const byId = new Map(employees.map((e) => [e.id, e]));
	const missing = activeEmployees.filter((e) => !lines.some((l) => l.employeeId === e.id));
	function generateMissing() {
		const newLines = missing.map((emp) => {
			const hours = emp.salaryBasis === "hourly" ? emp.defaultMonthlyHours : 0;
			const basicPay = suggestBasicPay(emp, hours);
			return computeLine(emp, {
				basicPay,
				hoursWorked: hours,
				otherPay: 0,
				reimbursement: 0,
				otherDeductions: 0
			}, month, settings);
		});
		setLines(month, [...lines, ...newLines]);
	}
	function recalcLine(line) {
		const emp = byId.get(line.employeeId);
		if (!emp) return;
		const recomputed = computeLine(emp, {
			basicPay: line.basicPay,
			hoursWorked: line.hoursWorked,
			otherPay: line.otherPay,
			reimbursement: line.reimbursement,
			otherDeductions: line.otherDeductions
		}, month, settings);
		setLine(month, recomputed);
	}
	function patchLine(employeeId, patch, markEdited = false) {
		const existing = lines.find((l) => l.employeeId === employeeId);
		if (!existing) return;
		setLine(month, {
			...existing,
			...patch,
			manuallyEdited: markEdited || existing.manuallyEdited
		});
	}
	function removeLine(employeeId) {
		setLines(month, lines.filter((l) => l.employeeId !== employeeId));
	}
	const totals = lines.reduce((acc, l) => {
		acc.gross += grossPay(l);
		acc.cpfEmployee += l.cpfEmployee;
		acc.cpfEmployer += l.cpfEmployer;
		acc.sdl += l.sdl;
		acc.fund += l.communityFundAmount;
		acc.net += netPay(l);
		acc.cost += employerCost(l);
		return acc;
	}, {
		gross: 0,
		cpfEmployee: 0,
		cpfEmployer: 0,
		sdl: 0,
		fund: 0,
		net: 0,
		cost: 0
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold text-fg",
					children: "Payroll run"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg-muted",
					children: "Generate a month's pay lines, review, then finalize."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
					}), run && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: finalized ? "good" : "accent",
						className: "mb-2",
						children: finalized ? "Finalized" : "Draft"
					})]
				})]
			}),
			missing.length > 0 && !finalized && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-accent/40 bg-accent-subtle/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-wrap items-center justify-between gap-3 pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-fg",
						children: [
							missing.length,
							" active staff member",
							missing.length === 1 ? "" : "s",
							" not yet in this month's run."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: generateMissing,
						children: [
							"Add ",
							missing.length,
							" to run"
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, { children: [month, " pay lines"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "CPF, SDL and community fund figures are suggested from Settings — edit any figure directly, or use Recalculate to reset a row back to the suggested amounts." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "py-8 text-center text-sm text-fg-subtle",
				children: ["No pay lines yet. ", activeEmployees.length === 0 ? "Add staff first." : "Click “Add to run” above."]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[1080px] text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Hours"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Basic pay"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Other pay"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Reimb."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "CPF (emp)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "CPF (er)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "SDL"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Fund"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Other ded."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3",
									children: "Net pay"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-3 text-right",
									children: "Actions"
								})
							]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: lines.map((line) => {
							const emp = byId.get(line.employeeId);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 last:border-0 align-top",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2 pr-3 font-medium text-fg",
										children: [emp?.name ?? "(removed staff)", line.manuallyEdited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-1.5 text-[10px] font-normal uppercase tracking-wide text-accent-fg",
											children: "edited"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.hoursWorked,
										disabled: finalized || emp?.salaryBasis !== "hourly",
										onChange: (v) => {
											if (!emp) return;
											patchLine(line.employeeId, {
												hoursWorked: v,
												basicPay: suggestBasicPay(emp, v)
											});
										}
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.basicPay,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { basicPay: v })
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.otherPay,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { otherPay: v })
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.reimbursement,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { reimbursement: v })
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.cpfEmployee,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { cpfEmployee: v }, true)
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.cpfEmployer,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { cpfEmployer: v }, true)
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.sdl,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { sdl: v }, true)
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.communityFundAmount,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { communityFundAmount: v }, true)
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumInput, {
										value: line.otherDeductions,
										disabled: finalized,
										onChange: (v) => patchLine(line.employeeId, { otherDeductions: v }, true)
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2 pr-3 font-semibold text-primary",
										children: ["S$", fmt(netPay(line))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex justify-end gap-1.5",
											children: !finalized && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "ghost",
												onClick: () => recalcLine(line),
												children: "Recalc"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "danger",
												onClick: () => removeLine(line.employeeId),
												children: "Remove"
											})] })
										})
									})
								]
							}, line.employeeId);
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t-2 border-border font-semibold text-fg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2.5 pr-3",
									colSpan: 5,
									children: "Totals"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2.5 pr-3",
									children: ["S$", fmt(totals.cpfEmployee)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2.5 pr-3",
									children: ["S$", fmt(totals.cpfEmployer)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2.5 pr-3",
									children: ["S$", fmt(totals.sdl)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2.5 pr-3",
									children: ["S$", fmt(totals.fund)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-2.5 pr-3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2.5 pr-3 text-primary",
									children: ["S$", fmt(totals.net)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {})
							]
						}) })
					]
				})
			}) })] }),
			lines.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex flex-wrap items-center justify-between gap-4 pt-5 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-x-6 gap-y-1 text-fg-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total gross: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "text-fg",
							children: ["S$", fmt(totals.gross)]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total employer cost: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "text-fg",
							children: ["S$", fmt(totals.cost)]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total net pay out: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "text-fg",
							children: ["S$", fmt(totals.net)]
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: finalized ? "secondary" : "primary",
					onClick: () => setRunStatus(month, finalized ? "draft" : "finalized"),
					children: finalized ? "Reopen for editing" : "Finalize this run"
				})]
			}) })
		]
	}) });
}
function Cell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
		className: "py-2 pr-3",
		children
	});
}
function NumInput({ value, onChange, disabled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		type: "number",
		step: "0.01",
		className: "w-24",
		value: Number.isFinite(value) ? value : 0,
		disabled,
		onChange: (e) => onChange(Number(e.target.value))
	});
}
//#endregion
export { PayrollPage as component };
