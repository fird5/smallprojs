import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { d as useRouterState, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/card-BQNRsnJw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function defaultCpfAgeBands() {
	return [
		{
			id: "band-55",
			label: "55 and below",
			maxAge: 55,
			employerRatePct: 17,
			employeeRatePct: 20
		},
		{
			id: "band-60",
			label: "Above 55 to 60",
			maxAge: 60,
			employerRatePct: 15.5,
			employeeRatePct: 17
		},
		{
			id: "band-65",
			label: "Above 60 to 65",
			maxAge: 65,
			employerRatePct: 12,
			employeeRatePct: 11.5
		},
		{
			id: "band-70",
			label: "Above 65 to 70",
			maxAge: 70,
			employerRatePct: 9,
			employeeRatePct: 7.5
		},
		{
			id: "band-99",
			label: "Above 70",
			maxAge: 200,
			employerRatePct: 7.5,
			employeeRatePct: 5
		}
	];
}
function band(id, maxWage, amount) {
	return {
		id,
		maxWage,
		amount
	};
}
function placeholderCommunityBands(prefix) {
	return [
		band(`${prefix}-1`, 200, 0),
		band(`${prefix}-2`, 750, 2),
		band(`${prefix}-3`, 1500, 5),
		band(`${prefix}-4`, 3e3, 8),
		band(`${prefix}-5`, 999999, 11)
	];
}
function defaultStatutorySettings() {
	return {
		cpfOwCeiling: 6800,
		cpfAgeBands: defaultCpfAgeBands(),
		cpfLowWageFloor: 50,
		cpfFullContributionFloor: 750,
		sdlRatePct: .25,
		sdlMinAmount: 2,
		sdlMaxAmount: 11.25,
		sdlWageCapForMax: 4500,
		mbmfBands: placeholderCommunityBands("mbmf"),
		cdacBands: placeholderCommunityBands("cdac"),
		sindaBands: placeholderCommunityBands("sinda"),
		ecfBands: placeholderCommunityBands("ecf"),
		ratesVerified: false,
		ratesVerifiedNote: ""
	};
}
function uid() {
	return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}
function nowIso() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
function emptyEmployee(employmentType) {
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
		updatedAt: ts
	};
}
var usePayrollStore = create()(persist((set, get) => ({
	mosqueName: "",
	employees: [],
	runs: {},
	settings: defaultStatutorySettings(),
	setMosqueName: (name) => set({ mosqueName: name }),
	upsertEmployee: (employee) => set((state) => {
		const exists = state.employees.some((e) => e.id === employee.id);
		const updated = {
			...employee,
			updatedAt: nowIso()
		};
		return { employees: exists ? state.employees.map((e) => e.id === employee.id ? updated : e) : [...state.employees, updated] };
	}),
	removeEmployee: (id) => set((state) => ({ employees: state.employees.filter((e) => e.id !== id) })),
	setEmployeeActive: (id, active) => set((state) => ({ employees: state.employees.map((e) => e.id === id ? {
		...e,
		active,
		updatedAt: nowIso()
	} : e) })),
	ensureRun: (month) => {
		const existing = get().runs[month];
		if (existing) return existing;
		const run = {
			month,
			status: "draft",
			lines: [],
			createdAt: nowIso(),
			updatedAt: nowIso()
		};
		set((state) => ({ runs: {
			...state.runs,
			[month]: run
		} }));
		return run;
	},
	setLine: (month, line) => set((state) => {
		const run = state.runs[month] ?? {
			month,
			status: "draft",
			lines: [],
			createdAt: nowIso(),
			updatedAt: nowIso()
		};
		const lines = run.lines.some((l) => l.employeeId === line.employeeId) ? run.lines.map((l) => l.employeeId === line.employeeId ? line : l) : [...run.lines, line];
		return { runs: {
			...state.runs,
			[month]: {
				...run,
				lines,
				updatedAt: nowIso()
			}
		} };
	}),
	setLines: (month, lines) => set((state) => {
		const run = state.runs[month] ?? {
			month,
			status: "draft",
			lines: [],
			createdAt: nowIso(),
			updatedAt: nowIso()
		};
		return { runs: {
			...state.runs,
			[month]: {
				...run,
				lines,
				updatedAt: nowIso()
			}
		} };
	}),
	setRunStatus: (month, status) => set((state) => {
		const run = state.runs[month];
		if (!run) return state;
		return { runs: {
			...state.runs,
			[month]: {
				...run,
				status,
				updatedAt: nowIso()
			}
		} };
	}),
	updateSettings: (settings) => set({ settings }),
	resetSettingsToDefault: () => set({ settings: defaultStatutorySettings() })
}), { name: "mosque-payroll-sg" }));
var NAV = [
	{
		to: "/",
		label: "Dashboard"
	},
	{
		to: "/employees",
		label: "Employees"
	},
	{
		to: "/payroll",
		label: "Payroll Run"
	},
	{
		to: "/payslips",
		label: "Payslips & Export"
	},
	{
		to: "/settings",
		label: "Settings"
	}
];
function AppShell({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const mosqueName = usePayrollStore((s) => s.mosqueName);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "no-print sticky top-0 z-10 border-b border-border bg-bg-elevated/95 backdrop-blur",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-9 items-center justify-center rounded-lg bg-primary text-primary-fg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarCrescentIcon, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-base font-semibold text-fg",
							children: mosqueName || "Mosque Payroll"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-fg-muted",
							children: "Singapore payroll & CPF workbook"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "-mx-1 flex flex-wrap gap-1",
					children: NAV.map((item) => {
						const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: cn("rounded-md px-3 py-1.5 text-sm font-medium transition-colors", active ? "bg-primary text-primary-fg" : "text-fg-muted hover:bg-bg-subtle hover:text-fg"),
							children: item.label
						}, item.to);
					})
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "mx-auto max-w-6xl px-4 py-6",
			children
		})]
	});
}
function StarCrescentIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className,
		fill: "none",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M14.5 3.5a8 8 0 1 0 6 12.9A9.5 9.5 0 0 1 14.5 3.5Z",
			fill: "currentColor"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "m19.2 4.4.55 1.62 1.62.55-1.62.55-.55 1.62-.55-1.62-1.62-.55 1.62-.55.55-1.62Z",
			fill: "currentColor"
		})]
	});
}
var variantClasses = {
	primary: "bg-primary text-primary-fg hover:bg-primary/90",
	secondary: "bg-bg-elevated text-fg border border-border-strong hover:bg-bg-subtle",
	ghost: "text-fg-muted hover:bg-bg-subtle hover:text-fg",
	danger: "bg-danger-subtle text-danger hover:bg-danger hover:text-white"
};
var sizeClasses = {
	sm: "h-8 px-3 text-sm rounded-md",
	md: "h-10 px-4 text-sm rounded-lg"
};
var Button = import_react.forwardRef(({ className, variant = "primary", size = "md", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
	ref,
	className: cn("inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap", variantClasses[variant], sizeClasses[size], className),
	...props
}));
Button.displayName = "Button";
function Card({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("rounded-xl border border-border bg-bg-elevated shadow-sm", className),
		...props
	});
}
function CardHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("px-5 pt-5 pb-3", className),
		...props
	});
}
function CardTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: cn("font-display text-lg font-semibold text-fg", className),
		...props
	});
}
function CardDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: cn("text-sm text-fg-muted", className),
		...props
	});
}
function CardContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("px-5 pb-5", className),
		...props
	});
}
//#endregion
export { CardDescription as a, cn as c, CardContent as i, emptyEmployee as l, Button as n, CardHeader as o, Card as r, CardTitle as s, AppShell as t, usePayrollStore as u };
