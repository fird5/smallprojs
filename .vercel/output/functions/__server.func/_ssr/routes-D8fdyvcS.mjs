import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as CardDescription, i as CardContent, n as Button, o as CardHeader, r as Card, s as CardTitle, t as AppShell, u as usePayrollStore } from "./card-BQNRsnJw.mjs";
import { t as Badge } from "./badge-BhCGX2Ji.mjs";
import { i as netPay, n as employerCost } from "./calc-DPBY_CJu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D8fdyvcS.js
var import_jsx_runtime = require_jsx_runtime();
function fmt(n) {
	return n.toLocaleString("en-SG", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
}
function currentMonth() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function Dashboard() {
	const employees = usePayrollStore((s) => s.employees);
	const runs = usePayrollStore((s) => s.runs);
	const settings = usePayrollStore((s) => s.settings);
	const active = employees.filter((e) => e.active);
	const fullTime = active.filter((e) => e.employmentType === "full-time");
	const partTime = active.filter((e) => e.employmentType === "part-time");
	const month = currentMonth();
	const run = runs[month];
	const lines = run?.lines ?? [];
	const monthNet = lines.reduce((sum, l) => sum + netPay(l), 0);
	const monthCost = lines.reduce((sum, l) => sum + employerCost(l), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold text-fg",
				children: "Assalamualaikum 👋"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg-muted",
				children: "Here's this month's payroll at a glance."
			})] }),
			!settings.ratesVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-accent/50 bg-accent-subtle/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-wrap items-center justify-between gap-3 pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg",
						children: "Statutory rates haven't been marked as verified yet — the CPF, SDL and fund tables shipped with placeholder figures."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/settings",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							children: "Review settings"
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Full-time staff",
						value: String(fullTime.length),
						hint: "of 5 planned"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Part-time staff",
						value: String(partTime.length),
						hint: "10–15 typical"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: `${month} net pay`,
						value: `S$${fmt(monthNet)}`,
						hint: run ? run.status : "no run yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: `${month} employer cost`,
						value: `S$${fmt(monthCost)}`,
						hint: "incl. CPF employer + SDL"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
						to: "/employees",
						title: "Manage staff",
						desc: "Add or edit full-time and part-time employees."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
						to: "/payroll",
						title: "Run payroll",
						desc: "Generate and review this month's pay lines."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
						to: "/payslips",
						title: "Payslips & export",
						desc: "Print payslips or export for CPF submission."
					})
				]
			}),
			employees.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Get started" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "You haven't added any staff yet." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/employees",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { children: "Add your first staff member" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						children: "Check statutory settings"
					})
				})]
			})] })
		]
	}) });
}
function StatCard({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "pt-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs font-medium uppercase tracking-wide text-fg-subtle",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 font-display text-2xl font-semibold text-fg",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				tone: "muted",
				className: "mt-2",
				children: hint
			})
		]
	}) });
}
function QuickLink({ to, title, desc }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: "block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "h-full transition-shadow hover:shadow-md",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-semibold text-fg",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 text-sm text-fg-muted",
					children: desc
				})]
			})
		})
	});
}
//#endregion
export { Dashboard as component };
