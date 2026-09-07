import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as REGION_LABEL, c as formatSgt, d as nearestWeather, f as psiScalePercent, i as REGION_HINT, l as inSingapore, n as BAND_UTILS, o as bandForPsi, r as REGIONS, s as defaultWeatherForRegion, t as BAND_COPY, u as nearestRegion } from "./psi-BT_zeHdm.mjs";
import { a as RefreshCw, c as House, i as Shield, l as Crosshair, n as Users, o as MapPin, s as LoaderCircle, t as X, u as Check } from "../_libs/lucide-react.mjs";
import { n as Route, r as getAirSnapshot } from "./router-Ktr-FuPZ.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B7u4fHow.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PuffCharacter({ band, className }) {
	const [waving, setWaving] = (0, import_react.useState)(false);
	const motion = band === "good" ? "puff-hop" : band === "moderate" ? "puff-float" : band === "unhealthy" ? "puff-wobble" : band === "very-unhealthy" ? "puff-slump" : "puff-hide";
	const mouth = mouthPath(band);
	const showMask = band === "unhealthy" || band === "very-unhealthy" || band === "hazardous";
	const showDome = band === "hazardous";
	const tired = band === "very-unhealthy" || band === "hazardous";
	function wave() {
		if (waving) return;
		setWaving(true);
		window.setTimeout(() => setWaving(false), 1400);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className,
		onClick: wave,
		"aria-label": "Puff waves if you tap",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 280 240",
			className: `h-full w-full ${motion}`,
			children: [
				band === "good" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}) : null,
				showDome ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "140",
					cy: "138",
					rx: "96",
					ry: "88",
					fill: "color-mix(in oklab, var(--color-fg) 6%, white)",
					stroke: "color-mix(in oklab, var(--color-fg) 18%, transparent)",
					strokeWidth: "2"
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						cx: "140",
						cy: "196",
						rx: "54",
						ry: "10",
						fill: "color-mix(in oklab, var(--color-fg) 10%, transparent)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudBody, { band }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "puff-arm-l",
						d: "M78 148 C58 158 52 176 62 184",
						fill: "none",
						stroke: bodyStroke(band),
						strokeWidth: "10",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: waving || band === "good" ? "puff-arm-r wave" : "puff-arm-r",
						d: "M202 148 C222 156 232 168 228 182",
						fill: "none",
						stroke: bodyStroke(band),
						strokeWidth: "10",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: "puff-glance",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
							className: "puff-blink",
							style: { transformOrigin: "118px 118px" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
								cx: 118,
								cy: 118,
								tired
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
							className: "puff-blink",
							style: {
								transformOrigin: "162px 118px",
								animationDelay: "80ms"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
								cx: 162,
								cy: 118,
								tired
							})
						})]
					}),
					band !== "hazardous" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						className: "puff-cheeks",
						cx: "102",
						cy: "132",
						rx: "10",
						ry: "6",
						fill: "#e8a39a"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						className: "puff-cheeks",
						cx: "178",
						cy: "132",
						rx: "10",
						ry: "6",
						fill: "#e8a39a"
					})] }) : null,
					showMask ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: "puff-mask-bob",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "108",
								y: "136",
								width: "64",
								height: "28",
								rx: "12",
								fill: "#f7f4ee",
								stroke: "#2f6f6a",
								strokeWidth: "2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M108 148 H84",
								stroke: "#2f6f6a",
								strokeWidth: "2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M172 148 H196",
								stroke: "#2f6f6a",
								strokeWidth: "2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M120 146 H160",
								stroke: "#c9c3b8",
								strokeWidth: "1.5"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M120 153 H160",
								stroke: "#c9c3b8",
								strokeWidth: "1.5"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: mouth,
						fill: "none",
						stroke: "var(--color-fg)",
						strokeWidth: "3.2",
						strokeLinecap: "round"
					}),
					band === "moderate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M188 92 c8 -16 22 -16 22 2",
						fill: "none",
						stroke: "var(--color-fg-subtle)",
						strokeWidth: "2",
						strokeLinecap: "round"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						className: "puff-sneeze",
						cx: "198",
						cy: "108",
						r: "7",
						fill: "#f3ead8",
						stroke: "var(--color-fg-subtle)",
						strokeWidth: "1"
					})] }) : null,
					band === "unhealthy" || band === "very-unhealthy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "puff-sweat",
						d: "M198 86 q3 10 0 16",
						fill: "none",
						stroke: "#7aa0b0",
						strokeWidth: "2.4",
						strokeLinecap: "round"
					}) : null
				] })
			]
		})
	});
}
function bodyStroke(band) {
	if (band === "good") return "#e8e4da";
	if (band === "moderate") return "#e0d3bc";
	if (band === "unhealthy") return "#d4c0b4";
	if (band === "very-unhealthy") return "#cbb6be";
	return "#bba8af";
}
function CloudBody({ band }) {
	const fill = band === "good" ? "#fbfaf6" : band === "moderate" ? "#f3ead8" : band === "unhealthy" ? "#e6d3c6" : band === "very-unhealthy" ? "#d8c4cc" : "#c9b8bf";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "92",
			cy: "128",
			r: "38",
			fill
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "188",
			cy: "128",
			r: "38",
			fill
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "118",
			cy: "96",
			r: "34",
			fill
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "162",
			cy: "94",
			r: "36",
			fill
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "140",
			cy: "136",
			r: "48",
			fill
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
			cx: "140",
			cy: "150",
			rx: "70",
			ry: "42",
			fill
		})
	] });
}
function Eye({ cx, cy, tired }) {
	if (tired) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d: `M${cx - 8} ${cy} Q ${cx} ${cy + 5} ${cx + 8} ${cy}`,
		fill: "none",
		stroke: "var(--color-fg)",
		strokeWidth: "3",
		strokeLinecap: "round"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx,
		cy,
		r: "7.5",
		fill: "var(--color-fg)"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: cx + 2.4,
		cy: cy - 2.2,
		r: "2.2",
		fill: "#fbfaf6"
	})] });
}
function mouthPath(band) {
	if (band === "good") return "M122 146 Q140 166 158 146";
	if (band === "moderate") return "M124 150 Q140 158 156 150";
	if (band === "unhealthy") return "M126 156 Q140 150 154 156";
	if (band === "very-unhealthy") return "M128 158 Q140 152 152 160";
	return "M130 158 Q140 154 150 158";
}
function Sparkles() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		className: "puff-spark",
		stroke: "var(--color-accent)",
		fill: "none",
		strokeWidth: "2",
		strokeLinecap: "round",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M46 78 v12 M40 84 h12" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M226 70 v10 M221 75 h10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M232 150 v8 M228 154 h8" })
		]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var STORAGE_KEY = "puff-region";
