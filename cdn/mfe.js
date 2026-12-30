// packages/ui/mfe.ts
function e(e, t = "1.0.0") {
	if (!/^1\.\d+\.\d+$/.test(t)) throw RangeError("Unsupported theme contract");
	let n = (e) => {
		if (!["light", "dark"].includes(e.theme) || !["ltr", "rtl"].includes(e.dir)) throw RangeError("Invalid appearance");
		return Object.freeze({
			theme: e.theme,
			dir: e.dir,
			locale: new Intl.Locale(e.locale).toString()
		});
	}, r = n(e), i = /* @__PURE__ */ new Set();
	return Object.freeze({
		version: t,
		get size() {
			return i.size;
		},
		snapshot: () => r,
		subscribe(e) {
			return i.add(e), () => {
				i.delete(e);
			};
		},
		update(e) {
			r = n({
				...r,
				...e
			});
			for (let e of [...i]) e();
		}
	});
}
function t(e, t) {
	return { activate(n) {
		if (n.signal.throwIfAborted(), !/^1\.\d+\.\d+$/.test(e.version)) throw RangeError("Unsupported theme contract");
		let r = document.createElement("div"), i = () => {
			let { theme: t, locale: n, dir: i } = e.snapshot();
			r.dataset.ttTheme = t, r.dataset.ttContract = e.version, r.lang = n, r.dir = i;
		};
		i(), n.root.append(r);
		let a = e.subscribe(i);
		return n.onDispose(() => {
			a(), r.remove();
		}), t(r, e);
	} };
}
export { e as createDesignHost, t as designApp };
