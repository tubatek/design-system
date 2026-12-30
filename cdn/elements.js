import { designApp as e } from "./mfe.js";
// packages/ui/elements.ts
function t(t, n, r) {
	return e(t, (e) => {
		customElements.get(n) || customElements.define(n, class extends HTMLElement {
			constructor() {
				super(), this.attachShadow({ mode: "open" });
			}
		});
		let i = document.createElement(n), a = i.shadowRoot;
		if (!a) throw Error("Expected open shadow root");
		let o = () => a.replaceChildren(r(t.snapshot()));
		o(), e.append(i);
		let s = t.subscribe(o);
		return () => {
			s(), a.replaceChildren(), i.remove();
		};
	});
}
export { t as elementDesignApp };
