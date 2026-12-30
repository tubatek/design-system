import { createApp as e, shallowRef as t } from "vue";
import { designApp as n } from "./mfe.js";
// packages/ui/vue-adapter.ts
function r(r, i) {
	return n(r, (n) => {
		let a = t(r.snapshot()), o = r.subscribe(() => {
			a.value = r.snapshot();
		}), s = e({ render: () => i(a.value) });
		try {
			s.mount(n);
		} catch (e) {
			throw o(), e;
		}
		return () => {
			o(), s.unmount();
		};
	});
}
export { r as vueDesignApp };
