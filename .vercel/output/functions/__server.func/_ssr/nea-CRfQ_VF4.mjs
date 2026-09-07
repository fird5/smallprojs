import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { r as REGIONS } from "./psi-BT_zeHdm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/nea-CRfQ_VF4.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function pick(readings, key, region) {
	const value = readings[key]?.[region];
	return typeof value === "number" ? value : null;
}
async function fetchJson(url) {
	const response = await fetch(url, { headers: { accept: "application/json" } });
	if (!response.ok) throw new Error(`NEA request failed (${response.status})`);
	return await response.json();
}
var getAirSnapshot_createServerFn_handler = createServerRpc({
	id: "0993f2c162df31524fabf363f9daa39bc93d839a10d5143295d05681cfd0bab6",
	name: "getAirSnapshot",
	filename: "src/lib/nea.ts"
}, (opts) => getAirSnapshot.__executeServer(opts));
var getAirSnapshot = createServerFn({ method: "GET" }).handler(getAirSnapshot_createServerFn_handler, async () => {
	const [psi, pm25, weather] = await Promise.all([
		fetchJson("https://api.data.gov.sg/v1/environment/psi"),
		fetchJson("https://api.data.gov.sg/v1/environment/pm25"),
		fetchJson("https://api.data.gov.sg/v1/environment/2-hour-weather-forecast")
	]);
	const item = psi.items[0];
	if (!item) throw new Error("PSI feed is empty");
	const hourly = pm25.items[0]?.readings.pm25_one_hourly ?? {};
	const regions = {};
	for (const region of REGIONS) regions[region] = {
		region,
		psi24: pick(item.readings, "psi_twenty_four_hourly", region) ?? 0,
		pm25Hourly: hourly[region] ?? null,
		pm25Daily: pick(item.readings, "pm25_twenty_four_hourly", region),
		pm10Daily: pick(item.readings, "pm10_twenty_four_hourly", region),
		o3: pick(item.readings, "o3_eight_hour_max", region),
		co: pick(item.readings, "co_eight_hour_max", region),
		so2: pick(item.readings, "so2_twenty_four_hourly", region),
		no2: pick(item.readings, "no2_one_hour_max", region)
	};
	const weatherItem = weather.items[0];
	const meta = new Map((weather.area_metadata ?? []).map((area) => [area.name, {
		latitude: area.label_location.latitude,
		longitude: area.label_location.longitude
	}]));
	const areas = (weatherItem?.forecasts ?? []).flatMap((forecast) => {
		const loc = meta.get(forecast.area);
		if (!loc) return [];
		return [{
			area: forecast.area,
			forecast: forecast.forecast,
			...loc
		}];
	});
	return {
		timestamp: item.timestamp,
		updatedAt: item.update_timestamp,
		regions,
		weather: areas,
		weatherValidUntil: weatherItem?.valid_period?.end ?? null,
		sourceStatus: psi.api_info?.status ?? "unknown"
	};
});
//#endregion
export { getAirSnapshot_createServerFn_handler };
