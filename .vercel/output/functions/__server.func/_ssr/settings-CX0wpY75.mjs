import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as CardDescription, i as CardContent, n as Button, o as CardHeader, r as Card, s as CardTitle, t as AppShell, u as usePayrollStore } from "./card-BQNRsnJw.mjs";
import { n as Label, t as Input } from "./input-w4ulvUms.mjs";
import { t as Switch } from "./switch-Cn8ShQnO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-CX0wpY75.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var seq = 0;
function newId(prefix) {
	seq += 1;
	return `${prefix}-${Date.now()}-${seq}`;
}
function BandEditor({ bands, onChange, idPrefix }) {
	function update(id, patch) {
		onChange(bands.map((b) => b.id === id ? {
			...b,
			...patch
		} : b));
	}
	function remove(id) {
		onChange(bands.filter((b) => b.id !== id));
	}
	function add() {
		onChange([...bands, {
			id: newId(idPrefix),
			maxWage: 0,
			amount: 0
		}]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[1fr_1fr_auto] gap-2 text-xs font-medium text-fg-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Wage up to (S$)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Contribution (S$)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
				]
			}),
			bands.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[1fr_1fr_auto] items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "number",
						step: "1",
						value: b.maxWage,
						onChange: (e) => update(b.id, { maxWage: Number(e.target.value) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "number",
						step: "0.01",
						value: b.amount,
						onChange: (e) => update(b.id, { amount: Number(e.target.value) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: () => remove(b.id),
						type: "button",
						children: "✕"
					})
				]
			}, b.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "secondary",
				type: "button",
				onClick: add,
				children: "+ Add band"
			})
		]
	});
}
function SettingsPage() {
	const mosqueName = usePayrollStore((s) => s.mosqueName);
	const setMosqueName = usePayrollStore((s) => s.setMosqueName);
	const settings = usePayrollStore((s) => s.settings);
	const updateSettings = usePayrollStore((s) => s.updateSettings);
	const resetSettingsToDefault = usePayrollStore((s) => s.resetSettingsToDefault);
	const [draft, setDraft] = import_react.useState(settings);
	const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
	function set(key, value) {
		setDraft((d) => ({
			...d,
			[key]: value
		}));
	}
	function updateAgeBand(id, patch) {
		set("cpfAgeBands", draft.cpfAgeBands.map((b) => b.id === id ? {
			...b,
			...patch
		} : b));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold text-fg",
				children: "Settings"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg-muted",
				children: "Statutory rates and thresholds — CPF, SDL and community-fund tables all change from time to time. Review and edit these against the current official tables before you run payroll for real."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-accent/50 bg-accent-subtle/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-wrap items-center justify-between gap-3 pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-3 text-sm text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: draft.ratesVerified,
							onCheckedChange: (v) => set("ratesVerified", v)
						}), "I have checked these rates against the current official CPF Board / MUIS tables"]
					}), !draft.ratesVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium text-accent-fg",
						children: "⚠ Rates unverified — figures below are placeholders"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Organisation" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "max-w-sm space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Mosque name (shown on payslips)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: mosqueName,
					onChange: (e) => setMosqueName(e.target.value),
					placeholder: "e.g. Masjid Al-Falah"
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "CPF contribution rates" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Rates apply by age as at 1 January of the pay year, up to the Ordinary Wage ceiling." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Ordinary Wage ceiling (S$/month)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: draft.cpfOwCeiling,
									onChange: (e) => set("cpfOwCeiling", Number(e.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "No CPF below (S$)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: draft.cpfLowWageFloor,
									onChange: (e) => set("cpfLowWageFloor", Number(e.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Full formula applies from (S$)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: draft.cpfFullContributionFloor,
									onChange: (e) => set("cpfFullContributionFloor", Number(e.target.value))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[560px] text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-3",
										children: "Age band"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-3",
										children: "Up to age"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-3",
										children: "Employer %"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-3",
										children: "Employee %"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: draft.cpfAgeBands.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: b.label,
											onChange: (e) => updateAgeBand(b.id, { label: e.target.value })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											className: "w-24",
											value: b.maxAge,
											onChange: (e) => updateAgeBand(b.id, { maxAge: Number(e.target.value) })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											step: "0.1",
											className: "w-24",
											value: b.employerRatePct,
											onChange: (e) => updateAgeBand(b.id, { employerRatePct: Number(e.target.value) })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 pr-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											step: "0.1",
											className: "w-24",
											value: b.employeeRatePct,
											onChange: (e) => updateAgeBand(b.id, { employeeRatePct: Number(e.target.value) })
										})
									})
								]
							}, b.id)) })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-fg-subtle",
						children: "Wages below the \"full formula\" floor use a linear approximation between $0 (employee share) at the \"no CPF\" floor and the full rate at the full-formula floor — CPF Board's actual graduated table may differ slightly. Check low-wage part-timers against the official CPF calculator."
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Skills Development Levy (SDL)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Employer-paid, applies to almost all employees regardless of citizenship." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rate (%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							step: "0.01",
							value: draft.sdlRatePct,
							onChange: (e) => set("sdlRatePct", Number(e.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Minimum (S$)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							step: "0.01",
							value: draft.sdlMinAmount,
							onChange: (e) => set("sdlMinAmount", Number(e.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Maximum (S$)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							step: "0.01",
							value: draft.sdlMaxAmount,
							onChange: (e) => set("sdlMaxAmount", Number(e.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Wage cap for max (S$)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							value: draft.sdlWageCapForMax,
							onChange: (e) => set("sdlWageCapForMax", Number(e.target.value))
						})]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundCard, {
						title: "MBMF (Mosque Building & Mendaki Fund)",
						bands: draft.mbmfBands,
						onChange: (b) => set("mbmfBands", b),
						idPrefix: "mbmf"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundCard, {
						title: "CDAC",
						bands: draft.cdacBands,
						onChange: (b) => set("cdacBands", b),
						idPrefix: "cdac"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundCard, {
						title: "SINDA",
						bands: draft.sindaBands,
						onChange: (b) => set("sindaBands", b),
						idPrefix: "sinda"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundCard, {
						title: "ECF",
						bands: draft.ecfBands,
						onChange: (b) => set("ecfBands", b),
						idPrefix: "ecf"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print sticky bottom-4 flex justify-end gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-2 px-3 py-2 shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => {
							if (confirm("Reset all statutory settings to the built-in defaults? Your edits will be lost.")) {
								resetSettingsToDefault();
								setDraft(usePayrollStore.getState().settings);
							}
						},
						children: "Reset to defaults"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: !dirty,
						onClick: () => updateSettings(draft),
						children: "Save settings"
					})]
				})
			})
		]
	}) });
}
function FundCard({ title, bands, onChange, idPrefix }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
		className: "text-base",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Fixed contribution by monthly wage band. Employees can opt out per staff record." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BandEditor, {
		bands,
		onChange,
		idPrefix
	}) })] });
}
//#endregion
export { SettingsPage as component };
