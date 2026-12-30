import { StrictMode as e, createElement as t, useSyncExternalStore as n } from "react";
import { createRoot as r } from "react-dom/client";
import { flushSync as i } from "react-dom";
import { designApp as a } from "./mfe.js";
// packages/ui/react.ts
function o(o, s) {
	function c() {
		let e = n(o.subscribe, o.snapshot);
		return t(s, { appearance: e });
	}
	return a(o, (n) => {
		let a = r(n);
		return i(() => a.render(t(e, null, t(c)))), () => a.unmount();
	});
}
export { o as reactDesignApp };
