import { Fragment as c, computed as l, createBlock as z, createCommentVNode as V, createElementBlock as i, createElementVNode as a, createTextVNode as o, createVNode as s, defineComponent as e, mergeModels as t, mergeProps as u, nextTick as d, normalizeClass as f, normalizeStyle as p, onBeforeUnmount as m, onErrorCaptured as h, onMounted as g, onUnmounted as _, openBlock as v, ref as y, renderList as b, renderSlot as x, resolveDynamicComponent as S, shallowRef as ee, toDisplayString as C, unref as w, useId as T, useModel as E, vModelDynamic as D, vModelSelect as O, vModelText as te, vShow as k, watch as A, withCtx as j, withDirectives as M, withKeys as ne, withModifiers as N } from "vue";
// packages/ui/Button.vue?vue&type=script&setup=true&lang.ts
var P = [
	"data-variant",
	"disabled",
	"aria-busy"
], F = {
	key: 0,
	"aria-hidden": "true"
},
// packages/ui/Button.vue
I = /*@__PURE__*/ e({
	__name: "Button",
	props: {
		loading: { type: Boolean },
		disabled: { type: Boolean },
		variant: {}
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		function a(e) {
			!n.loading && !n.disabled && r("click", e);
		}
		return (t, n) => (v(), i("button", {
			type: "button",
			class: "tt-button",
			"data-variant": e.variant || "primary",
			disabled: e.disabled || e.loading,
			"aria-busy": !!e.loading,
			onClick: a
		}, [e.loading ? (v(), i("span", F, "…")) : V("", !0), x(t.$slots, "default")], 8, P));
	}
}),
// packages/ui/Link.vue?vue&type=script&setup=true&lang.ts
L = [
	"href",
	"target",
	"rel"
], R = { class: "tt-sr" },
// packages/ui/Link.vue
n = /*@__PURE__*/ e({
	__name: "Link",
	props: {
		href: {},
		external: { type: Boolean },
		externalLabel: {}
	},
	setup(e) {
		let t = e, n = l(() => {
			try {
				let e = new URL(t.href, "https://example.invalid/");
				return [
					"http:",
					"https:",
					"mailto:",
					"tel:"
				].includes(e.protocol) ? t.href : void 0;
			} catch {}
		});
		return (t, r) => (v(), i("a", {
			class: "tt-link",
			href: n.value,
			target: e.external ? "_blank" : void 0,
			rel: e.external ? "noopener noreferrer" : void 0
		}, [x(t.$slots, "default"), e.external ? (v(), i(c, { key: 0 }, [r[0] ||= a("span", { "aria-hidden": "true" }, "↗", -1), a("span", R, " (" + C(e.externalLabel || "opens in a new tab") + ")", 1)], 64)) : V("", !0)], 8, L));
	}
}),
// packages/ui/Badge.vue?vue&type=script&setup=true&lang.ts
B = ["data-tone"],
// packages/ui/Badge.vue
r = /*@__PURE__*/ e({
	__name: "Badge",
	props: {
		tone: {},
		label: {}
	},
	setup(e) {
		return (t, n) => (v(), i("span", {
			class: "tt-badge",
			"data-tone": e.tone
		}, C(e.label.trim() || e.tone), 9, B));
	}
}),
// packages/ui/Dialog.vue?vue&type=script&setup=true&lang.ts
H = ["aria-labelledby"], re = ["id"], U = ["aria-label"],
// packages/ui/Dialog.vue
W = /*@__PURE__*/ e({
	__name: "Dialog",
	props: {
		open: { type: Boolean },
		title: {},
		closeLabel: {}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, o = y(), s = T(), c = null;
		function l() {
			o.value?.open && (o.value.close(), c?.focus(), c = null);
		}
		A([o, () => n.open], ([e, t]) => {
			if (!t) return l();
			if (e && !e.open) {
				let t = e.ownerDocument.activeElement;
				c = t instanceof HTMLElement ? t : null, e.showModal();
			}
		}, { flush: "post" }), m(l);
		function u(e) {
			let t = o.value, n = Array.from(t.querySelectorAll("button,a[href],input,select,textarea,[tabindex]")).filter((e) => e.tabIndex >= 0 && !e.matches(":disabled") && e.getClientRects().length), r = n[0], i = n.at(-1);
			e.target === (e.shiftKey ? r : i) && (e.preventDefault(), (e.shiftKey ? i : r)?.focus());
		}
		return (t, n) => (v(), i("dialog", {
			class: "tt-dialog",
			ref_key: "el",
			ref: o,
			"aria-labelledby": w(s),
			onKeydown: ne(u, ["tab"]),
			onCancel: n[1] ||= N((e) => r("update:open", !1), ["prevent"])
		}, [a("header", null, [a("h2", { id: w(s) }, C(e.title), 9, re), a("button", {
			class: "tt-dismiss",
			type: "button",
			"aria-label": e.closeLabel || "Close",
			onClick: n[0] ||= (e) => r("update:open", !1)
		}, "×", 8, U)]), x(t.$slots, "default")], 40, H));
	}
}),
// packages/ui/Toast.vue?vue&type=script&setup=true&lang.ts
G = {
	role: "status",
	"aria-atomic": "true"
}, K = ["aria-label"],
// packages/ui/Toast.vue
ie = /*@__PURE__*/ e({
	__name: "Toast",
	props: {
		message: {},
		closeLabel: {}
	},
	emits: ["dismiss"],
	setup(e, { emit: t }) {
		let n = e, r = t, o = y("");
		return g(async () => {
			await d(), o.value = n.message;
		}), A(() => n.message, (e) => o.value = e), (t, n) => (v(), i("div", { class: f(["tt-toast", { "tt-sr": !o.value }]) }, [a("span", G, C(o.value), 1), o.value ? (v(), i("button", {
			key: 0,
			type: "button",
			class: "tt-dismiss",
			"aria-label": e.closeLabel || "Dismiss",
			onClick: n[0] ||= (e) => r("dismiss")
		}, "×", 8, K)) : V("", !0)], 2));
	}
}),
// packages/ui/Field.vue?vue&type=script&setup=true&lang.ts
ae = { class: "tt-field" }, q = ["id"],
// packages/ui/Field.vue
J = /*@__PURE__*/ e({
	__name: "Field",
	props: {
		label: {},
		error: {},
		hint: {}
	},
	setup(e) {
		let t = "tt-field-" + T();
		return (n, r) => (v(), i("div", ae, [
			a("label", { for: t }, C(e.label), 1),
			x(n.$slots, "default", { control: {
				id: t,
				"aria-invalid": !!e.error,
				"aria-describedby": e.error || e.hint ? t + "-note" : void 0
			} }),
			e.error || e.hint ? (v(), i("small", {
				key: 0,
				id: t + "-note",
				class: f({ "tt-error": e.error })
			}, C(e.error || e.hint), 11, q)) : V("", !0)
		]));
	}
}),
// packages/ui/Input.vue?vue&type=script&setup=true&lang.ts
oe = ["type"],
// packages/ui/Input.vue
Y = /*@__PURE__*/ e({
	inheritAttrs: !1,
	__name: "Input",
	props: /*@__PURE__*/ t({
		label: {},
		error: {},
		hint: {},
		type: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = E(e, "modelValue");
		return (n, r) => (v(), z(J, {
			label: e.label,
			error: e.error,
			hint: e.hint
		}, {
			default: j(({ control: i }) => [M(a("input", u({
				...n.$attrs,
				...i
			}, {
				type: e.type || "text",
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e
			}), null, 16, oe), [[D, t.value]])]),
			_: 1
		}, 8, [
			"label",
			"error",
			"hint"
		]));
	}
}),
// packages/ui/Date.vue
se = /*@__PURE__*/ e({
	__name: "Date",
	props: /*@__PURE__*/ t({
		label: {},
		error: {},
		hint: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = E(e, "modelValue");
		return (n, r) => (v(), z(Y, {
			type: "date",
			modelValue: t.value,
			"onUpdate:modelValue": r[0] ||= (e) => t.value = e,
			label: e.label,
			error: e.error,
			hint: e.hint
		}, null, 8, [
			"modelValue",
			"label",
			"error",
			"hint"
		]));
	}
}),
// packages/ui/Money.vue
ce = /*@__PURE__*/ e({
	__name: "Money",
	props: /*@__PURE__*/ t({
		label: {},
		currency: {},
		error: {},
		hint: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = E(e, "modelValue");
		return (n, r) => (v(), z(Y, {
			label: e.label + " (" + e.currency + ")",
			error: e.error,
			hint: e.hint,
			modelValue: t.value,
			"onUpdate:modelValue": r[0] ||= (e) => t.value = e,
			inputmode: e.currency === "USD" ? "decimal" : "numeric",
			autocomplete: "off"
		}, null, 8, [
			"label",
			"error",
			"hint",
			"modelValue",
			"inputmode"
		]));
	}
}),
// packages/ui/Select.vue?vue&type=script&setup=true&lang.ts
X = [
	"aria-required",
	"value",
	"aria-expanded",
	"aria-activedescendant"
], Z = { class: "tt-options" }, le = ["aria-label"], Q = [
	"id",
	"aria-selected",
	"onClick"
], ue = {
	key: 0,
	role: "status"
},
// packages/ui/Select.vue
de = /*@__PURE__*/ e({
	__name: "Select",
	props: /*@__PURE__*/ t({
		label: {},
		required: { type: Boolean },
		error: {},
		hint: {},
		options: {},
		emptyLabel: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = E(e, "modelValue"), r = "tt-list-" + T(), o = y(""), s = y(!1), p = y(0), m = l(() => t.options.find((e) => e.value === n.value)?.label || ""), h = (e) => e.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d"), g = l(() => t.options.filter((e) => h(e.label).includes(h(o.value.trim()))));
		function _() {
			s.value || (o.value = "", p.value = Math.max(0, t.options.findIndex((e) => e.value === n.value)), s.value = !0, x());
		}
		function x() {
			d(() => document.getElementById(r + "-" + p.value)?.scrollIntoView({ block: "nearest" }));
		}
		function S(e) {
			g.value[e] && (n.value = g.value[e].value), s.value = !1;
		}
		function ee(e) {
			if (!e.isComposing) {
				if (e.key === "Escape" && s.value) e.stopPropagation(), e.preventDefault(), s.value = !1;
				else if (e.key === "Enter" && s.value) e.preventDefault(), S(p.value);
				else if (["ArrowDown", "ArrowUp"].includes(e.key)) {
					if (e.preventDefault(), !s.value) return _();
					let t = g.value.length;
					t && (p.value = (p.value + (e.key === "ArrowDown" ? 1 : -1) + t) % t), x();
				}
			}
		}
		return (t, l) => (v(), z(J, {
			label: e.label,
			error: e.error,
			hint: e.hint
		}, {
			default: j(({ control: t }) => [a("input", u(t, {
				role: "combobox",
				"aria-required": e.required || void 0,
				autocomplete: "off",
				"aria-autocomplete": "list",
				value: s.value ? o.value : m.value,
				"aria-controls": r,
				"aria-expanded": s.value,
				"aria-activedescendant": s.value && g.value[p.value] ? r + "-" + p.value : void 0,
				onClick: _,
				onInput: l[0] ||= (e) => {
					s.value = !0, o.value = e.target.value, p.value = 0;
				},
				onKeydown: ee,
				onBlur: l[1] ||= (e) => s.value = !1
			}), null, 16, X), M(a("div", Z, [a("div", {
				role: "listbox",
				"aria-label": e.label,
				id: r
			}, [(v(!0), i(c, null, b(g.value, (e, t) => (v(), i("div", {
				key: e.value,
				role: "option",
				id: r + "-" + t,
				"aria-selected": e.value === n.value,
				class: f({ "tt-active": p.value === t }),
				onMousedown: l[2] ||= N(() => {}, ["prevent"]),
				onClick: (e) => S(t)
			}, C(e.label), 43, Q))), 128))], 8, le), g.value.length ? V("", !0) : (v(), i("div", ue, C(e.emptyLabel || "No matches"), 1))], 512), [[k, s.value]])]),
			_: 1
		}, 8, [
			"label",
			"error",
			"hint"
		]));
	}
});
// packages/ui/forms.ts
function et(e, t) {
	let n = e.trim();
	if (t === "VND") return /^\d+$/.test(n) ? BigInt(n).toString() : null;
	if (t !== "USD" || !/^\d+(?:[.,]\d{1,2})?$/.test(n)) return null;
	let [r, i = ""] = n.split(/[.,]/);
	return BigInt(r).toString() + "." + i.padEnd(2, "0");
}
function tt() {
	let e;
	function t() {
		e?.abort(), e = void 0;
	}
	return {
		cancel: t,
		async run(n) {
			t();
			let r = new AbortController();
			e = r;
			try {
				let e = await n(r.signal);
				if (!r.signal.aborted) return { result: e };
			} catch (e) {
				if (!r.signal.aborted) throw e;
			} finally {
				e === r && (e = void 0);
			}
		}
	};
}
// packages/ui/grid.ts
function nt(e) {
	return e.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
}
var rt = new Intl.Collator("vi", {
	numeric: !0,
	sensitivity: "base"
}).compare;
function it(e, t, n) {
	return n ? [...e].sort((e, r) => {
		let i = e[t], a = r[t], o = i == null || i === "", s = a == null || a === "";
		return o || s ? Number(o) - Number(s) : n * (typeof i == "number" && typeof a == "number" ? i - a : rt(String(i), String(a)));
	}) : e;
}
// packages/ui/DataGrid.vue?vue&type=script&setup=true&lang.ts
var at = { class: "tt-data" }, ot = { class: "tt-tools" }, st = ["aria-label", "placeholder"], ct = { role: "status" }, lt = [
	"aria-label",
	"aria-rowcount",
	"aria-colcount",
	"aria-busy"
], ut = {
	role: "row",
	"aria-rowindex": "1",
	class: "tt-head"
}, dt = ["aria-label"], en = ["aria-sort"], tn = ["onClick"], nn = { "aria-hidden": "true" }, rn = [
	"data-id",
	"aria-selected",
	"aria-rowindex"
], an = [
	"data-cell",
	"tabindex",
	"onFocus",
	"onKeydown"
], on = [
	"aria-label",
	"checked",
	"onChange"
], sn = [
	"data-cell",
	"aria-readonly",
	"tabindex",
	"onFocus",
	"onKeydown",
	"onDblclick"
], cn = ["aria-label", "onClick"], ln = { key: 0 }, un = { class: "tt-tools" }, dn = ["aria-label"], er = { value: 0 }, tr = ["value"], nr = ["disabled"], rr = ["disabled"], ir = ["aria-label"], ar = { class: "tt-tools" }, $ = 46,
// packages/ui/DataGrid.vue
or = /*@__PURE__*/ e({
	__name: "DataGrid",
	props: /*@__PURE__*/ t({
		rows: {},
		columns: {},
		label: {},
		locale: {},
		search: { type: Function }
	}, {
		selected: { default: () => [] },
		selectedModifiers: {}
	}),
	emits: /*@__PURE__*/ t(["edit"], ["update:selected"]),
	setup(e, { emit: t }) {
		let n = e, r = t, s = E(e, "selected"), u = l(() => new Set(s.value)), m = (e, t) => n.locale === "vi" ? t : e, h = l(() => new Intl.NumberFormat(n.locale === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: 10 })), g = y(""), S = y(""), w = y(0), T = y(0), D = y(0), k = y(!1), j = y(!1), P = ee(), F = tt(), I = l(() => {
			let e = nt(g.value.trim());
			return e ? n.search ? n.rows.filter((e) => P.value?.has(e.id)) : n.rows.filter((t) => n.columns.some((n) => nt(String(t[n.key] ?? "")).includes(e))) : n.rows;
		}), L = l(() => it(I.value, S.value, w.value)), R = l(() => T.value * D.value), z = l(() => D.value ? L.value.slice(R.value, R.value + D.value) : L.value), B = y(), H = y(0), re = l(() => z.value.slice(H.value, H.value + 24)), U = y(0), W = y(0), G = y(), K = y(), ie = l(() => ["44px", ...n.columns.map((e) => "minmax(" + (e.width || 130) + "px,1fr)")].join(" ")), ae = l(() => 44 + n.columns.reduce((e, t) => e + (t.width || 130), 0));
		function q() {
			K.value = void 0, H.value = U.value = W.value = 0, B.value && (B.value.scrollTop = 0);
		}
		function J() {
			T.value = 0, q();
		}
		A([
			() => n.rows,
			() => n.search,
			g
		], async () => {
			J(), F.cancel(), P.value = void 0, k.value = j.value = !1;
			let e = n.search, t = g.value.trim();
			if (e && t) {
				k.value = !0;
				try {
					let n = await F.run((n) => e(t, n));
					if (!n) return;
					P.value = new Set(n.result);
				} catch {
					j.value = !0;
				}
				k.value = !1;
			}
		}, { flush: "sync" }), _(F.cancel);
		function oe() {
			g.value = S.value = "", w.value = 0, J();
		}
		function Y(e) {
			let t = new Set(s.value);
			t.has(e) ? t.delete(e) : t.add(e), s.value = [...t];
		}
		function se() {
			let e = Math.floor((B.value?.scrollTop || 0) / $);
			H.value = Math.max(0, e - 5), (U.value < H.value || U.value >= H.value + 24) && (U.value = e, K.value = void 0);
		}
		async function ce(e, t) {
			let r = B.value;
			if (!r || !z.value.length) return;
			e = Math.min(z.value.length - 1, Math.max(0, e)), t = Math.min(n.columns.length, Math.max(0, t));
			let i = e * $, a = i + 92 - r.clientHeight;
			r.scrollTop > i ? r.scrollTop = i : r.scrollTop < a && (r.scrollTop = a), se(), U.value = e, W.value = t, await d();
			let o = r.querySelector("[data-cell=\"" + e + "-" + t + "\"]");
			if (o?.focus({ preventScroll: !0 }), o) {
				o.scrollIntoView({
					block: "nearest",
					inline: "nearest"
				});
				let e = o.getBoundingClientRect().left - r.getBoundingClientRect().left;
				e < 0 ? r.scrollLeft += e : e + o.offsetWidth > r.clientWidth && (r.scrollLeft += e + o.offsetWidth - r.clientWidth);
			}
		}
		async function X(e, t) {
			let r = n.columns[t - 1], i = z.value[e];
			r?.editable && r.key !== "id" && !r.numeric && i && (Q(e, t), K.value = {
				label: r.label,
				id: i.id,
				key: r.key,
				draft: String(i[r.key] ?? "")
			}, await d(), G.value?.showModal(), G.value?.querySelector(".tt-editor")?.select());
		}
		async function Z(e) {
			let t = K.value;
			if (!t) return;
			let n = W.value;
			G.value?.close(), K.value = void 0, e && r("edit", {
				id: t.id,
				key: t.key,
				value: t.draft
			}), await d();
			let i = z.value.findIndex((e) => e.id === t.id);
			i < 0 && !z.value.length ? B.value?.focus() : await ce(i < 0 ? 0 : i, n);
		}
		function le(e, t, r) {
			if (e.isComposing || e.target instanceof HTMLInputElement && e.target.type === "text") return;
			let i = n.columns.length, a = getComputedStyle(B.value).direction === "rtl" ? -1 : 1, o = {
				ArrowUp: [t - 1, r],
				ArrowDown: [t + 1, r],
				ArrowLeft: [t, r - a],
				ArrowRight: [t, r + a],
				Home: [e.ctrlKey ? 0 : t, 0],
				End: [e.ctrlKey ? z.value.length - 1 : t, i],
				PageDown: [t + 8, r],
				PageUp: [t - 8, r]
			};
			Object.hasOwn(o, e.key) ? (e.preventDefault(), ce(...o[e.key])) : (e.key === " " || e.key === "Enter" || e.key === "F2") && (e.preventDefault(), e.key === " " || r === 0 ? Y(z.value[t].id) : X(t, r));
		}
		function Q(e, t) {
			U.value = e, W.value = t;
		}
		return (t, n) => (v(), i("section", at, [
			a("div", ot, [
				M(a("input", {
					type: "search",
					"aria-label": m("Filter rows", "Lọc dòng"),
					placeholder: m("Filter rows…", "Lọc dòng…"),
					"onUpdate:modelValue": n[0] ||= (e) => g.value = e
				}, null, 8, st), [[te, g.value]]),
				a("button", {
					type: "button",
					onClick: oe
				}, C(m("Reset", "Đặt lại")), 1),
				a("span", ct, C(k.value ? m("Searching…", "Đang tìm…") : j.value ? m("Search failed", "Lỗi tìm kiếm") : h.value.format(L.value.length) + " " + m("rows", "dòng")), 1)
			]),
			a("div", {
				ref_key: "viewport",
				ref: B,
				class: "tt-viewport",
				role: "grid",
				"aria-label": e.label,
				"aria-rowcount": z.value.length + 1,
				"aria-colcount": e.columns.length + 1,
				"aria-multiselectable": "true",
				"aria-busy": k.value,
				tabindex: "-1",
				onScroll: se,
				style: p({
					"--tt-track": ie.value,
					"--tt-min": ae.value + "px",
					"--tt-row": "46px"
				})
			}, [a("div", ut, [a("div", {
				role: "columnheader",
				"aria-label": m("Select", "Chọn")
			}, "#", 8, dt), (v(!0), i(c, null, b(e.columns, (e) => (v(), i("div", {
				key: e.key,
				role: "columnheader",
				class: f({ "tt-number": e.numeric }),
				"aria-sort": S.value === e.key && w.value ? w.value === 1 ? "ascending" : "descending" : void 0
			}, [a("button", {
				type: "button",
				onClick: (t) => function(e) {
					w.value = S.value !== e || !w.value ? 1 : w.value === 1 ? -1 : 0, S.value = e, J();
				}(e.key)
			}, [o(C(e.label) + " ", 1), a("span", nn, C(S.value === e.key && w.value ? w.value === 1 ? "↑" : "↓" : "↕"), 1)], 8, tn)], 10, en))), 128))]), a("div", {
				role: "rowgroup",
				class: "tt-window",
				style: p({ height: z.value.length * $ + "px" })
			}, [(v(!0), i(c, null, b(re.value, (r, s) => (v(), i("div", {
				key: r.id,
				role: "row",
				"data-id": r.id,
				"aria-selected": u.value.has(r.id),
				"aria-rowindex": H.value + s + 2,
				style: p({ top: (H.value + s) * $ + "px" })
			}, [a("div", {
				role: "gridcell",
				"data-cell": H.value + s + "-0",
				tabindex: U.value === H.value + s && W.value === 0 ? 0 : -1,
				onFocus: (e) => Q(H.value + s, 0),
				onKeydown: (e) => le(e, H.value + s, 0)
			}, [a("input", {
				type: "checkbox",
				tabindex: "-1",
				"aria-label": m("Select ", "Chọn ") + r.id,
				checked: u.value.has(r.id),
				onChange: (e) => Y(r.id)
			}, null, 40, on)], 40, an), (v(!0), i(c, null, b(e.columns, (e, a) => (v(), i("div", {
				key: e.key,
				role: "gridcell",
				"data-cell": H.value + s + "-" + (a + 1),
				"aria-readonly": !e.editable || !!e.numeric || e.key === "id",
				class: f({ "tt-number": e.numeric }),
				tabindex: U.value === H.value + s && W.value === a + 1 ? 0 : -1,
				onFocus: (e) => Q(H.value + s, a + 1),
				onKeydown: (e) => le(e, H.value + s, a + 1),
				onDblclick: (e) => X(H.value + s, a + 1)
			}, [e.editable && !e.numeric && e.key !== "id" ? (v(), i("button", {
				key: 0,
				type: "button",
				class: "tt-edit-trigger",
				tabindex: "-1",
				"aria-haspopup": "dialog",
				"aria-label": m("Edit ", "Sửa ") + e.label + " " + r.id,
				onClick: N((e) => X(H.value + s, a + 1), ["stop"]),
				onDblclick: n[1] ||= N(() => {}, ["stop"]),
				onKeydown: n[2] ||= N(() => {}, ["stop"])
			}, C(m("Edit", "Sửa")), 41, cn)) : V("", !0), x(t.$slots, "cell", {
				row: r,
				column: e,
				value: r[e.key]
			}, () => [o(C(typeof r[e.key] == "number" ? h.value.format(Number(r[e.key])) : r[e.key] || "—"), 1)])], 42, sn))), 128))], 12, rn))), 128))], 4)], 44, lt),
			!k.value && !z.value.length ? (v(), i("p", ln, C(m("No rows", "Không có dòng phù hợp")), 1)) : V("", !0),
			a("div", un, [
				a("span", null, C(u.value.size) + " " + C(m("selected", "đã chọn")), 1),
				M(a("select", {
					"onUpdate:modelValue": n[3] ||= (e) => D.value = e,
					onChange: J,
					"aria-label": m("Rows per page", "Số dòng mỗi trang")
				}, [a("option", er, C(m("All rows", "Tất cả")), 1), (v(), i(c, null, b([
					25,
					50,
					100
				], (e) => a("option", {
					key: e,
					value: e
				}, C(e), 9, tr)), 64))], 40, dn), [[O, D.value]]),
				a("button", {
					type: "button",
					disabled: !T.value,
					onClick: n[4] ||= (e) => {
						T.value--, q();
					}
				}, C(m("Previous", "Trước")), 9, nr),
				a("span", null, C(T.value + 1) + " / " + C(D.value ? Math.max(1, Math.ceil(L.value.length / D.value)) : 1), 1),
				a("button", {
					type: "button",
					disabled: !D.value || R.value + D.value >= L.value.length,
					onClick: n[5] ||= (e) => {
						T.value++, q();
					}
				}, C(m("Next", "Sau")), 9, rr)
			]),
			K.value ? (v(), i("dialog", {
				key: 1,
				ref_key: "dialog",
				ref: G,
				class: "tt-grid-dialog",
				"aria-label": m("Edit ", "Sửa ") + K.value.label + " " + K.value.id,
				onCancel: n[10] ||= N((e) => Z(!1), ["prevent"])
			}, [a("label", null, [o(C(K.value.label) + " · " + C(K.value.id) + " ", 1), M(a("input", {
				autofocus: "",
				class: "tt-editor",
				type: "text",
				"onUpdate:modelValue": n[6] ||= (e) => K.value.draft = e,
				onKeydown: n[7] ||= ne((e) => !e.isComposing && Z(!0), ["enter"])
			}, null, 544), [[te, K.value.draft]])]), a("div", ar, [a("button", {
				type: "button",
				onClick: n[8] ||= (e) => Z(!0)
			}, C(m("Save", "Lưu")), 1), a("button", {
				type: "button",
				onClick: n[9] ||= (e) => Z(!1)
			}, C(m("Cancel", "Hủy")), 1)])], 40, ir)) : V("", !0)
		]));
	}
});
// packages/ui/shell.ts
function sr(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Set(), a = n;
	for (; a !== void 0;) {
		if (i.has(a)) return [];
		i.add(a);
		let n = e.filter((e) => e.id === a);
		if (n.length !== 1) return [];
		let o = n[0];
		if (o.permission && !t.includes(o.permission)) return [];
		r.unshift(o), a = o.parent;
	}
	return r;
}
// packages/ui/Region.vue?vue&type=script&setup=true&lang.ts
var cr = {
	key: 0,
	class: "tt-region-error",
	role: "alert"
},
// packages/ui/Region.vue
lr = /*@__PURE__*/ e({
	__name: "Region",
	props: { locale: {} },
	emits: ["retry"],
	setup(e, { emit: t }) {
		let n = t, r = y(!1);
		h(() => (r.value = !0, !1));
		function o() {
			n("retry"), r.value = !1;
		}
		return (t, n) => r.value ? (v(), i("div", cr, [a("p", null, C(e.locale === "vi" ? "Không tải được nội dung." : "Content unavailable."), 1), a("button", {
			class: "tt-button",
			type: "button",
			onClick: o
		}, C(e.locale === "vi" ? "Thử lại" : "Retry"), 1)])) : x(t.$slots, "default", {}, void 0, void 0, 1);
	}
}),
// packages/ui/AppShell.vue?vue&type=script&setup=true&lang.ts
ur = { class: "tt-shell" }, dr = ["href"], ei = { class: "tt-top" }, ti = ["aria-expanded"], ni = ["aria-label", "value"], ri = ["value"], ii = { class: "tt-layout" }, ai = ["aria-label"], oi = ["href", "aria-current"], si = ["aria-label"], ci = {
	key: 0,
	class: "tt-directional",
	"aria-hidden": "true"
}, li = {
	key: 1,
	"aria-current": "page"
}, ui = ["href"], di = {
	key: 1,
	role: "alert",
	class: "tt-refused"
}, ea = ["aria-label"], ta = ["href", "aria-current"],
// packages/ui/AppShell.vue
na = /*@__PURE__*/ e({
	__name: "AppShell",
	props: {
		label: {},
		pages: {},
		permissions: {},
		workspaces: {},
		workspace: {},
		route: {},
		href: { type: Function },
		locale: {},
		embedded: { type: Boolean }
	},
	emits: ["update:workspace", "retry"],
	setup(e, { emit: t }) {
		let n = e, r = t, u = "tt-content-" + T(), f = y(!1), p = y(), m = (e, t) => n.locale === "vi" ? t : e, h = l(() => n.workspaces.filter((e) => e.id === n.workspace).length === 1), g = l(() => h.value ? sr(n.pages, n.permissions, n.route) : []), _ = l(() => h.value ? n.pages.filter((e) => !e.hidden && sr(n.pages, n.permissions, e.id).length) : []), ee = l(() => [...g.value].reverse().find((e) => !e.hidden)?.id), w = l(() => JSON.stringify([
			n.workspace,
			n.permissions,
			n.route
		]));
		function E() {
			p.value?.focus();
		}
		function D(e) {
			let t = n.href(e);
			try {
				let e = new URL(t, "https://example.invalid/");
				return ["https:", "http:"].includes(e.protocol) ? t : void 0;
			} catch {}
		}
		function O() {
			f.value = !1, d(E);
		}
		A(w, () => {
			f.value = !1;
		}), A(() => n.route, () => d(E));
		function te(e) {
			let t = e.target.value;
			n.workspaces.some((e) => e.id === t) && r("update:workspace", t);
		}
		return (t, n) => (v(), i("div", ur, [
			a("a", {
				class: "tt-skip",
				href: "#" + u,
				onClick: N(E, ["prevent"])
			}, C(m("Skip to workspace content", "Đến nội dung không gian")), 9, dr),
			a("div", ei, [
				a("button", {
					type: "button",
					class: "tt-open",
					"aria-expanded": f.value,
					"aria-haspopup": "dialog",
					onClick: n[0] ||= (e) => {
						e.currentTarget.focus(), f.value = !0;
					}
				}, C(m("Menu", "Danh mục")), 9, ti),
				a("strong", null, C(e.label), 1),
				a("select", {
					"aria-label": m("Workspace", "Không gian làm việc"),
					value: e.workspace,
					onChange: te
				}, [(v(!0), i(c, null, b(e.workspaces, (e) => (v(), i("option", {
					key: e.id,
					value: e.id
				}, C(e.label), 9, ri))), 128))], 40, ni),
				x(t.$slots, "tools")
			]),
			a("div", ii, [a("nav", {
				class: "tt-side",
				"aria-label": m("Workspace navigation", "Điều hướng ứng dụng")
			}, [(v(!0), i(c, null, b(_.value, (n) => (v(), i("a", {
				key: n.id,
				href: D(n.id),
				onClick: O,
				"aria-current": ee.value === n.id ? e.route === n.id ? "page" : "location" : void 0
			}, [x(t.$slots, "icon", { page: n }), o(C(n.label), 1)], 8, oi))), 128))], 8, ai), (v(), z(S(e.embedded ? "section" : "main"), {
				ref_key: "content",
				ref: p,
				id: u,
				tabindex: "-1",
				class: "tt-view",
				"aria-label": e.label
			}, {
				default: j(() => [g.value.length ? (v(), i(c, { key: 0 }, [a("nav", {
					class: "tt-path",
					"aria-label": m("Breadcrumb", "Đường dẫn")
				}, [(v(!0), i(c, null, b(g.value, (t, n) => (v(), i(c, { key: t.id }, [n ? (v(), i("span", ci, "›")) : V("", !0), t.id === e.route ? (v(), i("span", li, C(t.label), 1)) : (v(), i("a", {
					key: 2,
					href: D(t.id),
					onClick: O
				}, C(t.label), 9, ui))], 64))), 128))], 8, si), (v(), z(lr, {
					key: w.value,
					locale: e.locale,
					onRetry: n[1] ||= (e) => r("retry")
				}, {
					default: j(() => [x(t.$slots, "default", {
						page: g.value[g.value.length - 1],
						workspace: e.workspace
					})]),
					_: 3
				}, 8, ["locale"]))], 64)) : (v(), i("div", di, [n[3] ||= a("strong", null, "403", -1), a("p", null, C(m("Access denied", "Không có quyền truy cập")), 1)]))]),
				_: 3
			}, 8, ["aria-label"]))]),
			s(W, {
				open: f.value,
				"onUpdate:open": n[2] ||= (e) => f.value = e,
				title: m("Menu", "Danh mục"),
				"close-label": m("Close menu", "Đóng danh mục")
			}, {
				default: j(() => [a("nav", {
					class: "tt-links",
					"aria-label": m("Workspace menu", "Menu ứng dụng")
				}, [(v(!0), i(c, null, b(_.value, (n) => (v(), i("a", {
					key: n.id,
					href: D(n.id),
					onClick: O,
					"aria-current": ee.value === n.id ? e.route === n.id ? "page" : "location" : void 0
				}, [x(t.$slots, "icon", { page: n }), o(C(n.label), 1)], 8, ta))), 128))], 8, ea)]),
				_: 3
			}, 8, [
				"open",
				"title",
				"close-label"
			])
		]));
	}
}),
// packages/ui/ListState.vue?vue&type=script&setup=true&lang.ts
ra = {
	key: 0,
	class: "tt-list-state",
	role: "alert"
}, ia = {
	key: 1,
	class: "tt-list-state",
	role: "status"
}, aa = {
	key: 2,
	class: "tt-list-state",
	role: "status"
},
// packages/ui/ListState.vue
oa = /*@__PURE__*/ e({
	__name: "ListState",
	props: {
		state: {},
		locale: {}
	},
	emits: ["retry"],
	setup(e) {
		return (t, n) => e.state === "error" ? (v(), i("div", ra, [a("p", null, C(e.locale === "vi" ? "Không tải được danh sách." : "Unable to load records."), 1), s(I, {
			variant: "outline",
			onClick: n[0] ||= (e) => t.$emit("retry")
		}, {
			default: j(() => [o(C(e.locale === "vi" ? "Thử lại" : "Retry"), 1)]),
			_: 1
		})])) : e.state === "loading" ? (v(), i("div", ia, C(e.locale === "vi" ? "Đang tải…" : "Loading…"), 1)) : e.state === "empty" ? (v(), i("div", aa, [x(t.$slots, "empty", {}, () => [o(C(e.locale === "vi" ? "Không có bản ghi" : "No records"), 1)])])) : x(t.$slots, "default", {}, void 0, void 0, 3);
	}
}),
// packages/ui/DetailPage.vue?vue&type=script&setup=true&lang.ts
sa = { class: "tt-detail" }, ca = { class: "tt-pattern-bar" },
// packages/ui/DetailPage.vue
la = /*@__PURE__*/ e({
	__name: "DetailPage",
	props: {
		title: {},
		backLabel: {}
	},
	emits: ["back"],
	setup(e) {
		return (t, n) => (v(), i("section", sa, [
			a("div", ca, [s(I, {
				variant: "outline",
				onClick: n[0] ||= (e) => t.$emit("back")
			}, {
				default: j(() => [n[1] ||= a("span", {
					class: "tt-directional",
					"aria-hidden": "true"
				}, "← ", -1), o(C(e.backLabel), 1)]),
				_: 1
			}), x(t.$slots, "actions")]),
			a("h2", null, C(e.title), 1),
			x(t.$slots, "default")
		]));
	}
}),
// packages/ui/Wizard.vue?vue&type=script&setup=true&lang.ts
ua = { class: "tt-wizard" }, da = ["aria-current"], eo = { class: "tt-pattern-bar" },
// packages/ui/Wizard.vue
to = /*@__PURE__*/ e({
	__name: "Wizard",
	props: /*@__PURE__*/ t({
		steps: {},
		locale: {},
		finishLabel: {},
		disabled: { type: Boolean }
	}, {
		step: { required: !0 },
		stepModifiers: {}
	}),
	emits: /*@__PURE__*/ t(["finish"], ["update:step"]),
	setup(e) {
		let t = E(e, "step"), n = y();
		return A(t, () => d(() => n.value?.focus())), (r, l) => (v(), i("section", ua, [
			a("ol", null, [(v(!0), i(c, null, b(e.steps, (e, n) => (v(), i("li", {
				key: n,
				"aria-current": t.value === n ? "step" : void 0
			}, C(n + 1) + " · " + C(e), 9, da))), 128))]),
			a("h2", {
				ref_key: "heading",
				ref: n,
				tabindex: "-1"
			}, C(e.steps[t.value]), 513),
			x(r.$slots, "default", { step: t.value }),
			a("div", eo, [s(I, {
				variant: "outline",
				disabled: t.value <= 0,
				onClick: l[0] ||= (e) => t.value--
			}, {
				default: j(() => [o(C(e.locale === "vi" ? "Trước" : "Previous"), 1)]),
				_: 1
			}, 8, ["disabled"]), t.value < e.steps.length - 1 ? (v(), z(I, {
				key: 0,
				disabled: e.disabled,
				onClick: l[1] ||= (e) => t.value++
			}, {
				default: j(() => [o(C(e.locale === "vi" ? "Tiếp" : "Next"), 1)]),
				_: 1
			}, 8, ["disabled"])) : (v(), z(I, {
				key: 1,
				disabled: e.disabled,
				onClick: l[2] ||= (e) => r.$emit("finish")
			}, {
				default: j(() => [o(C(e.finishLabel), 1)]),
				_: 1
			}, 8, ["disabled"]))])
		]));
	}
}),
// packages/ui/Approval.vue?vue&type=script&setup=true&lang.ts
no = { class: "tt-pattern-bar" },
// packages/ui/Approval.vue
ro = /*@__PURE__*/ e({
	__name: "Approval",
	props: {
		recordId: {},
		locale: {},
		disabled: { type: Boolean }
	},
	emits: ["approve"],
	setup(e, { emit: t }) {
		let n = e, r = t, l = y(!1), u = (e, t) => n.locale === "vi" ? t : e;
		A(() => [n.recordId, n.disabled], () => {
			l.value = !1;
		});
		function d() {
			l.value && !n.disabled && (l.value = !1, r("approve", n.recordId));
		}
		return (t, n) => (v(), i(c, null, [s(I, {
			disabled: e.disabled,
			onClick: n[0] ||= (e) => l.value = !0
		}, {
			default: j(() => [o(C(u("Approve", "Phê duyệt")), 1)]),
			_: 1
		}, 8, ["disabled"]), s(W, {
			open: l.value,
			"onUpdate:open": n[2] ||= (e) => l.value = e,
			title: u("Confirm approval", "Xác nhận phê duyệt"),
			"close-label": u("Close", "Đóng")
		}, {
			default: j(() => [
				a("p", null, C(u("Approve record", "Phê duyệt chứng từ")) + " " + C(e.recordId) + "?", 1),
				x(t.$slots, "default"),
				a("div", no, [s(I, {
					variant: "outline",
					onClick: n[1] ||= (e) => l.value = !1
				}, {
					default: j(() => [o(C(u("Cancel", "Hủy")), 1)]),
					_: 1
				}), s(I, {
					disabled: e.disabled,
					onClick: d
				}, {
					default: j(() => [o(C(u("Confirm", "Xác nhận")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			]),
			_: 3
		}, 8, [
			"open",
			"title",
			"close-label"
		])], 64));
	}
});
// packages/ui/document.ts
function io(e) {
	let t = 0;
	return {
		amounts: e.map(({ quantity: e, unitPrice: n }) => {
			if (!Number.isSafeInteger(e) || e < 1 || !Number.isSafeInteger(n) || n < 0) throw RangeError("Expected positive integer quantities and nonnegative integer unit prices");
			let r = e * n;
			if (t += r, !Number.isSafeInteger(t)) throw RangeError("Document total exceeds safe integer range");
			return r;
		}),
		total: t
	};
}
// packages/ui/Document.vue?vue&type=script&setup=true&lang.ts
var ao = { class: "tt-doc-shell" }, oo = ["aria-label"], so = { scope: "col" }, co = { scope: "col" }, lo = { scope: "col" }, uo = { scope: "col" }, es = { scope: "row" }, ts = ["data-label"], ns = ["data-label"], rs = ["data-label"], is = {
	colspan: "3",
	scope: "row"
},
// packages/ui/Document.vue
as = /*@__PURE__*/ e({
	__name: "Document",
	props: {
		lines: {},
		title: {},
		locale: {},
		formatAmount: { type: Function }
	},
	setup(e) {
		let t = e, n = l(() => io(t.lines)), r = (e) => t.formatAmount?.(e) ?? e.toLocaleString(t.locale === "vi" ? "vi-VN" : "en-US") + " ₫", o = (e, n) => t.locale === "vi" ? n : e;
		return (t, s) => (v(), i("div", ao, [a("div", {
			class: "tt-document",
			role: "region",
			tabindex: "0",
			"aria-label": e.title
		}, [a("table", null, [
			a("caption", null, C(e.title), 1),
			a("thead", null, [a("tr", null, [
				a("th", so, C(o("Item", "Hạng mục")), 1),
				a("th", co, C(o("Qty", "SL")), 1),
				a("th", lo, C(o("Unit price", "Đơn giá")), 1),
				a("th", uo, C(o("Amount", "Thành tiền")), 1)
			])]),
			a("tbody", null, [(v(!0), i(c, null, b(e.lines, (e, t) => (v(), i("tr", { key: t }, [
				a("th", es, C(e.label), 1),
				a("td", { "data-label": o("Qty", "SL") }, C(e.quantity), 9, ts),
				a("td", { "data-label": o("Unit price", "Đơn giá") }, C(r(e.unitPrice)), 9, ns),
				a("td", { "data-label": o("Amount", "Thành tiền") }, C(r(n.value.amounts[t])), 9, rs)
			]))), 128))]),
			a("tfoot", null, [a("tr", null, [a("th", is, C(o("Total", "Tổng cộng")), 1), a("td", null, C(r(n.value.total)), 1)])])
		])], 8, oo)]));
	}
});
// packages/ui/analytics.ts
function os(e, t) {
	return e === null || t === null || t === 0 ? null : (e - t) / Math.abs(t) * 100;
}
function ss(e, t = 640) {
	let n = e.flatMap((e) => [e.value, e.previous]).filter((e) => e !== null);
	if (!n.every(Number.isFinite)) throw RangeError("Expected finite chart values");
	let r = Math.min(0, ...n), i = Math.max(0, ...n), a = (i - r || 1) / 4, o = 10 ** Math.floor(Math.log10(a)), s = ([
		1,
		2,
		2.5,
		5,
		10
	].find((e) => e * o >= a) ?? 10) * o, c = Math.floor(r / s), l = Math.ceil(i / s) || (c === 0 ? 4 : 0), u = (e) => 200 - (e / s - c) * 180 / (l - c), d = Array.from({ length: l - c + 1 }, (e, t) => ({
		value: (c + t) * s,
		y: u((c + t) * s)
	})), f = (t - 76) / Math.max(e.length, 1), p = Math.min(54, f * .48), m = u(0), h = "", g = !1;
	return {
		ticks: d,
		points: e.map((e, t) => {
			let n = 60 + f * (t + .5), r = e.previous === null ? null : u(e.previous);
			r !== null && (h += (g ? "L" : "M") + n + " " + r + " "), g = r !== null;
			let i = e.value === null ? m : u(e.value);
			return {
				...e,
				x: n,
				previousY: r,
				barY: Math.min(i, m),
				height: Math.abs(m - i)
			};
		}),
		barWidth: p,
		baseline: m,
		path: h.trim()
	};
}
function cs(e) {
	function t(e) {
		if (typeof e == "number") {
			if (!Number.isFinite(e)) throw RangeError("Expected finite CSV number");
			return String(e);
		}
		let t = e ?? "";
		return /^[\s\p{Cf}]*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(t) && (t = "'" + t), "\"" + t.replaceAll("\"", "\"\"") + "\"";
	}
	return "﻿" + e.map((e) => e.map(t).join(",")).join("\r\n") + "\r\n";
}
// packages/ui/Kpi.vue?vue&type=script&setup=true&lang.ts
var ls = ["aria-pressed"], us = { key: 0 }, ds = { key: 1 }, ec = { key: 2 },
// packages/ui/Kpi.vue
tc = /*@__PURE__*/ e({
	__name: "Kpi",
	props: {
		label: {},
		value: {},
		previous: {},
		period: {},
		selected: { type: Boolean },
		locale: {},
		formatValue: { type: Function }
	},
	emits: ["select"],
	setup(e) {
		let t = e, n = l(() => os(t.value, t.previous)), r = l(() => t.locale === "vi" ? "Thiếu dữ liệu" : "No data"), s = l(() => n.value === null ? "" : new Intl.NumberFormat(t.locale === "vi" ? "vi-VN" : "en-US", {
			signDisplay: "exceptZero",
			maximumFractionDigits: 1
		}).format(n.value) + "%");
		return (t, c) => (v(), i("button", {
			class: "tt-kpi",
			type: "button",
			"aria-pressed": e.selected,
			onClick: c[0] ||= (e) => t.$emit("select")
		}, [
			a("span", null, C(e.label), 1),
			a("strong", null, C(e.value === null ? r.value : e.formatValue(e.value)), 1),
			a("span", null, [n.value === null ? e.previous === 0 && e.value !== null ? (v(), i("b", ds, C(e.locale === "vi" ? "Kỳ trước bằng 0" : "Zero baseline"), 1)) : (v(), i("b", ec, C(r.value), 1)) : (v(), i("b", us, C(s.value), 1)), o(" · " + C(e.period), 1)])
		], 8, ls));
	}
}),
// packages/ui/ComparisonChart.vue?vue&type=script&setup=true&lang.ts
nc = { class: "tt-chart" }, rc = { class: "tt-key" }, ic = ["aria-label", "viewBox"], ac = [
	"x2",
	"y1",
	"y2",
	"stroke"
], oc = ["y"], sc = [
	"x",
	"y",
	"width",
	"height"
], cc = ["x", "y"], lc = ["x"], uc = ["d"], dc = ["cx", "cy"], el = { scope: "col" }, tl = { scope: "col" }, nl = { scope: "col" }, rl = { scope: "row" },
// packages/ui/ComparisonChart.vue
il = /*@__PURE__*/ e({
	__name: "ComparisonChart",
	props: {
		title: {},
		data: {},
		currentLabel: {},
		previousLabel: {},
		unit: {},
		locale: {},
		formatValue: { type: Function }
	},
	setup(e) {
		let t = e, n = y(640), r = y(), s, u;
		g(() => {
			s = new ResizeObserver(([e]) => {
				let t = Math.floor(e.contentRect.width);
				u !== void 0 && cancelAnimationFrame(u), u = void 0, t !== n.value && (u = requestAnimationFrame(() => {
					u = void 0, n.value = t;
				}));
			}), s.observe(r.value);
		}), m(() => {
			s?.disconnect(), u !== void 0 && cancelAnimationFrame(u);
		});
		let d = l(() => Math.max(244, n.value, 76 + t.data.length * 14)), f = l(() => (d.value - 76) / Math.max(t.data.length, 1) < 35), h = l(() => ss(t.data, d.value)), _ = (e, n) => t.locale === "vi" ? n : e, x = (e) => e === null ? _("No data", "Thiếu dữ liệu") : t.formatValue?.(e) ?? e.toLocaleString(t.locale);
		return (t, n) => (v(), i("figure", nc, [
			a("figcaption", null, C(e.title) + " · " + C(e.unit), 1),
			a("div", rc, [a("span", null, [n[0] ||= a("i", null, null, -1), o(C(e.currentLabel), 1)]), a("span", null, [n[1] ||= a("i", null, null, -1), o(C(e.previousLabel), 1)])]),
			a("div", {
				class: "tt-plot",
				ref_key: "host",
				ref: r
			}, [(v(), i("svg", {
				role: "img",
				"aria-label": e.title + " · " + e.unit,
				viewBox: "0 0 " + d.value + " 238",
				style: p({ minWidth: d.value + "px" })
			}, [
				(v(!0), i(c, null, b(h.value.ticks, (e) => (v(), i("g", { key: e.value }, [a("line", {
					x1: "60",
					x2: d.value - 12,
					y1: e.y,
					y2: e.y,
					stroke: e.value === 0 ? "currentColor" : "var(--tt-line)"
				}, null, 8, ac), a("text", {
					x: "52",
					y: e.y + 4,
					"text-anchor": "end"
				}, C(x(e.value)), 9, oc)]))), 128)),
				(v(!0), i(c, null, b(h.value.points, (t, n) => (v(), i("g", { key: n }, [
					t.value === null ? V("", !0) : (v(), i("rect", {
						key: 0,
						x: t.x - h.value.barWidth / 2,
						y: t.barY,
						width: h.value.barWidth,
						height: t.height,
						rx: "4",
						fill: "var(--tt-action)"
					}, [a("title", null, C(t.label) + " · " + C(e.currentLabel) + " · " + C(x(t.value)), 1)], 8, sc)),
					t.value === null || t.value === 0 ? (v(), i("text", {
						key: 1,
						x: t.x,
						y: h.value.baseline - 8,
						"text-anchor": "middle"
					}, C(t.value === null ? "—" : "0"), 9, cc)) : V("", !0),
					!f.value || n % 2 == 1 ? (v(), i("text", {
						key: 2,
						x: t.x,
						y: "224",
						"text-anchor": "middle"
					}, C(t.label), 9, lc)) : V("", !0)
				]))), 128)),
				h.value.path ? (v(), i("path", {
					key: 0,
					d: h.value.path,
					fill: "none",
					stroke: "var(--tt-success)",
					"stroke-width": "3",
					"stroke-linejoin": "round"
				}, null, 8, uc)) : V("", !0),
				(v(!0), i(c, null, b(h.value.points, (t, n) => (v(), i(c, { key: n }, [t.previousY === null ? V("", !0) : (v(), i("circle", {
					key: 0,
					cx: t.x,
					cy: t.previousY,
					r: "4.5",
					fill: "var(--tt-surface)",
					stroke: "var(--tt-success)",
					"stroke-width": "3"
				}, [a("title", null, C(t.label) + " · " + C(e.previousLabel) + " · " + C(x(t.previous)), 1)], 8, dc))], 64))), 128))
			], 12, ic))], 512),
			a("details", null, [a("summary", null, C(_("Chart data", "Dữ liệu biểu đồ")), 1), a("table", null, [
				a("caption", null, C(e.title) + " · " + C(e.unit), 1),
				a("thead", null, [a("tr", null, [
					a("th", el, C(_("Period", "Kỳ")), 1),
					a("th", tl, C(e.currentLabel), 1),
					a("th", nl, C(e.previousLabel), 1)
				])]),
				a("tbody", null, [(v(!0), i(c, null, b(e.data, (e, t) => (v(), i("tr", { key: t }, [
					a("th", rl, C(e.label), 1),
					a("td", null, C(x(e.value)), 1),
					a("td", null, C(x(e.previous)), 1)
				]))), 128))])
			])])
		]));
	}
});
// packages/ui/locale.ts
function al(e) {
	let t = new Intl.Locale(e).maximize().script;
	return t && [
		"Arab",
		"Hebr",
		"Thaa",
		"Nkoo",
		"Adlm",
		"Syrc",
		"Rohg"
	].includes(t) ? "rtl" : "ltr";
}
function ol(e) {
	let t = new Intl.NumberFormat(e), n = new Intl.DateTimeFormat(e, {
		dateStyle: "medium",
		timeZone: "UTC"
	});
	return {
		number: (e) => t.format(e),
		date: (e) => {
			let t = /* @__PURE__ */ new Date(e + "T00:00:00Z");
			if (!Number.isFinite(t.valueOf()) || t.toISOString().slice(0, 10) !== e) throw RangeError("Expected ISO calendar date");
			return n.format(t);
		}
	};
}
// packages/ui/Locale.vue?vue&type=script&setup=true&lang.ts
var sl = ["lang", "dir"],
// packages/ui/Locale.vue
cl = /*@__PURE__*/ e({
	__name: "Locale",
	props: {
		lang: {},
		dir: {}
	},
	setup(e) {
		let t = e, n = l(() => t.dir ?? al(t.lang)), r = l(() => ol(t.lang));
		return (t, a) => (v(), i("div", {
			class: "tt-locale",
			lang: e.lang,
			dir: n.value
		}, [x(t.$slots, "default", {
			dir: n.value,
			format: r.value
		})], 8, sl));
	}
});
export { na as TtAppShell, ro as TtApproval, r as TtBadge, I as TtButton, il as TtComparisonChart, or as TtDataGrid, se as TtDate, la as TtDetailPage, W as TtDialog, as as TtDocument, J as TtField, Y as TtInput, tc as TtKpi, n as TtLink, oa as TtListState, cl as TtLocale, ce as TtMoney, lr as TtRegion, de as TtSelect, ie as TtToast, to as TtWizard, ss as chartGeometry, os as compareMetric, io as documentTotals, nt as fold, tt as latestValidation, al as localeDirection, ol as localeFormat, et as parseMoney, cs as reportCsv, sr as resolveTrail, it as sortRows };
