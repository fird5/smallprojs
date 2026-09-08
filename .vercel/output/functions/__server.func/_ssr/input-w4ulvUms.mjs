import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as cn } from "./card-BQNRsnJw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/input-w4ulvUms.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Input = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	ref,
	className: cn("h-9 w-full rounded-md border border-border-strong bg-bg-elevated px-3 text-sm text-fg placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50", className),
	...props
}));
Input.displayName = "Input";
var Select = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
	ref,
	className: cn("h-9 w-full rounded-md border border-border-strong bg-bg-elevated px-2.5 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50", className),
	...props,
	children
}));
Select.displayName = "Select";
var Label = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
	className: cn("text-xs font-medium text-fg-muted", className),
	...props
});
//#endregion
export { Label as n, Select as r, Input as t };
