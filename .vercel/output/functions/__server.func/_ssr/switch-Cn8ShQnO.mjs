import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as cn } from "./card-BQNRsnJw.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/@radix-ui/react-switch+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/switch-Cn8ShQnO.js
var import_jsx_runtime = require_jsx_runtime();
function Switch({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
		className: cn("relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-border-strong bg-bg-subtle transition-colors data-[state=checked]:bg-primary data-[state=checked]:border-primary disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: "block size-4 translate-x-0.5 rounded-full bg-bg-elevated shadow transition-transform data-[state=checked]:translate-x-4" })
	});
}
//#endregion
export { Switch as t };
