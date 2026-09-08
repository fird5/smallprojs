import "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as cn } from "./card-BQNRsnJw.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var toneClasses = {
	primary: "bg-primary-subtle text-primary",
	accent: "bg-accent-subtle text-accent-fg",
	muted: "bg-bg-subtle text-fg-muted",
	danger: "bg-danger-subtle text-danger",
	good: "bg-primary-subtle text-good"
};
function Badge({ tone = "muted", className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", toneClasses[tone], className),
		...props
	});
}
//#endregion
export { Badge as t };
