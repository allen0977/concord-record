import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/json-ld-N4HxH_XA.js
var import_jsx_runtime = require_jsx_runtime();
function JsonLd({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: JSON.stringify(data).replaceAll("<", "\\u003c") }
	});
}
//#endregion
export { JsonLd as t };