function AirApp({ initial }) {
	const [data, setData] = (0, import_react.useState)(initial);
	const [error, setError] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(!initial);
	const [region, setRegion] = (0, import_react.useState)("central");
	const [loc, setLoc] = (0, import_react.useState)({ status: "idle" });
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved && REGIONS.includes(saved)) setRegion(saved);
	}, []);
	(0, import_react.useEffect)(() => {
		window.localStorage.setItem(STORAGE_KEY, region);
	}, [region]);
	async function load() {
		setLoading(true);
		setError(null);
		try {
			const next = await getAirSnapshot();
			setData(next);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not load PSI.");
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		load();
		const id = window.setInterval(() => void load(), 9e5);
		return () => window.clearInterval(id);
	}, []);
	function useLocation() {
		if (!navigator.geolocation) {
			setLoc({ status: "denied" });
			return;
		}
		setLoc({ status: "asking" });
		navigator.geolocation.getCurrentPosition((pos) => {
			const lat = pos.coords.latitude;
			const lng = pos.coords.longitude;
			if (!inSingapore(lat, lng)) {
				setLoc({ status: "away" });
				return;
			}
			setLoc({
				status: "ok",
				lat,
				lng
			});
			setRegion(nearestRegion(lat, lng));
		}, () => setLoc({ status: "denied" }), {
			enableHighAccuracy: false,
			timeout: 8e3,
			maximumAge: 3e5
		});
	}
	const reading = data?.regions[region];
	const psi = reading?.psi24 ?? 0;
	const band = bandForPsi(psi);
	const copy = BAND_COPY[band];
	const weather = (0, import_react.useMemo)(() => {
		if (!data) return null;
		if (loc.status === "ok") return nearestWeather(loc.lat, loc.lng, data.weather);
		return defaultWeatherForRegion(region, data.weather);
	}, [
		data,
		loc,
		region
	]);
	async function copyReading() {
		if (!reading) return;
		const text = `Puff · ${REGION_LABEL[region]} 24-hr PSI ${reading.psi24} (${copy.label})${reading.pm25Hourly != null ? ` · 1-hr PM2.5 ${reading.pm25Hourly} µg/m³` : ""}`;
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("puff-scene min-h-dvh", `band-${band}`),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 pb-16 pt-6 sm:px-6 sm:pt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-[0.18em] text-fg-subtle uppercase",
						children: "Singapore air"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl leading-none tracking-tight text-fg sm:text-5xl",
						children: "Puff"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://x.com/firsalim",
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-bg-elevated px-3 text-sm font-medium text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XLogo, {}), "Follow me on X"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void load(),
							className: "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg-elevated text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
							"aria-label": "Refresh readings",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("size-4", loading && "animate-spin") })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid items-center gap-2 sm:grid-cols-[1fr_1.1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PuffCharacter, {
						band,
						className: "mx-auto h-56 w-56 sm:h-64 sm:w-64"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center sm:text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl leading-tight text-fg sm:text-3xl",
							children: copy.headline
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base leading-relaxed text-fg-muted",
							children: copy.quip
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6",
					children: [
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-unhealthy",
							children: [error, " Try refresh."]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium tracking-wide text-fg-subtle uppercase",
								children: ["24-hour PSI · ", REGION_LABEL[region]]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-baseline gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-6xl leading-none tabular-nums tracking-tight text-fg sm:text-7xl",
									children: loading && !data ? "—" : psi
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("rounded-full px-3 py-1 text-sm font-medium", band === "good" && "bg-good/12 text-good", band === "moderate" && "bg-moderate/12 text-moderate", band === "unhealthy" && "bg-unhealthy/12 text-unhealthy", band === "very-unhealthy" && "bg-very-unhealthy/12 text-very-unhealthy", band === "hazardous" && "bg-hazardous/12 text-hazardous"),
									children: copy.label
								})]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm text-fg-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"1-hr PM2.5",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-fg tabular-nums",
										children: reading?.pm25Hourly ?? "—"
									}),
									" ",
									"µg/m³"
								] }), data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-fg-subtle",
									children: ["Updated ", formatSgt(data.updatedAt)]
								}) : null]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-prose text-sm leading-relaxed text-fg-muted",
							children: copy.advice
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative h-2 overflow-hidden rounded-full bg-bg-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-0 w-1/5 bg-good/70" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-1/5 w-1/5 bg-moderate/70" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-2/5 w-1/5 bg-unhealthy/70" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-3/5 w-1/5 bg-very-unhealthy/70" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-4/5 w-1/5 bg-hazardous/70" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg-elevated bg-fg",
										style: { left: `${psiScalePercent(psi)}%` }
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex justify-between text-xs text-fg-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "50" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "200" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "300+" })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "PM2.5 24h",
									value: reading?.pm25Daily,
									unit: "µg/m³"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "PM10 24h",
									value: reading?.pm10Daily,
									unit: "µg/m³"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "O₃ 8h max",
									value: reading?.o3,
									unit: "µg/m³"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "NO₂ 1h max",
									value: reading?.no2,
									unit: "µg/m³"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-medium text-fg",
								children: "Your region"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: useLocation,
								className: "inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-bg-elevated px-3 text-sm font-medium text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
								children: [loc.status === "asking" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "size-4" }), "Use my location"]
							})]
						}),
						loc.status === "denied" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg-muted",
							children: "Location blocked here. Pick a region instead."
						}) : null,
						loc.status === "away" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg-muted",
							children: "That pin is outside Singapore. Pick the region you care about."
						}) : null,
						loc.status === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "inline-flex items-center gap-1.5 text-sm text-fg-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
								"Mapped to ",
								REGION_LABEL[region],
								" from your coordinates."
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 sm:grid-cols-5",
							children: REGIONS.map((id) => {
								const value = data?.regions[id].psi24;
								const active = id === region;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setRegion(id),
									className: cn("min-h-14 rounded-xl border px-3 py-2 text-left transition-transform duration-150 ease-out active:scale-[0.96]", active ? "border-fg bg-fg text-bg" : "border-border bg-bg-elevated text-fg"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-medium",
										children: REGION_LABEL[id]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("text-xs tabular-nums", active ? "text-bg/70" : "text-fg-subtle"),
										children: value ?? "—"
									})]
								}, id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg-subtle",
							children: REGION_HINT[region]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-3 lg:grid-cols-[1.05fr_0.95fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-bg-elevated p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium text-fg",
							children: "Should you…"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-col gap-3",
							children: copy.activities.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("mt-0.5 inline-flex size-5 items-center justify-center rounded-full", item.ok ? "bg-good/15 text-good" : "bg-unhealthy/12 text-unhealthy"),
									children: item.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium text-fg",
									children: item.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-fg-muted",
									children: item.note
								})] })]
							}, item.label))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3",
						children: [BAND_UTILS[band].map((slot, index) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
								className: "rounded-2xl border border-border bg-bg-elevated p-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-bg-subtle text-fg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(index === 0 ? Shield : index === 1 ? House : Users, { className: "size-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-medium tracking-wide text-fg-subtle uppercase",
												children: slot.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-xl leading-tight text-fg",
												children: slot.verdict
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-sm leading-relaxed text-fg-muted",
												children: slot.detail
											})
										]
									})]
								})
							}, slot.title);
						}), weather ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "px-1 text-xs text-fg-subtle",
							children: [
								weather.area,
								": ",
								weather.forecast,
								data?.weatherValidUntil ? ` · until ${formatSgt(data.weatherValidUntil)}` : ""
							]
						}) : null]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void copyReading(),
						className: "inline-flex h-11 items-center rounded-xl bg-accent px-4 text-sm font-medium text-accent-fg transition-transform duration-150 ease-out active:scale-[0.96]",
						children: copied ? "Copied" : "Copy this reading"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-fg-subtle",
						children: "Official NEA readings via data.gov.sg. PSI is the 24-hour index."
					})]
				})
			]
		})
	});
}
function XLogo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "size-3.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M18.244 2H21.5l-7.5 8.57L22.5 22h-6.59l-5.16-6.74L5.2 22H1.93l8.02-9.16L1.5 2h6.76l4.66 6.17L18.244 2Zm-1.16 18.02h1.8L6.99 3.87H5.06l12.02 16.15Z"
		})
	});
}
function Stat({ label, value, unit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs text-fg-subtle",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
		className: "tabular-nums text-fg",
		children: [
			value ?? "—",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-fg-subtle",
				children: unit
			})
		]
	})] });
}
function Home() {
	const initial = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AirApp, { initial });
}
//#endregion
export { Home as component };
