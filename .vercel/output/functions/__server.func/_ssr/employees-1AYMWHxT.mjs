import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as CardDescription, i as CardContent, l as emptyEmployee, n as Button, o as CardHeader, r as Card, s as CardTitle, t as AppShell, u as usePayrollStore } from "./card-BQNRsnJw.mjs";
import { n as Label, r as Select, t as Input } from "./input-w4ulvUms.mjs";
import { t as Switch } from "./switch-Cn8ShQnO.mjs";
import { t as Badge } from "./badge-BhCGX2Ji.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employees-1AYMWHxT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EmployeeForm({ employee, onSave, onCancel }) {
	const [draft, setDraft] = import_react.useState(employee);
	function set(key, value) {
		setDraft((d) => ({
			...d,
			[key]: value
		}));
	}
	function submit(e) {
		e.preventDefault();
		if (!draft.name.trim()) return;
		onSave(draft);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Full name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: draft.name,
							onChange: (e) => set("name", e.target.value),
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "NRIC / FIN",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: draft.nric,
							onChange: (e) => set("nric", e.target.value.toUpperCase()),
							placeholder: "S1234567A"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Role / designation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: draft.role,
							onChange: (e) => set("role", e.target.value),
							placeholder: "e.g. Imam, Admin Executive"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Date of birth",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: draft.dateOfBirth,
							onChange: (e) => set("dateOfBirth", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Employment type",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: draft.employmentType,
							onChange: (e) => {
								const type = e.target.value;
								set("employmentType", type);
								if (type === "full-time") set("salaryBasis", "monthly");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "full-time",
								children: "Full-time"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "part-time",
								children: "Part-time"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Citizenship",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: draft.citizenship,
							onChange: (e) => set("citizenship", e.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "citizen",
									children: "Singapore Citizen"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "pr",
									children: "Permanent Resident"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "other",
									children: "Other / Work Pass"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-border bg-bg-subtle/50 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mb-3 text-sm font-semibold text-fg",
					children: "Pay basis"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Salary basis",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: draft.salaryBasis,
							onChange: (e) => set("salaryBasis", e.target.value),
							disabled: draft.employmentType === "full-time",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "monthly",
								children: "Monthly salary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "hourly",
								children: "Hourly rate"
							})]
						})
					}), draft.salaryBasis === "monthly" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Monthly salary (S$)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							step: "0.01",
							value: draft.monthlySalary || "",
							onChange: (e) => set("monthlySalary", Number(e.target.value))
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Hourly rate (S$)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							step: "0.01",
							value: draft.hourlyRate || "",
							onChange: (e) => set("hourlyRate", Number(e.target.value))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Typical hours / month",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: 0,
							step: "1",
							value: draft.defaultMonthlyHours || "",
							onChange: (e) => set("defaultMonthlyHours", Number(e.target.value))
						})
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-border bg-bg-subtle/50 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mb-3 text-sm font-semibold text-fg",
					children: "Statutory contributions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm",
							children: ["CPF contributions", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-fg-muted",
								children: draft.citizenship === "other" ? "Not applicable — only citizens and PRs contribute to CPF." : "Auto-calculated using the rates in Settings; you can still override amounts per pay run."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: draft.cpfEnabled && draft.citizenship !== "other",
							onCheckedChange: (v) => set("cpfEnabled", v),
							disabled: draft.citizenship === "other"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Community fund (optional)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.communityFund,
								onChange: (e) => set("communityFund", e.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "none",
										children: "None"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "mbmf",
										children: "MBMF (Mosque Building & Mendaki Fund)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "cdac",
										children: "CDAC"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "sinda",
										children: "SINDA"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ecf",
										children: "ECF"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-end justify-between gap-3 pb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-fg-muted",
								children: "Employee has opted out"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: draft.communityFundOptOut,
								onCheckedChange: (v) => set("communityFundOptOut", v),
								disabled: draft.communityFund === "none"
							})]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Bank name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: draft.bankName,
						onChange: (e) => set("bankName", e.target.value)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Bank account no.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: draft.bankAccount,
						onChange: (e) => set("bankAccount", e.target.value)
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Notes",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: draft.notes,
					onChange: (e) => set("notes", e.target.value),
					placeholder: "Optional"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					onClick: onCancel,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "Save staff record"
				})]
			})
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), children]
	});
}
function EmployeesPage() {
	const employees = usePayrollStore((s) => s.employees);
	const upsertEmployee = usePayrollStore((s) => s.upsertEmployee);
	const removeEmployee = usePayrollStore((s) => s.removeEmployee);
	const setEmployeeActive = usePayrollStore((s) => s.setEmployeeActive);
	const [editing, setEditing] = import_react.useState(null);
	const fullTime = employees.filter((e) => e.employmentType === "full-time");
	const partTime = employees.filter((e) => e.employmentType === "part-time");
	function startNew(type) {
		setEditing(emptyEmployee(type));
	}
	function save(e) {
		upsertEmployee(e);
		setEditing(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold text-fg",
					children: "Staff"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-fg-muted",
					children: "Full-time and part-time employees, with CPF and contribution settings."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => startNew("part-time"),
						children: "+ Part-time staff"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => startNew("full-time"),
						children: "+ Full-time staff"
					})]
				})]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: employees.some((e) => e.id === editing.id) ? "Edit staff record" : "New staff record" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Fields marked optional can be left blank and filled in later." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeForm, {
				employee: editing,
				onSave: save,
				onCancel: () => setEditing(null)
			}) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffSection, {
				title: "Full-time staff",
				hint: "Monthly salaried, typically CPF-contributing.",
				list: fullTime,
				onEdit: setEditing,
				onRemove: removeEmployee,
				onToggleActive: setEmployeeActive
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffSection, {
				title: "Part-time staff",
				hint: "Hourly or monthly, CPF optional per person.",
				list: partTime,
				onEdit: setEditing,
				onRemove: removeEmployee,
				onToggleActive: setEmployeeActive
			})
		]
	}) });
}
function StaffSection({ title, hint, list, onEdit, onRemove, onToggleActive }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, { children: [
		title,
		" ",
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "ml-1 text-sm font-normal text-fg-muted",
			children: [
				"(",
				list.length,
				")"
			]
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: hint })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-6 text-center text-sm text-fg-subtle",
		children: "No staff added yet."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[640px] text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3",
						children: "Name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3",
						children: "Role"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3",
						children: "Pay"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3",
						children: "CPF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3",
						children: "Fund"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3",
						children: "Status"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "py-2 pr-3 text-right",
						children: "Actions"
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: list.map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-b border-border/60 last:border-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2.5 pr-3 font-medium text-fg",
						children: emp.name || "Unnamed"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2.5 pr-3 text-fg-muted",
						children: emp.role || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2.5 pr-3 text-fg-muted",
						children: emp.salaryBasis === "monthly" ? `S$${emp.monthlySalary.toLocaleString()}/mo` : `S$${emp.hourlyRate}/hr`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2.5 pr-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: emp.cpfEnabled ? "good" : "muted",
							children: emp.cpfEnabled ? "Yes" : "No"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "py-2.5 pr-3 text-fg-muted",
						children: [emp.communityFund === "none" ? "—" : emp.communityFund.toUpperCase(), emp.communityFund !== "none" && emp.communityFundOptOut ? " (opted out)" : ""]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2.5 pr-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: emp.active ? "primary" : "muted",
							children: emp.active ? "Active" : "Inactive"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-2.5 pr-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => onEdit(emp),
									children: "Edit"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => onToggleActive(emp.id, !emp.active),
									children: emp.active ? "Deactivate" : "Activate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "danger",
									onClick: () => {
										if (confirm(`Remove ${emp.name || "this staff record"}? This cannot be undone.`)) onRemove(emp.id);
									},
									children: "Delete"
								})
							]
						})
					})
				]
			}, emp.id)) })]
		})
	}) })] });
}
//#endregion
export { EmployeesPage as component };
