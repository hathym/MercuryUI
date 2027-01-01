"use client";
import * as e from "react";
import { useLayoutEffect as t, useRef as n } from "react";
import { Button as r } from "@base-ui/react/button";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { Menu as s } from "@base-ui/react/menu";
import { Popover as c } from "@base-ui/react/popover";
import { Dialog as l } from "@base-ui/react/dialog";
import { Drawer as u } from "@base-ui/react/drawer";
import { AlertDialog as d } from "@base-ui/react/alert-dialog";
import { Select as f } from "@base-ui/react/select";
import { Combobox as p } from "@base-ui/react/combobox";
import { ContextMenu as m } from "@base-ui/react/context-menu";
import { Tooltip as h } from "@base-ui/react/tooltip";
import { Tabs as g } from "@base-ui/react/tabs";
import { Switch as _ } from "@base-ui/react/switch";
import { Toggle as v } from "@base-ui/react/toggle";
import { ToggleGroup as y } from "@base-ui/react/toggle-group";
import { Field as b } from "@base-ui/react/field";
import { Input as x } from "@base-ui/react/input";
import { PasswordFieldPreview as S } from "@base-ui/react/password-field";
import { NumberField as C } from "@base-ui/react/number-field";
import { OTPField as w } from "@base-ui/react/otp-field";
import { Fieldset as T } from "@base-ui/react/fieldset";
import { Form as E } from "@base-ui/react/form";
import { Checkbox as D } from "@base-ui/react/checkbox";
import { Radio as O } from "@base-ui/react/radio";
import { RadioGroup as k } from "@base-ui/react/radio-group";
import { Slider as A } from "@base-ui/react/slider";
import { Accordion as j } from "@base-ui/react/accordion";
import { Collapsible as M } from "@base-ui/react/collapsible";
import { Progress as N } from "@base-ui/react/progress";
import { Meter as P } from "@base-ui/react/meter";
import { Avatar as F } from "@base-ui/react/avatar";
import { ScrollArea as I } from "@base-ui/react/scroll-area";
import { createPortal as L } from "react-dom";
import { Swiper as ee, SwiperSlide as te } from "swiper/react";
import { EffectCards as ne, FreeMode as re, Thumbs as ie, Zoom as ae } from "swiper/modules";
import { PreviewCard as R } from "@base-ui/react/preview-card";
var oe = {
	name: "@mercuryui/ui",
	version: "0.4.0",
	private: !0,
	license: "Apache-2.0",
	type: "module",
	description: "Liquid, tactile React components on Base UI. Internal workspace package consumed as source.",
	exports: {
		".": "./src/index.ts",
		"./tokens.css": "./src/tokens/tokens.css"
	},
	scripts: {
		"build:release": "node ../../scripts/build-ui-release.mjs",
		"pack:release": "node ../../scripts/build-ui-release.mjs --pack"
	},
	sideEffects: ["**/*.css"],
	peerDependencies: {
		react: "^19.0.0",
		"react-dom": "^19.0.0"
	},
	dependencies: {
		"@base-ui/react": "1.10.0",
		swiper: "^14.5.0"
	}
}, se = {
	mode: "system",
	open: {
		response: .27,
		dampingRatio: .82
	},
	close: {
		response: .205,
		dampingRatio: .94
	},
	timeScale: 1
}, ce = () => {}, le = {
	...se,
	resolvedMotion: null,
	performanceDowngraded: !1,
	reportPerformance: ce
}, ue = e.createContext(le), de = /* @__PURE__ */ new Set(), fe = null;
function pe() {
	return typeof matchMedia > "u" ? null : (fe || (fe = matchMedia("(prefers-reduced-motion: reduce)")).addEventListener("change", () => {
		for (let e of de) e();
	}), fe);
}
function me(e) {
	return pe(), de.add(e), () => {
		de.delete(e);
	};
}
function he() {
	return pe()?.matches ?? !1;
}
function ge() {
	return !1;
}
function _e() {
	return e.useSyncExternalStore(me, he, ge);
}
function et(t) {
	let { children: n, mode: r, open: i, close: o, timeScale: s, onStats: c } = t, l = e.useContext(ue), u = _e(), [d, f] = e.useState(!1), p = e.useRef(0), m = e.useCallback((e) => {
		e.mode === "liquid" && e.frames > 4 && e.avgFrameMs > 25 && (p.current += 1, p.current >= 2 && f(!0));
	}, []), h = r ?? l.mode, g = l.performanceDowngraded, _ = d || g, v = h === "system" ? u ? "reduced" : _ ? "plain" : "liquid" : h, y = e.useMemo(() => ({
		mode: h,
		open: i ?? l.open,
		close: o ?? l.close,
		timeScale: s ?? l.timeScale,
		onStats: c ?? l.onStats,
		resolvedMotion: v,
		performanceDowngraded: _,
		reportPerformance: m
	}), [
		h,
		i,
		o,
		s,
		c,
		l,
		v,
		_,
		m
	]);
	return /* @__PURE__ */ a(ue.Provider, {
		value: y,
		children: n
	});
}
function tt() {
	return e.useContext(ue);
}
function z() {
	let t = e.useContext(ue), n = _e();
	return t.resolvedMotion ? t.resolvedMotion : t.mode === "system" ? n ? "reduced" : "liquid" : t.mode;
}
function nt(e, t = 0) {
	return e === "system" ? typeof matchMedia < "u" && matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduced" : t >= 2 ? "plain" : "liquid" : e;
}
// src/motion/sound.ts
var rt = !1, it = null, at = /* @__PURE__ */ new Set();
function ot() {
	return rt;
}
function st(e) {
	if (rt !== e) {
		rt = e;
		try {
			typeof localStorage < "u" && localStorage.setItem("mx-sound", e ? "1" : "0");
		} catch {}
		for (let e of at) e();
	}
}
function ct(e) {
	return at.add(e), () => at.delete(e);
}
function lt() {
	if (typeof window > "u") return null;
	let e = window.AudioContext || window.webkitAudioContext;
	if (!e) return null;
	if (!it) try {
		it = new e();
	} catch {
		return null;
	}
	return it.state === "suspended" && it.resume().catch(() => {}), it;
}
function ut(e = "tap", t = !1) {
	if (!rt && !t) return;
	if (typeof navigator < "u" && typeof navigator.vibrate == "function") try {
		navigator.vibrate(e === "tick" ? 4 : e === "thud" ? 12 : 7);
	} catch {}
	let n = lt();
	if (n) try {
		let t = n.currentTime, r = n.createOscillator(), i = n.createGain();
		switch (r.connect(i), i.connect(n.destination), e) {
			case "tap":
				r.type = "triangle", r.frequency.setValueAtTime(460, t), r.frequency.exponentialRampToValueAtTime(180, t + .038), i.gain.setValueAtTime(.065, t), i.gain.exponentialRampToValueAtTime(1e-4, t + .042), r.start(t), r.stop(t + .045);
				break;
			case "pop":
				r.type = "sine", r.frequency.setValueAtTime(320, t), r.frequency.exponentialRampToValueAtTime(660, t + .055), i.gain.setValueAtTime(.07, t), i.gain.exponentialRampToValueAtTime(1e-4, t + .062), r.start(t), r.stop(t + .065);
				break;
			case "snap":
				r.type = "triangle", r.frequency.setValueAtTime(590, t), r.frequency.exponentialRampToValueAtTime(290, t + .045), i.gain.setValueAtTime(.075, t), i.gain.exponentialRampToValueAtTime(1e-4, t + .05), r.start(t), r.stop(t + .052);
				break;
			case "tick":
				r.type = "sine", r.frequency.setValueAtTime(860, t), r.frequency.exponentialRampToValueAtTime(420, t + .018), i.gain.setValueAtTime(.036, t), i.gain.exponentialRampToValueAtTime(1e-4, t + .02), r.start(t), r.stop(t + .022);
				break;
			case "thud":
				r.type = "sine", r.frequency.setValueAtTime(165, t), r.frequency.exponentialRampToValueAtTime(68, t + .06), i.gain.setValueAtTime(.08, t), i.gain.exponentialRampToValueAtTime(1e-4, t + .068), r.start(t), r.stop(t + .072);
				break;
			case "chime": r.type = "sine", r.frequency.setValueAtTime(523.25, t), r.frequency.setValueAtTime(659.25, t + .06), i.gain.setValueAtTime(.06, t), i.gain.exponentialRampToValueAtTime(1e-4, t + .19), r.start(t), r.stop(t + .2);
		}
	} catch {}
}
// src/motion/spring.ts
var dt = {
	press: 95,
	hover: 180,
	toggle: 290,
	selection: 330,
	popover: 240,
	modal: 420,
	morph: 480
}, ft = {
	out: "cubic-bezier(0.22, 1, 0.36, 1)",
	inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
	press: "cubic-bezier(0.2, 0, 0, 1)"
}, pt = {
	snappy: {
		response: .275,
		dampingRatio: .908
	},
	tactile: {
		response: .335,
		dampingRatio: .831
	},
	selection: {
		response: .375,
		dampingRatio: .853
	},
	popoverOpen: {
		response: .27,
		dampingRatio: .82
	},
	popoverClose: {
		response: .205,
		dampingRatio: .94
	},
	sheet: {
		response: .435,
		dampingRatio: .886
	},
	expressive: {
		response: .495,
		dampingRatio: .842
	},
	gentle: {
		response: .54,
		dampingRatio: .93
	},
	squish: {
		response: .295,
		dampingRatio: .776
	},
	elastic: {
		response: .395,
		dampingRatio: .754
	},
	throw: {
		response: .495,
		dampingRatio: .831
	},
	dial: {
		response: .315,
		dampingRatio: .842
	},
	magnetic: {
		response: .255,
		dampingRatio: .809
	},
	button: {
		response: .285,
		dampingRatio: .798
	},
	switchSnap: {
		response: .345,
		dampingRatio: .787
	},
	sliderDetent: {
		response: .255,
		dampingRatio: .864
	},
	checkboxStamp: {
		response: .315,
		dampingRatio: .743
	},
	inputLift: {
		response: .375,
		dampingRatio: .919
	},
	toastDrop: {
		response: .415,
		dampingRatio: .82
	},
	cardLift: {
		response: .395,
		dampingRatio: .831
	},
	recoil: {
		response: .365,
		dampingRatio: .732
	}
}, mt = 5e-4, ht = .005;
function gt(e, t, n) {
	let r = 2 * Math.PI / Math.max(t.response, .01), i = Math.min(Math.max(t.dampingRatio, .05), 1), a = e.value - e.target, o = e.velocity, s, c;
	if (i < .9999) {
		let e = i * r, t = r * Math.sqrt(1 - i * i), l = Math.exp(-e * n), u = Math.cos(t * n), d = Math.sin(t * n);
		s = l * (a * u + (o + e * a) / t * d), c = l * (o * u - (e * o + r * r * a) / t * d);
	} else {
		let e = Math.exp(-r * n), t = o + r * a;
		s = e * (a + t * n), c = e * (o - r * t * n);
	}
	return e.value = e.target + s, e.velocity = c, Math.abs(s) < mt && Math.abs(c) < ht && (e.value = e.target, e.velocity = 0, !0);
}
function _t(e, t, n = .55) {
	if (t <= 0) return 0;
	let r = e < 0 ? -1 : 1, i = Math.abs(e);
	return r * (i * n * t / (t + n * i));
}
// src/utils/refs.ts
function en(...t) {
	return e.useCallback((e) => {
		let n = [];
		for (let r of t) if (typeof r == "function") {
			let t = r(e);
			n.push(typeof t == "function" ? t : () => r(null));
		} else r && (r.current = e, n.push(() => {
			r.current = null;
		}));
		return () => n.forEach((e) => e());
	}, t);
}
function B(...e) {
	return e.filter(Boolean).join(" ");
}
var tn = {
	toggle: "_toggle_3zapc_2",
	icon: "_icon_3zapc_54",
	sun: "_sun_3zapc_68",
	moon: "_moon_3zapc_78"
}, nn = [
	{
		id: "mint",
		label: "Mint",
		swatchDark: "#65EFBD",
		swatchLight: "#65EFBD"
	},
	{
		id: "tangerine",
		label: "Tangerine",
		swatchDark: "#FF784F",
		swatchLight: "#FF784F"
	},
	{
		id: "butter",
		label: "Butter",
		swatchDark: "#FFE58F",
		swatchLight: "#FFE58F"
	},
	{
		id: "pistachio",
		label: "Pistachio",
		swatchDark: "#E5F5BC",
		swatchLight: "#E5F5BC"
	},
	{
		id: "periwinkle",
		label: "Periwinkle",
		swatchDark: "#B8B8FF",
		swatchLight: "#B8B8FF"
	},
	{
		id: "bubblegum",
		label: "Bubblegum",
		swatchDark: "#FFC9D8",
		swatchLight: "#FFC9D8"
	},
	{
		id: "sky",
		label: "Sky",
		swatchDark: "#AFE4FF",
		swatchLight: "#AFE4FF"
	},
	{
		id: "sage",
		label: "Sage",
		swatchDark: "#C9DCD1",
		swatchLight: "#C9DCD1"
	},
	{
		id: "ink",
		label: "Ink",
		swatchDark: "#F6F6F9",
		swatchLight: "#0B0B0E"
	}
], rn = /* @__PURE__ */ new Set([
	...nn.map((e) => e.id),
	"indigo",
	"emerald",
	"amber",
	"rose",
	"violet",
	"mono"
]), an = "mx-theme", on = "mx-accent", sn = "mx-density", cn = "mx-expression", ln = e.createContext({
	theme: "light",
	resolvedTheme: "light",
	setTheme: () => {},
	toggleTheme: () => {},
	accent: "mint",
	setAccent: () => {},
	customAccent: null,
	setCustomAccent: () => {},
	density: "default",
	setDensity: () => {},
	expression: "expressive",
	setExpression: () => {},
	sound: !1,
	setSound: () => {},
	styleMode: "expressive",
	setStyleMode: () => {}
}), un = e.createContext(null);
function dn(e) {
	if (typeof localStorage > "u") return e;
	try {
		let e = localStorage.getItem(an);
		if (e === "dark" || e === "light" || e === "system") return e;
	} catch {}
	return e;
}
function fn(e) {
	if (typeof localStorage > "u") return e;
	try {
		let e = localStorage.getItem(on);
		if (e && rn.has(e)) return e;
	} catch {}
	return e;
}
function pn(e) {
	if (typeof localStorage > "u") return e;
	try {
		let e = localStorage.getItem(sn);
		if (e === "compact" || e === "default" || e === "comfortable") return e;
	} catch {}
	return e;
}
function mn(e) {
	if (typeof localStorage > "u") return e;
	try {
		let e = localStorage.getItem(cn);
		if (e === "essential" || e === "expressive" || e === "experimental") return e;
		if (localStorage.getItem("mx-style-mode") === "restrained") return "essential";
	} catch {}
	return e;
}
function hn({ defaultTheme: t = "system", defaultAccent: n = "mint", defaultDensity: r = "default", defaultExpression: i, defaultStyleMode: o = "expressive", children: s }) {
	let c = i ?? (o === "restrained" ? "essential" : "expressive"), [l, u] = e.useState(t), [d, f] = e.useState(n), [p, m] = e.useState(null), [h, g] = e.useState(r), [_, v] = e.useState(c), [y, b] = e.useState("light"), x = l === "system" ? y : l, S = _ === "essential" ? "restrained" : "expressive";
	e.useLayoutEffect(() => {
		let e = dn(t);
		u((t) => t === e ? t : e);
		let i = fn(n);
		f((e) => e === i ? e : i);
		let a = pn(r);
		g((e) => e === a ? e : a);
		let o = mn(c);
		v((e) => e === o ? e : o);
	}, []), e.useLayoutEffect(() => {
		if (typeof matchMedia > "u") return;
		let e = matchMedia("(prefers-color-scheme: dark)"), t = () => b(e.matches ? "dark" : "light");
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []), e.useLayoutEffect(() => {
		let e = document.documentElement;
		l === "system" ? e.removeAttribute("data-theme") : e.setAttribute("data-theme", l), d === "mint" ? e.removeAttribute("data-accent") : e.setAttribute("data-accent", d), p ? e.style.setProperty("--mx-color-accent", p) : e.style.removeProperty("--mx-color-accent"), h === "default" ? e.removeAttribute("data-density") : e.setAttribute("data-density", h), e.setAttribute("data-expression", _), _ === "essential" ? e.setAttribute("data-style", "restrained") : e.removeAttribute("data-style");
		let t = document.querySelector("meta[name=\"theme-color\"]");
		t && t.setAttribute("content", x === "dark" ? "#08080A" : "#F6F6F9");
	}, [
		l,
		x,
		d,
		p,
		h,
		_
	]);
	let C = e.useCallback((e) => {
		u(e);
		try {
			localStorage.setItem(an, e);
		} catch {}
	}, []), w = e.useCallback(() => {
		C(x === "dark" ? "light" : "dark");
	}, [x, C]), T = e.useCallback((e) => {
		m(null), f(e);
		try {
			localStorage.setItem(on, e);
		} catch {}
	}, []), E = e.useCallback((e) => {
		m(e);
	}, []), D = e.useCallback((e) => {
		g(e);
		try {
			localStorage.setItem(sn, e);
		} catch {}
	}, []), O = e.useCallback((e) => {
		v(e);
		try {
			localStorage.setItem(cn, e);
		} catch {}
	}, []), k = e.useCallback((e) => {
		O(e === "restrained" ? "essential" : "expressive");
	}, [O]), A = e.useSyncExternalStore(ct, ot, () => !1), j = e.useCallback((e) => {
		st(e), e && ut("pop", !0);
	}, []), M = e.useMemo(() => ({
		theme: l,
		resolvedTheme: x,
		setTheme: C,
		toggleTheme: w,
		accent: d,
		setAccent: T,
		customAccent: p,
		setCustomAccent: E,
		density: h,
		setDensity: D,
		expression: _,
		setExpression: O,
		sound: A,
		setSound: j,
		styleMode: S,
		setStyleMode: k
	}), [
		l,
		x,
		C,
		w,
		d,
		T,
		p,
		E,
		h,
		D,
		_,
		O,
		A,
		j,
		S,
		k
	]);
	return /* @__PURE__ */ a(ln.Provider, {
		value: M,
		children: s
	});
}
function gn() {
	return e.useContext(ln);
}
function _n(t) {
	let n = e.useContext(un), { expression: r } = e.useContext(ln);
	return t ?? n ?? r;
}
function er({ level: e, children: t, style: n, ...r }) {
	return /* @__PURE__ */ a(un.Provider, {
		value: e,
		children: /* @__PURE__ */ a("div", {
			...r,
			"data-expression": e,
			style: {
				display: "contents",
				...n
			},
			children: t
		})
	});
}
function tr({ className: e }) {
	return /* @__PURE__ */ o("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.9",
		strokeLinecap: "round",
		className: e,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ a("circle", {
			cx: "10",
			cy: "10",
			r: "3.6",
			fill: "currentColor",
			stroke: "none"
		}), /* @__PURE__ */ a("path", { d: "M10 2.3v2M10 15.7v2M2.3 10h2M15.7 10h2M4.6 4.6l1.4 1.4M14 14l1.4 1.4M15.4 4.6L14 6M6 14l-1.4 1.4" })]
	});
}
function nr({ className: e }) {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "currentColor",
		className: e,
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M15.8 11.7A6.2 6.2 0 0 1 8.3 4.2a6.4 6.4 0 1 0 7.5 7.5z" })
	});
}
function rr({ className: e }) {
	let { resolvedTheme: t, toggleTheme: n } = gn(), r = t === "dark" ? "Switch to light theme" : "Switch to dark theme";
	return /* @__PURE__ */ o("button", {
		type: "button",
		"data-theme": t,
		"aria-label": r,
		title: r,
		onClick: n,
		className: B(tn.toggle, e),
		children: [/* @__PURE__ */ a(tr, { className: B(tn.icon, tn.sun) }), /* @__PURE__ */ a(nr, { className: B(tn.icon, tn.moon) })]
	});
}
// src/motion/physics.ts
function ir(e = .72) {
	let t = 0, n = 0, r = 0, i = !1;
	return {
		push(a, o = performance.now()) {
			if (!i) {
				t = a, n = o, r = 0, i = !0;
				return;
			}
			let s = (o - n) / 1e3;
			if (s > .002 && s < .2) {
				let n = (a - t) / s;
				r = r * (1 - e) + n * e;
			} else s >= .2 && (r = 0);
			t = a, n = o;
		},
		getVelocity() {
			return r;
		},
		reset(e = 0, a = performance.now()) {
			t = e, n = a, r = 0, i = !0;
		}
	};
}
function ar(e, t, n = .996) {
	let r = Math.max(.9, Math.min(.999, n));
	return e + t / 1e3 * (r / (1 - r)) * .45;
}
function or(e, t) {
	if (t.length === 0) return e;
	let n = t[0], r = Math.abs(e - n);
	for (let i = 1; i < t.length; i++) {
		let a = Math.abs(e - t[i]);
		a < r && (r = a, n = t[i]);
	}
	return n;
}
function sr(e, t, n, r = 48, i = .55) {
	return e < t ? {
		value: t,
		overscroll: _t(e - t, r, i)
	} : e > n ? {
		value: n,
		overscroll: _t(e - n, r, i)
	} : {
		value: e,
		overscroll: 0
	};
}
function cr(e) {
	return e === "essential" ? .35 : e === "experimental" ? 1.45 : 1;
}
var lr = 95;
function ur(t, n) {
	let r = z(), i = _n(n?.expression), a = e.useRef(r);
	a.current = r;
	let o = e.useRef(i);
	o.current = i;
	let s = n?.maxTilt ?? 5, c = n?.maxShift ?? 3, l = n?.sound ?? "tap";
	e.useEffect(() => {
		let e = t.current;
		if (!e) return;
		let n = 0, r = 0, i = !1, u = () => e.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]"), d = (t, n) => {
			let r = e.getBoundingClientRect();
			if (r.width <= 0 || r.height <= 0) return;
			let i = Math.max(-1, Math.min(1, (t - r.left) / r.width * 2 - 1)), l = Math.max(-1, Math.min(1, (n - r.top) / r.height * 2 - 1)), u = a.current === "reduced" ? 0 : cr(o.current);
			e.style.setProperty("--mx-press-x", `${((i + 1) * 50).toFixed(1)}%`), e.style.setProperty("--mx-press-y", `${((l + 1) * 50).toFixed(1)}%`), e.style.setProperty("--mx-press-dx", `${(i * c * u).toFixed(2)}px`), e.style.setProperty("--mx-press-dy", `${(l * c * u).toFixed(2)}px`), e.style.setProperty("--mx-press-rx", `${(-l * s * u).toFixed(2)}deg`), e.style.setProperty("--mx-press-ry", `${(i * s * u).toFixed(2)}deg`);
		}, f = () => {
			e.style.removeProperty("--mx-press-dx"), e.style.removeProperty("--mx-press-dy"), e.style.removeProperty("--mx-press-rx"), e.style.removeProperty("--mx-press-ry");
		}, p = (t, a) => {
			window.clearTimeout(r), n = performance.now(), i = !0, ut(l), t !== void 0 && a !== void 0 && d(t, a), e.setAttribute("data-pressing", "");
		}, m = () => {
			if (!i && !e.hasAttribute("data-pressing")) return;
			i = !1, window.clearTimeout(r);
			let t = performance.now() - n, a = Math.max(0, lr - t);
			r = window.setTimeout(() => {
				e.removeAttribute("data-pressing"), f();
			}, a);
		}, h = (e) => {
			e.button !== 0 || u() || p(e.clientX, e.clientY);
		}, g = (e) => {
			i && d(e.clientX, e.clientY);
		}, _ = () => m(), v = () => m(), y = () => {
			i && m();
		}, b = (e) => {
			e.repeat || u() || (e.key === " " && p(), e.key === "Enter" && (p(), m()));
		}, x = (e) => {
			e.key === " " && m();
		};
		return e.addEventListener("pointerdown", h), e.addEventListener("pointermove", g), e.addEventListener("pointerup", _), e.addEventListener("pointercancel", v), e.addEventListener("pointerleave", y), e.addEventListener("keydown", b), e.addEventListener("keyup", x), e.addEventListener("blur", v), () => {
			window.clearTimeout(r), e.removeEventListener("pointerdown", h), e.removeEventListener("pointermove", g), e.removeEventListener("pointerup", _), e.removeEventListener("pointercancel", v), e.removeEventListener("pointerleave", y), e.removeEventListener("keydown", b), e.removeEventListener("keyup", x), e.removeEventListener("blur", v);
		};
	}, [
		t,
		s,
		c,
		l
	]);
}
function dr(t, n) {
	let r = z(), i = _n(n?.expression), a = n?.strength ?? 8;
	e.useEffect(() => {
		let e = t.current;
		if (!e) return;
		let n = r === "reduced" ? 0 : cr(i);
		if (n <= 0 || i === "essential") {
			e.style.removeProperty("--mx-mag-x"), e.style.removeProperty("--mx-mag-y");
			return;
		}
		let o = (t) => {
			if (t.pointerType !== "mouse" && t.pointerType !== "pen") return;
			let r = e.getBoundingClientRect();
			if (r.width <= 0 || r.height <= 0) return;
			let i = ((t.clientX - r.left) / r.width - .5) * 2, o = ((t.clientY - r.top) / r.height - .5) * 2;
			e.style.setProperty("--mx-mag-x", `${(i * a * n).toFixed(2)}px`), e.style.setProperty("--mx-mag-y", `${(o * a * n).toFixed(2)}px`);
		}, s = () => {
			e.style.setProperty("--mx-mag-x", "0px"), e.style.setProperty("--mx-mag-y", "0px");
		};
		return e.addEventListener("pointermove", o), e.addEventListener("pointerleave", s), () => {
			e.removeEventListener("pointermove", o), e.removeEventListener("pointerleave", s);
		};
	}, [
		t,
		r,
		i,
		a
	]);
}
var fr = {
	button: "_button_q1m49_2",
	content: "_content_q1m49_225",
	mxBtnSwap: "_mxBtnSwap_q1m49_312",
	label: "_label_q1m49_236",
	iconLead: "_iconLead_q1m49_242",
	iconTrail: "_iconTrail_q1m49_243",
	spinner: "_spinner_q1m49_269",
	mxBtnSpin: "_mxBtnSpin_q1m49_312",
	successPath: "_successPath_q1m49_282",
	mxBtnCheckDraw: "_mxBtnCheckDraw_q1m49_312"
};
// src/button/Button.tsx
function pr() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 18 18",
		width: "17",
		height: "17",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.4",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: fr.successSvg,
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", {
			d: "M3.8 9.4l3.4 3.4 7-7.4",
			pathLength: 100,
			className: fr.successPath
		})
	});
}
function V(t) {
	let { variant: n = "neutral", shape: s = "pill", size: c = "md", radius: l, loading: u = !1, status: d, loadingLabel: f, successLabel: p, material: m, expression: h, leftIcon: g, rightIcon: _, fullWidth: v = !1, disabled: y, children: b, className: x, ref: S, ...C } = t, w = e.useRef(null), T = en(S, w);
	ur(w, {
		maxTilt: 2,
		maxShift: 1.5,
		expression: h
	});
	let E = d ?? (u ? "loading" : "idle");
	return /* @__PURE__ */ a(r, {
		"data-variant": n === "primary" ? "accent" : n === "secondary" ? "neutral" : n,
		"data-shape": s,
		"data-size": c,
		"data-radius": l,
		"data-material": m,
		"data-expression": h,
		"data-state": E,
		"data-loading": E === "loading" ? "" : void 0,
		"data-full": v ? "" : void 0,
		"aria-busy": E === "loading" || void 0,
		disabled: !!(y || E === "loading"),
		...C,
		ref: T,
		className: B(fr.button, x),
		children: /* @__PURE__ */ o("span", {
			className: fr.content,
			children: [
				E === "loading" && /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("span", {
					className: fr.spinner,
					"aria-hidden": "true"
				}), f === void 0 ? b && /* @__PURE__ */ a("span", {
					className: fr.label,
					children: b
				}) : /* @__PURE__ */ a("span", {
					className: fr.label,
					children: f
				})] }),
				E === "success" && /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a(pr, {}), /* @__PURE__ */ a("span", {
					className: fr.label,
					children: p ?? b ?? "Done"
				})] }),
				E === "error" && /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ o("svg", {
					viewBox: "0 0 18 18",
					width: "16",
					height: "16",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.2",
					strokeLinecap: "round",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ a("circle", {
						cx: "9",
						cy: "9",
						r: "6.5"
					}), /* @__PURE__ */ a("path", { d: "M9 5.8v3.6M9 12.2h.01" })]
				}), /* @__PURE__ */ a("span", {
					className: fr.label,
					children: b ?? "Retry"
				})] }),
				E === "idle" && /* @__PURE__ */ o(i, { children: [
					g && /* @__PURE__ */ a("span", {
						className: fr.iconLead,
						children: g
					}),
					b != null && /* @__PURE__ */ a("span", {
						className: fr.label,
						children: b
					}),
					_ && /* @__PURE__ */ a("span", {
						className: fr.iconTrail,
						children: _
					})
				] })
			]
		}, E)
	});
}
var mr = { layer: "_layer_11dan_2" }, hr = e.forwardRef(function({ id: t }, n) {
	let r = e.useRef(null), i = e.useRef(null), s = e.useRef(null), c = e.useRef(null), l = e.useRef(null);
	e.useImperativeHandle(n, () => ({
		get svg() {
			return r.current;
		},
		get path() {
			return i.current;
		},
		get grad() {
			return s.current;
		},
		get stop0() {
			return c.current;
		},
		get stop1() {
			return l.current;
		}
	}));
	let u = `mx-neck-${t}`;
	return /* @__PURE__ */ o("svg", {
		ref: r,
		className: mr.layer,
		"aria-hidden": "true",
		width: "1",
		height: "1",
		children: [/* @__PURE__ */ a("defs", { children: /* @__PURE__ */ o("linearGradient", {
			ref: s,
			id: u,
			gradientUnits: "userSpaceOnUse",
			children: [/* @__PURE__ */ a("stop", {
				ref: c,
				offset: "0%",
				stopColor: "var(--mx-color-surface)"
			}), /* @__PURE__ */ a("stop", {
				ref: l,
				offset: "100%",
				stopColor: "var(--mx-color-surface)"
			})]
		}) }), /* @__PURE__ */ a("path", {
			ref: i,
			fill: `url(#${u})`
		})]
	});
}), gr = { pill: "_pill_1iipd_2" };
// src/highlight/GlidingHighlight.tsx
function _r({ containerRef: t, selector: n = "[data-highlighted]" }) {
	let r = e.useRef(null);
	return e.useEffect(() => {
		let e = t.current, i = r.current;
		if (!e || !i) return;
		let a = !1, o = (t) => {
			if (!t || !e.contains(t)) {
				i.style.opacity = "0", a = !1;
				return;
			}
			let n = t.offsetLeft, r = t.offsetTop, o = t.offsetWidth, s = t.offsetHeight;
			if (a) i.style.width = `${o}px`, i.style.height = `${s}px`, i.style.transform = `translate3d(${n}px, ${r}px, 0)`;
			else {
				let e = i.style.transition;
				i.style.transition = "none", i.style.width = `${o}px`, i.style.height = `${s}px`, i.style.transform = `translate3d(${n}px, ${r}px, 0)`, i.getBoundingClientRect(), i.style.transition = e;
			}
			i.style.opacity = "1", a = !0;
		}, s = () => {
			let t = e.querySelector(n);
			o(t);
		}, c = new MutationObserver(s);
		c.observe(e, {
			subtree: !0,
			attributes: !0,
			attributeFilter: ["data-highlighted"]
		});
		let l = typeof ResizeObserver < "u" ? new ResizeObserver(s) : null;
		l?.observe(e);
		let u = () => o(null), d = (e) => {
			let t = e.target?.closest("[role=\"menuitem\"], [role=\"option\"], [data-row]");
			t && o(t);
		};
		return e.addEventListener("pointerleave", u), e.addEventListener("pointerdown", d), s(), () => {
			c.disconnect(), l?.disconnect(), e.removeEventListener("pointerleave", u), e.removeEventListener("pointerdown", d);
		};
	}, [t, n]), /* @__PURE__ */ a("div", {
		ref: r,
		className: gr.pill,
		"aria-hidden": "true"
	});
}
// src/goo/neck.ts
var H = (e, t, n) => e < t ? t : e > n ? n : e, ei = (e, t, n) => e + (t - e) * n;
function ti(e, t, n, r, i, a, o) {
	let s = e.width / 2, c = e.height / 2, l = H(t, 0, s), u = H(n, 0, c), d = H(r, 0, s), f = H(i, 0, c), p = (e.left + e.right) / 2, m = Math.max(0, s - l), h = Math.max(0, s - d), g = H(a, p - (m + l * .88), p + (h + d * .88)), _ = g - p, v = Math.abs(_), y = _ >= 0 ? 1 : -1, b = y < 0 ? l : d, x = y < 0 ? u : f, S = y < 0 ? m : h, C = o === "bottom" ? e.bottom : e.top, w = o === "bottom" ? 1 : -1;
	if (v <= S || b < .5 || x < .5) return {
		x: g,
		y: C,
		tx: -y,
		ty: 0,
		nx: 0,
		ny: w
	};
	let T = H(v - S, 0, b * .96), E = T / b, D = Math.sqrt(Math.max(1e-4, 1 - E * E)) * x, O = (o === "bottom" ? e.bottom - x : e.top + x) + w * D, k = y * T / (b * b), A = w * D / (x * x), j = Math.hypot(k, A) || 1, M = k / j, N = A / j, P = -y * N * w, F = y * M * w;
	return P * y > 0 && (P = -P, F = -F), {
		x: g,
		y: O,
		tx: P,
		ty: F,
		nx: M,
		ny: N
	};
}
function ni(e, t, n, r, i, a, o) {
	let s = H(o, 0, 1), c = a === "left" || a === "right", l = a === "top" || a === "left", u = (e) => !c && !l ? e : !c && l ? {
		left: e.left,
		top: -e.bottom,
		right: e.right,
		bottom: -e.top,
		width: e.width,
		height: e.height
	} : c && !l ? {
		left: e.top,
		top: e.left,
		right: e.bottom,
		bottom: e.right,
		width: e.height,
		height: e.width
	} : {
		left: e.top,
		top: -e.right,
		right: e.bottom,
		bottom: -e.left,
		width: e.height,
		height: e.width
	}, d = (e, t) => !c && !l ? [e, t] : !c && l ? [e, -t] : c && !l ? [t, e] : [-t, e], f = u(e), p = u(n), [m, h] = a === "bottom" ? [t.bl, t.br] : a === "top" ? [t.tl, t.tr] : a === "right" ? [t.tr, t.br] : [t.tl, t.bl], g = H(m, 0, f.width / 2), _ = H(m, 0, f.height / 2), v = H(h, 0, f.width / 2), y = H(h, 0, f.height / 2), b = Math.max(g, v), x = Math.max(_, y), S = c ? i : r, C = c ? r : i, w = .62;
	if (s <= .005) return {
		path: null,
		bounds: null,
		opacity: 0,
		connected: !0
	};
	let T = p.top - f.bottom, E = Math.max(f.left, p.left), D = Math.min(f.right, p.right), O = D > E ? (E + D) / 2 : (f.left + f.right) / 2, k = Math.max(4, Math.min(f.width / 2 - 1.5, Math.max(f.width / 2 - g, 0) + g * .84)), A = Math.max(4, Math.min(f.width / 2 - 1.5, Math.max(f.width / 2 - v, 0) + v * .84)), j = Math.min(k, A), M = Math.max(4, Math.min(p.width / 2 - 1.5, Math.max(p.width / 2 - S, 0) + S * .84)), N = Math.min(j, M), P = (e, t) => {
		let [n, r] = d(e, t);
		return `${n.toFixed(1)} ${r.toFixed(1)}`;
	}, F = (e, t) => {
		let n = 1e400, r = 1e400, i = -1e400, a = -1e400;
		for (let o = 0; o < e.length; o++) {
			let [s, c] = d(e[o], t[o]);
			s < n && (n = s), c < r && (r = c), s > i && (i = s), c > a && (a = c);
		}
		return {
			left: n - 4,
			top: r - 4,
			right: i + 4,
			bottom: a + 4,
			width: i - n + 8,
			height: a - r + 8
		};
	}, I = H(O, f.left + Math.min(b, f.width / 2), f.right - Math.min(b, f.width / 2)), L = f.bottom - Math.min(f.height / 2, Math.max(x, 8)), ee = H(O, p.left + Math.min(S, p.width / 2), p.right - Math.min(S, p.width / 2)), te = p.top + Math.min(p.height / 2, Math.max(C, 10));
	if (s < w) {
		let e = 1 - H(s / w, 0, 1), t = .6, n = e ** .52, r = H(N * ei(.32, .88, n), 5, j), i = H(N * ei(.28, .92, n), 5, M), a = ti(f, g, _, v, y, O - r, "bottom"), o = ti(f, g, _, v, y, O + r, "bottom"), c = ti(p, S, C, S, C, O - i, "top"), l = ti(p, S, C, S, C, O + i, "top");
		if (Math.min(c.y - a.y, l.y - o.y) <= 2.5) {
			let e = p.bottom - f.bottom;
			if (e <= 1) return {
				path: null,
				bounds: null,
				opacity: 0,
				connected: !0
			};
			let n = H(e * .62, 3, Math.min(20, p.height * .45)), r = H(f.bottom + n, p.top + 1, p.bottom - Math.min(C * .45, 8)), i = (e) => {
				let t = p.width / 2, n = p.height / 2, i = (p.left + p.right) / 2, a = H(S, 0, t), o = H(C, 0, n), s = p.top + o, c = p.bottom - o;
				if (r < s && o > .5 && a > .5) {
					let n = H((s - r) / o, 0, .96), c = Math.sqrt(Math.max(1e-4, 1 - n * n)), l = i + e * (Math.max(0, t - a) + a * c), u = e * c / a, d = -n / o, f = -e * d, p = e * u;
					p < 0 && (f = -f, p = -p);
					let m = Math.hypot(f, p) || 1;
					return {
						x: l,
						y: r,
						tx: f / m,
						ty: p / m
					};
				}
				if (r > c && o > .5 && a > .5) {
					let n = H((r - c) / o, 0, .96), s = Math.sqrt(Math.max(1e-4, 1 - n * n)), l = i + e * (Math.max(0, t - a) + a * s), u = e * s / a, d = n / o, f = -e * d, p = e * u;
					p < 0 && (f = -f, p = -p);
					let m = Math.hypot(f, p) || 1;
					return {
						x: l,
						y: r,
						tx: f / m,
						ty: p / m
					};
				}
				return {
					x: i + e * t,
					y: r,
					tx: 0,
					ty: 1
				};
			}, a = i(-1), o = i(1), s = H(e * .85, 8, 22), c = ti(f, g, _, v, y, a.x - s, "bottom"), l = ti(f, g, _, v, y, o.x + s, "bottom"), u = c.x - c.nx * t, d = c.y - c.ny * t, m = l.x - l.nx * t, h = l.y - l.ny * t, b = Math.min(s * .55, 8), x = (a.x - u) * c.tx + (a.y - d) * c.ty >= 0 ? 1 : -1, w = (o.x - m) * l.tx + (o.y - h) * l.ty >= 0 ? 1 : -1, T = ei(a.x, u, .34), E = Math.min(a.y - 1, ei(d, a.y, .62)), D = ei(o.x, m, .34), O = Math.min(o.y - 1, ei(h, o.y, .62)), k = Math.max(L + 2, a.y - 2);
			return {
				path: [
					`M ${P(I, L)}`,
					`L ${P(u, d)}`,
					`C ${P(u + c.tx * x * b, d + c.ty * x * b)}, ${P(T, E)}, ${P(a.x, a.y)}`,
					`L ${P(ee, k)}`,
					`L ${P(o.x, o.y)}`,
					`C ${P(D, O)}, ${P(m + l.tx * w * b, h + l.ty * w * b)}, ${P(m, h)}`,
					"Z"
				].join(" "),
				bounds: F([
					u,
					m,
					a.x,
					o.x
				], [
					L,
					d,
					h,
					a.y,
					o.y,
					k
				]),
				opacity: 1,
				connected: !0
			};
		}
		let u = {
			x: a.x - a.nx * t,
			y: a.y - a.ny * t,
			tx: a.tx,
			ty: a.ty
		}, d = {
			x: o.x - o.nx * t,
			y: o.y - o.ny * t,
			tx: o.tx,
			ty: o.ty
		}, m = {
			x: c.x - c.nx * t,
			y: c.y - c.ny * t,
			tx: c.tx,
			ty: c.ty
		}, h = {
			x: l.x - l.nx * t,
			y: l.y - l.ny * t,
			tx: l.tx,
			ty: l.ty
		}, b = (Math.max(u.y, d.y) + Math.min(m.y, h.y)) * .5, x = Math.min(Math.abs(d.x - u.x) / 2, Math.abs(h.x - m.x) / 2), E = T <= 2 ? H(.68 + .24 * e, .45, .92) : H(.14 + .72 * e ** 1.5, .1, .88), D = Math.max(1.5, x * E), k = O - D, A = O + D, ne = Math.max(1, b - u.y), re = Math.max(1, b - d.y), ie = Math.max(1, m.y - b), ae = Math.max(1, h.y - b), R = (e, t, n, r) => {
			let i = Math.min(Math.hypot(e, t) * .56, t * 1.12), a = n * r;
			return a > .01 ? Math.min(i, t / a) : i;
		}, oe = R(k - u.x, ne, u.ty, 1), se = R(d.x - A, re, d.ty, 1), ce = R(k - m.x, ie, m.ty, -1), le = R(h.x - A, ae, h.ty, -1), ue = u.x + u.tx * oe, de = u.y + u.ty * oe, fe = k, pe = b - ne * .48, me = k, he = b + ie * .48, ge = m.x + m.tx * ce, _e = m.y + m.ty * ce, et = h.x + h.tx * le, tt = h.y + h.ty * le, z = A, nt = b + ae * .48, rt = A, it = b - re * .48, at = d.x + d.tx * se, ot = d.y + d.ty * se;
		return {
			path: [
				`M ${P(I, L)}`,
				`L ${P(u.x, u.y)}`,
				`C ${P(ue, de)}, ${P(fe, pe)}, ${P(k, b)}`,
				`C ${P(me, he)}, ${P(ge, _e)}, ${P(m.x, m.y)}`,
				`L ${P(ee, te)}`,
				`L ${P(h.x, h.y)}`,
				`C ${P(et, tt)}, ${P(z, nt)}, ${P(A, b)}`,
				`C ${P(rt, it)}, ${P(at, ot)}, ${P(d.x, d.y)}`,
				"Z"
			].join(" "),
			bounds: F([
				u.x,
				d.x,
				m.x,
				h.x,
				k,
				A,
				ue,
				at,
				ge,
				et
			], [
				L,
				te,
				u.y,
				d.y,
				m.y,
				h.y,
				b
			]),
			opacity: 1,
			connected: !0
		};
	}
	if (s < .78 && T > 2) {
		let e = 1 - (s - w) / .16000000000000003, t = e * e, n = Math.min(T * .36, 5), r = n * t, i = n * .9 * t, a = H(N * .32 * ei(.55, 1, e), 5, Math.min(j, M)), o = ti(f, g, _, v, y, O - a, "bottom"), c = ti(f, g, _, v, y, O + a, "bottom"), l = ti(p, S, C, S, C, O - a, "top"), u = ti(p, S, C, S, C, O + a, "top"), d = Math.max(o.y, c.y) + r, m = Math.min(l.y, u.y) - i;
		return {
			path: [
				`M ${P(I, L)}`,
				`L ${P(o.x, o.y)}`,
				`C ${P(o.x + o.tx * a * .42, o.y + o.ty * a * .42)}, ${P(O - a * .3, d)}, ${P(O, d)}`,
				`C ${P(O + a * .3, d)}, ${P(c.x + c.tx * a * .42, c.y + c.ty * a * .42)}, ${P(c.x, c.y)}`,
				"Z",
				`M ${P(ee, te)}`,
				`L ${P(l.x, l.y)}`,
				`C ${P(l.x + l.tx * a * .42, l.y + l.ty * a * .42)}, ${P(O - a * .3, m)}, ${P(O, m)}`,
				`C ${P(O + a * .3, m)}, ${P(u.x + u.tx * a * .42, u.y + u.ty * a * .42)}, ${P(u.x, u.y)}`,
				"Z"
			].join(" "),
			bounds: F([
				o.x,
				c.x,
				l.x,
				u.x
			], [
				L,
				te,
				d,
				m
			]),
			opacity: H(e * 1.4, 0, 1),
			connected: !1
		};
	}
	return {
		path: null,
		bounds: null,
		opacity: 0,
		connected: !1
	};
}
// src/morph/useLiquidMorph.ts
function ri(e) {
	return !!(!e || e === "transparent" || /rgba\([^,]+,[^,]+,[^,]+,\s*0(\.0+)?\s*\)/i.test(e) || /\/\s*0(\.0+)?\s*\)/.test(e));
}
function ii(e) {
	let t = e.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/i);
	return t ? [
		Number(t[1]),
		Number(t[2]),
		Number(t[3]),
		t[4] === void 0 ? 1 : Number(t[4])
	] : null;
}
function ai(e, t) {
	if (ri(e) || ri(t)) return !1;
	if (e === t) return !0;
	let n = ii(e), r = ii(t);
	if (!n || !r || n[3] < .92 || r[3] < .92 || Math.max(Math.abs(n[0] - r[0]), Math.abs(n[1] - r[1]), Math.abs(n[2] - r[2])) > 38) return !1;
	let i = Math.max(n[0], n[1], n[2]) - Math.min(n[0], n[1], n[2]), a = Math.max(r[0], r[1], r[2]) - Math.min(r[0], r[1], r[2]);
	return Math.abs(i - a) <= 20;
}
function oi(e) {
	let t = e.getAttribute("data-side");
	return t === "top" || t === "bottom" || t === "left" || t === "right" ? t : t === "inline-start" ? "left" : t === "inline-end" ? "right" : "bottom";
}
function si(e, t) {
	let n = getComputedStyle(e), r = Math.min(t.width, t.height) / 2, i = (e) => {
		let t = parseFloat(e);
		return Number.isFinite(t) ? Math.min(t, r) : 0;
	};
	return {
		tl: i(n.borderTopLeftRadius),
		tr: i(n.borderTopRightRadius),
		br: i(n.borderBottomRightRadius),
		bl: i(n.borderBottomLeftRadius)
	};
}
var ci = (e, t, n) => e < t ? t : e > n ? n : e, li = (e, t, n) => e + (t - e) * n, ui = (e, t, n) => {
	let r = ci((n - e) / (t - e), 0, 1);
	return r * r * (3 - 2 * r);
};
function di(t, n, r) {
	let i = z(), a = t !== void 0, [o, s] = e.useState(n), c = a ? t : o, l = e.useRef(null), u = e.useRef(null), d = e.useRef(null), f = e.useId().replace(/:/g, ""), p = e.useRef({
		value: +!!c,
		velocity: 0,
		target: +!!c
	}), m = e.useRef(!1), [h, g] = e.useState(0), _ = e.useMemo(() => ({
		get current() {
			return u.current;
		},
		set current(e) {
			u.current = e, r && (r.current = e);
		}
	}), [r]), v = e.useCallback((e, t) => {
		t.trigger instanceof HTMLElement && (l.current = t.trigger), !e && i !== "reduced" ? (t.preventUnmountOnClose(), m.current = !0) : e && (m.current = !1);
	}, [i]), y = e.useCallback((e, t) => {
		t ? e || (m.current = !1) : (a || s(e), g((e) => e + 1));
	}, [a]);
	return {
		controller: e.useMemo(() => ({
			open: c,
			triggerRef: l,
			actionsRef: _,
			gooRef: d,
			gooId: f,
			resolvedMotion: i,
			springRef: p,
			closingRef: m,
			startVersion: h,
			beginOpenChange: v
		}), [
			c,
			_,
			f,
			i,
			h,
			v
		]),
		commitOpenChange: y
	};
}
function fi(t, n, r) {
	let i = tt(), a = e.useContext(ue).reportPerformance, o = e.useRef(0), s = e.useRef(null), c = e.useRef(!1), l = e.useRef(!1), u = e.useRef(""), d = e.useRef(t.open);
	d.current = t.open;
	let f = e.useRef(t.resolvedMotion);
	f.current = t.resolvedMotion;
	let p = e.useRef(i);
	p.current = i;
	let { popupRef: m, surfaceRef: h, clipRef: g, contentRef: _ } = r, v = e.useCallback(() => {
		let e = t.gooRef.current;
		e?.svg && e.path && (e.svg.style.opacity = "0", e.path.removeAttribute("d"));
	}, [t.gooRef]), y = e.useCallback((e, n = e) => {
		let r = m.current, i = t.triggerRef.current;
		c.current !== e && (c.current = e, e ? r?.setAttribute("data-morphing", "") : r?.removeAttribute("data-morphing")), l.current !== n && (l.current = n, n ? i?.setAttribute("data-morphing", "") : i?.removeAttribute("data-morphing"));
	}, [t.triggerRef, m]), b = e.useCallback(() => {
		let e = m.current, r = h.current, i = n?.current ?? e?.parentElement ?? null, a = t.triggerRef.current;
		if (!e || !r || !i || !a) return null;
		let o = i.style.transform, c = i.style.top, l = i.style.left, u = !o || o === "translate(0px, 0px)" || o === "translate3d(0px, 0px, 0px)", d = a.getBoundingClientRect(), f = i.getBoundingClientRect();
		if (f.width < 1 || f.height < 1 || u && f.left === 0 && f.top === 0 && (d.left > 40 || d.top > 40)) return null;
		let p = oi(i), g = si(a, d), _ = Math.max(g.tl, g.tr, g.br, g.bl), v = function(e, t) {
			let n = parseFloat(getComputedStyle(e).borderTopLeftRadius), r = Math.min(t.width, t.height) / 2;
			return Number.isFinite(n) ? Math.min(n, r) : 0;
		}(e, f), y = getComputedStyle(a).backgroundColor, b = getComputedStyle(r).backgroundColor, x = !ri(y) && !ri(b), S = {
			tRect: d,
			pRect: f,
			side: p,
			posTransform: o,
			posTop: c,
			posLeft: l,
			tCorners: g,
			tRadius: _,
			pRadius: v,
			triggerBg: y,
			surfaceBg: b,
			opaquePair: x,
			sameSurface: x && ai(y, b)
		};
		return s.current = S, S;
	}, [
		t.triggerRef,
		m,
		n,
		h
	]), x = e.useCallback((e, r) => {
		let i = m.current, a = h.current, o = g.current, c = _.current, l = n?.current ?? i?.parentElement ?? null;
		if (!i || !a || !c || !l) return;
		let f = ci(e, 0, 1);
		if (!t.triggerRef.current || r === "reduced") {
			i.style.transform = "", i.style.transformOrigin = "", i.style.opacity = "", a.style.borderRadius = "", o && (o.style.borderRadius = ""), u.current = "", c.style.opacity = "", c.style.transform = "", c.style.transformOrigin = "", c.style.filter = "", v(), y(!1, !1);
			return;
		}
		let p = s.current, x = !p || p.posTransform !== l.style.transform || p.posTop !== l.style.top || p.posLeft !== l.style.left || p.side !== oi(l) ? b() : p;
		if (!x) {
			i.style.opacity = "0", v();
			return;
		}
		let { tRect: S, pRect: C, side: w, tCorners: T, tRadius: E, pRadius: D, triggerBg: O, surfaceBg: k, sameSurface: A } = x, j = w === "left" || w === "right", M = !d.current, N = S.left + S.width / 2, P = S.top + S.height / 2, F = C.left + C.width / 2, I = C.top + C.height / 2, L = Math.min(D, C.width * .35), ee = Math.min(D, C.height * .35), te = w === "right" ? 0 : w === "left" ? C.width : ci(N - C.left, L, C.width - L), ne = w === "bottom" ? 0 : w === "top" ? C.height : ci(P - C.top, ee, C.height - ee), re = Math.max(0, e - 1), ie = f * (1 - f), ae, R, oe, se;
		if (A) {
			i.style.transformOrigin = "";
			let e = r === "liquid" ? ie * .16 : 0, t = ci(S.width / C.width, .14, 1.35), n = ci(S.height / C.height, .14, 1.35);
			ae = li(t, 1, ci(f + (j ? e : -e * .5), 0, 1.12)) + re * (j ? .26 : .2), R = li(n, 1, ci(f + (j ? -e * .5 : e), 0, 1.12)) + re * (j ? .2 : .26);
			let a = f + ie * .22;
			oe = li(N - F, 0, a) + (F - N) * re * .22, se = li(P - I, 0, a) + (I - P) * re * .22, i.style.transform = `translate3d(${oe.toFixed(2)}px, ${se.toFixed(2)}px, 0) scale(${ae.toFixed(4)}, ${R.toFixed(4)})`, i.style.opacity = "1";
		} else {
			i.style.transformOrigin = `${te.toFixed(1)}px ${ne.toFixed(1)}px`;
			let e = r === "liquid" ? ie * .14 : 0, t = j ? .24 : .34, n = j ? .34 : .24;
			ae = li(t, 1, ci(f + (j ? e : -e * .35), 0, 1.08)) + re * (j ? .22 : .16), R = li(n, 1, ci(f + (j ? -e * .35 : e), 0, 1.08)) + re * (j ? .16 : .22);
			let a = w === "bottom" ? Math.max(0, C.top - S.bottom) : w === "top" ? Math.max(0, S.top - C.bottom) : w === "right" ? Math.max(0, C.left - S.right) : Math.max(0, S.left - C.right), o = Math.min(a, 10), s = f + ie * .16, c = li(-o, 0, s) + o * re * .22;
			oe = w === "right" ? c : w === "left" ? -c : 0, se = w === "bottom" ? c : w === "top" ? -c : 0, i.style.transform = `translate3d(${oe.toFixed(2)}px, ${se.toFixed(2)}px, 0) scale(${ae.toFixed(4)}, ${R.toFixed(4)})`;
			let l = M ? ui(.02, .3, f) : ui(0, .2, f);
			i.style.opacity = l >= .999 ? "1" : l.toFixed(3);
		}
		let ce = C.width * ae, le = C.height * R, ue = Math.min(ce, le), de = A ? Math.min(ue / 2, Math.max(E, ue * .46)) : Math.min(ue / 2, Math.max(D, ue * .44)), fe = Math.min(ue / 2, li(de, D, ui(.16, .92, f))), pe = Math.min(C.width / 2, fe / Math.max(ae, .08)), me = Math.min(C.height / 2, fe / Math.max(R, .08)), he = f >= .995 ? "" : `${pe.toFixed(1)}px / ${me.toFixed(1)}px`;
		he !== u.current && (u.current = he, a.style.borderRadius = he, o && (o.style.borderRadius = he));
		let ge = M ? ui(.46, .94, f) : ui(.2, .84, f), _e = li(.93, 1, ge), et = _e / Math.max(ae, .35), tt = _e / Math.max(R, .35), z = (1 - ge) * (M ? 4 : 6), nt = w === "right" ? -z : w === "left" ? z : 0, rt = w === "bottom" ? -z : w === "top" ? z : 0;
		if (c.style.transformOrigin = `${te.toFixed(1)}px ${ne.toFixed(1)}px`, c.style.opacity = ge >= .999 ? "" : ge.toFixed(3), c.style.transform = f >= .999 ? "" : `scale(${et.toFixed(4)}, ${tt.toFixed(4)}) translate3d(${nt.toFixed(1)}px, ${rt.toFixed(1)}px, 0)`, r === "liquid") {
			let e = M ? ui(.42, .95, f) : ui(.28, .92, f), t = (1 - e) * (1 - e) * (M ? 7 : 8.5);
			c.style.filter = t > .15 ? `blur(${t.toFixed(2)}px)` : "";
		} else c.style.filter = "";
		if (r === "liquid" && A) {
			let e = F + oe, n = I + se, r = ni(S, T, {
				left: e - ce / 2,
				top: n - le / 2,
				right: e + ce / 2,
				bottom: n + le / 2,
				width: ce,
				height: le
			}, fe, fe, w, f), i = r.connected || f < .62;
			y(i, i);
			let a = t.gooRef.current;
			if (a?.svg && a.path && a.grad && a.stop0 && a.stop1 && r.path && r.bounds) {
				let t = r.bounds, i = Math.ceil(t.width), o = Math.ceil(t.height);
				a.svg.setAttribute("width", String(i)), a.svg.setAttribute("height", String(o)), a.svg.setAttribute("viewBox", `${t.left.toFixed(1)} ${t.top.toFixed(1)} ${t.width.toFixed(1)} ${t.height.toFixed(1)}`), a.svg.style.width = `${i}px`, a.svg.style.height = `${o}px`, a.svg.style.transform = `translate3d(${t.left.toFixed(1)}px, ${t.top.toFixed(1)}px, 0)`, a.svg.style.opacity = r.opacity.toFixed(3), a.grad.setAttribute("x1", N.toFixed(1)), a.grad.setAttribute("y1", P.toFixed(1)), a.grad.setAttribute("x2", e.toFixed(1)), a.grad.setAttribute("y2", n.toFixed(1)), a.stop0.setAttribute("stop-color", O), a.stop1.setAttribute("stop-color", k), a.path.setAttribute("d", r.path);
			} else v();
		} else v(), y(f < .7, !1);
	}, [
		v,
		g,
		_,
		t.gooRef,
		t.triggerRef,
		b,
		m,
		n,
		y,
		h
	]), S = e.useCallback(() => {
		let e = m.current, t = h.current, n = g.current, r = _.current;
		e && (e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = ""), t && (t.style.borderRadius = ""), n && (n.style.borderRadius = ""), u.current = "", r && (r.style.opacity = "", r.style.transform = "", r.style.transformOrigin = "", r.style.filter = ""), s.current = null, v(), y(!1, !1);
	}, [
		v,
		g,
		_,
		m,
		y,
		h
	]);
	e.useLayoutEffect(() => {
		let e = f.current, n = t.springRef.current, r = +!!t.open;
		n.target = r;
		let i = () => {
			s.current = null, r === 1 && d.current ? S() : r === 0 && !d.current && (n.value = 0, n.velocity = 0, v(), y(!1), t.closingRef.current && (t.closingRef.current = !1, t.actionsRef.current?.unmount()));
		};
		if (e === "reduced") {
			cancelAnimationFrame(o.current), n.value = r, n.velocity = 0, S();
			return;
		}
		s.current = null, b();
		let c = () => {
			s.current = null;
		};
		if (window.addEventListener("resize", c, { passive: !0 }), window.addEventListener("scroll", c, {
			passive: !0,
			capture: !0
		}), x(n.value, e), n.value === r && n.velocity === 0) {
			window.removeEventListener("resize", c), window.removeEventListener("scroll", c, !0), i();
			return;
		}
		cancelAnimationFrame(o.current);
		let l = r === 1 ? "open" : "close", u = performance.now(), m = u, h = 0, g = 0, _ = (e) => {
			let t = Math.max(.001, Math.min(.05, (e - m) / 1e3)), r = e - m;
			h > 0 && r > g && (g = r), m = e, h++;
			let s = p.current, d = Math.max(.05, s.timeScale || 1), v = t * d, y = l === "open" ? s.open : s.close, b = gt(n, y, v);
			if (!b && l === "close" && n.value <= .01 && n.velocity <= 0 && (n.value = 0, n.velocity = 0, b = !0), x(n.value, f.current), !b) {
				o.current = requestAnimationFrame(_);
				return;
			}
			let S = e - u, C = {
				direction: l,
				mode: f.current,
				frames: h,
				durationMs: Math.round(S),
				avgFrameMs: h > 1 ? +(S / h).toFixed(1) : 16.7,
				worstFrameMs: +g.toFixed(1)
			};
			d === 1 && a(C), s.onStats?.(C), window.removeEventListener("resize", c), window.removeEventListener("scroll", c, !0), i();
		};
		return o.current = requestAnimationFrame(_), () => {
			cancelAnimationFrame(o.current), window.removeEventListener("resize", c), window.removeEventListener("scroll", c, !0);
		};
	}, [
		t.open,
		t.startVersion,
		t.resolvedMotion,
		t.springRef,
		t.closingRef,
		t.actionsRef,
		x,
		v,
		b,
		S,
		y,
		a
	]), e.useEffect(() => () => {
		cancelAnimationFrame(o.current), t.triggerRef.current?.removeAttribute("data-morphing");
	}, [t.triggerRef]);
}
var pi = {
	positioner: "_positioner_1t0tz_2",
	popup: "_popup_1t0tz_11 mx-ink",
	content: "_content_1t0tz_35",
	surface: "_surface_1t0tz_50",
	clip: "_clip_1t0tz_79",
	list: "_list_1t0tz_102",
	header: "_header_1t0tz_109",
	headerTitle: "_headerTitle_1t0tz_115",
	headerSubtitle: "_headerSubtitle_1t0tz_123",
	item: "_item_1t0tz_129",
	itemBody: "_itemBody_1t0tz_181",
	shortcut: "_shortcut_1t0tz_189",
	separator: "_separator_1t0tz_196"
}, mi = e.createContext(null), hi = e.createContext(null);
function gi(t) {
	let n = e.useContext(mi);
	if (!n) throw Error(`Menu.${t} must be rendered inside Menu.Root.`);
	return n;
}
var _i = {
	Root: function(t) {
		let { open: n, defaultOpen: r = !1, onOpenChange: i, actionsRef: o, children: c, ...l } = t, { controller: u, commitOpenChange: d } = di(n, r, o), f = e.useCallback((e, t) => {
			u.beginOpenChange(e, t), i?.(e, t), d(e, t.isCanceled);
		}, [
			u,
			i,
			d
		]);
		return /* @__PURE__ */ a(mi.Provider, {
			value: u,
			children: /* @__PURE__ */ a(s.Root, {
				...l,
				open: u.open,
				onOpenChange: f,
				actionsRef: u.actionsRef,
				children: c
			})
		});
	},
	Trigger: e.forwardRef(function(e, t) {
		let n = en(t, gi("Trigger").triggerRef);
		return /* @__PURE__ */ a(s.Trigger, {
			...e,
			ref: n
		});
	}),
	Portal: function({ children: e, ...t }) {
		let n = gi("Portal");
		return /* @__PURE__ */ o(s.Portal, {
			...t,
			children: [n.resolvedMotion === "liquid" && /* @__PURE__ */ a(hr, {
				ref: n.gooRef,
				id: n.gooId
			}), e]
		});
	},
	Positioner: e.forwardRef(function({ sideOffset: t = 12, collisionPadding: n = 16, align: r = "start", className: i, children: o, ...c }, l) {
		let u = e.useRef(null), d = en(l, u);
		return /* @__PURE__ */ a(hi.Provider, {
			value: u,
			children: /* @__PURE__ */ a(s.Positioner, {
				sideOffset: t,
				collisionPadding: n,
				align: r,
				...c,
				ref: d,
				className: B(pi.positioner, i),
				children: o
			})
		});
	}),
	Popup: e.forwardRef(function({ className: t, children: n, ...r }, i) {
		let c = gi("Popup"), l = e.useContext(hi), u = e.useRef(null), d = e.useRef(null), f = e.useRef(null), p = e.useRef(null), m = e.useRef(null), h = en(i, u);
		return fi(c, l, {
			popupRef: u,
			surfaceRef: d,
			clipRef: f,
			contentRef: p
		}), /* @__PURE__ */ o(s.Popup, {
			...r,
			ref: h,
			"data-motion": c.resolvedMotion,
			className: B(pi.popup, t),
			children: [/* @__PURE__ */ a("div", {
				ref: d,
				className: pi.surface,
				"aria-hidden": "true"
			}), /* @__PURE__ */ a("div", {
				ref: f,
				className: pi.clip,
				children: /* @__PURE__ */ a("div", {
					ref: p,
					className: pi.content,
					children: /* @__PURE__ */ o("div", {
						ref: m,
						className: pi.list,
						children: [/* @__PURE__ */ a(_r, { containerRef: m }), n]
					})
				})
			})]
		});
	}),
	Header: function({ title: e, subtitle: t, className: n }) {
		return /* @__PURE__ */ o("div", {
			className: B(pi.header, n),
			children: [/* @__PURE__ */ a("p", {
				className: pi.headerTitle,
				children: e
			}), t && /* @__PURE__ */ a("p", {
				className: pi.headerSubtitle,
				children: t
			})]
		});
	},
	Item: e.forwardRef(function({ tone: e = "default", shortcut: t, className: n, children: r, ...i }, c) {
		return /* @__PURE__ */ o(s.Item, {
			...i,
			ref: c,
			"data-tone": e,
			className: B(pi.item, n),
			children: [/* @__PURE__ */ a("span", {
				className: pi.itemBody,
				children: r
			}), t && /* @__PURE__ */ a("kbd", {
				className: pi.shortcut,
				children: t
			})]
		});
	}),
	Separator: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(s.Separator, {
			...t,
			className: B(pi.separator, e)
		});
	},
	Group: s.Group,
	GroupLabel: s.GroupLabel,
	SubmenuRoot: s.SubmenuRoot,
	SubmenuTrigger: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ o(s.SubmenuTrigger, {
			...n,
			className: B(pi.item, e),
			children: [/* @__PURE__ */ a("span", {
				className: pi.itemBody,
				children: t
			}), /* @__PURE__ */ a("svg", {
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.75",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				style: {
					width: 14,
					height: 14,
					marginInlineStart: "auto"
				},
				"aria-hidden": "true",
				children: /* @__PURE__ */ a("path", { d: "M6 4l4 4-4 4" })
			})]
		});
	},
	CheckboxItem: s.CheckboxItem,
	RadioGroup: s.RadioGroup,
	RadioItem: s.RadioItem
}, ea = {
	buttonGroup: "_buttonGroup_1ffwr_2",
	splitWrap: "_splitWrap_1ffwr_88",
	splitMain: "_splitMain_1ffwr_117",
	splitCaret: "_splitCaret_1ffwr_123"
};
// src/button/ButtonExtras.tsx
function ta({ shape: e = "circle", variant: t = "neutral", ...n }) {
	return /* @__PURE__ */ a(V, {
		...n,
		shape: e,
		variant: t
	});
}
function na({ attached: e = !0, orientation: t = "horizontal", className: n, ...r }) {
	return /* @__PURE__ */ a("div", {
		...r,
		role: "group",
		"data-attached": e ? "" : void 0,
		"data-orientation": t,
		className: B(ea.buttonGroup, n)
	});
}
function ra({ label: e, onClick: t, options: n, variant: r = "primary", size: i = "md", loading: s = !1, disabled: c = !1, menuLabel: l = "More options", className: u }) {
	return /* @__PURE__ */ o("div", {
		className: B(ea.splitWrap, u),
		role: "group",
		children: [/* @__PURE__ */ a(V, {
			variant: r,
			size: i,
			loading: s,
			disabled: c,
			onClick: t,
			className: ea.splitMain,
			children: e
		}), /* @__PURE__ */ o(_i.Root, { children: [/* @__PURE__ */ a(_i.Trigger, { render: /* @__PURE__ */ a(V, {
			variant: r,
			size: i,
			disabled: c || s,
			"aria-label": l,
			className: ea.splitCaret,
			children: /* @__PURE__ */ a("svg", {
				viewBox: "0 0 16 16",
				width: "14",
				height: "14",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.9",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ a("path", { d: "M4 6l4 4 4-4" })
			})
		}) }), /* @__PURE__ */ a(_i.Portal, { children: /* @__PURE__ */ a(_i.Positioner, {
			align: "end",
			sideOffset: 10,
			children: /* @__PURE__ */ a(_i.Popup, { children: n.map((e) => /* @__PURE__ */ o(_i.Item, {
				tone: e.tone,
				shortcut: e.shortcut,
				disabled: e.disabled,
				onClick: e.onSelect,
				children: [e.icon, e.label]
			}, e.id)) })
		}) })] })]
	});
}
var ia = {
	positioner: "_positioner_qbtyo_2",
	popup: "_popup_qbtyo_11 mx-ink",
	content: "_content_qbtyo_37",
	surface: "_surface_qbtyo_54",
	clip: "_clip_qbtyo_83",
	title: "_title_qbtyo_105",
	description: "_description_qbtyo_114",
	close: "_close_qbtyo_120"
}, aa = e.createContext(null), oa = e.createContext(null);
function sa(t) {
	let n = e.useContext(aa);
	if (!n) throw Error(`Popover.${t} must be rendered inside Popover.Root.`);
	return n;
}
var U = {
	Root: function(t) {
		let { open: n, defaultOpen: r = !1, onOpenChange: i, actionsRef: o, children: s, ...l } = t, { controller: u, commitOpenChange: d } = di(n, r, o), f = e.useCallback((e, t) => {
			u.beginOpenChange(e, t), i?.(e, t), d(e, t.isCanceled);
		}, [
			u,
			i,
			d
		]);
		return /* @__PURE__ */ a(aa.Provider, {
			value: u,
			children: /* @__PURE__ */ a(c.Root, {
				...l,
				open: u.open,
				onOpenChange: f,
				actionsRef: u.actionsRef,
				children: s
			})
		});
	},
	Trigger: e.forwardRef(function(e, t) {
		let n = en(t, sa("Trigger").triggerRef);
		return /* @__PURE__ */ a(c.Trigger, {
			...e,
			ref: n
		});
	}),
	Portal: function({ children: e, ...t }) {
		let n = sa("Portal");
		return /* @__PURE__ */ o(c.Portal, {
			...t,
			children: [n.resolvedMotion === "liquid" && /* @__PURE__ */ a(hr, {
				ref: n.gooRef,
				id: n.gooId
			}), e]
		});
	},
	Positioner: e.forwardRef(function(t, n) {
		let { sideOffset: r = 12, collisionPadding: i = 16, align: o = "start", className: s, children: l, ...u } = t, d = e.useRef(null), f = en(n, d);
		return /* @__PURE__ */ a(oa.Provider, {
			value: d,
			children: /* @__PURE__ */ a(c.Positioner, {
				sideOffset: r,
				collisionPadding: i,
				align: o,
				...u,
				ref: f,
				className: B(ia.positioner, s),
				children: l
			})
		});
	}),
	Popup: e.forwardRef(function(t, n) {
		let { className: r, children: i, ...s } = t, l = sa("Popup"), u = e.useContext(oa), d = e.useRef(null), f = e.useRef(null), p = e.useRef(null), m = e.useRef(null), h = en(n, d);
		return fi(l, u, {
			popupRef: d,
			surfaceRef: f,
			clipRef: p,
			contentRef: m
		}), /* @__PURE__ */ o(c.Popup, {
			...s,
			ref: h,
			"data-motion": l.resolvedMotion,
			className: B(ia.popup, r),
			children: [/* @__PURE__ */ a("div", {
				ref: f,
				className: ia.surface,
				"aria-hidden": "true"
			}), /* @__PURE__ */ a("div", {
				ref: p,
				className: ia.clip,
				children: /* @__PURE__ */ a("div", {
					ref: m,
					className: ia.content,
					children: i
				})
			})]
		});
	}),
	Title: e.forwardRef(function({ className: e, ...t }, n) {
		return /* @__PURE__ */ a(c.Title, {
			...t,
			ref: n,
			className: B(ia.title, e)
		});
	}),
	Description: e.forwardRef(function({ className: e, ...t }, n) {
		return /* @__PURE__ */ a(c.Description, {
			...t,
			ref: n,
			className: B(ia.description, e)
		});
	}),
	Close: e.forwardRef(function({ className: e, ...t }, n) {
		return /* @__PURE__ */ a(c.Close, {
			...t,
			ref: n,
			className: B(ia.close, e)
		});
	})
}, ca = {
	backdrop: "_backdrop_1halj_2",
	sheetViewport: "_sheetViewport_1halj_22",
	sheetPopup: "_sheetPopup_1halj_32 mx-ink",
	handle: "_handle_1halj_86",
	sheetContent: "_sheetContent_1halj_102",
	dialogPopup: "_dialogPopup_1halj_117 mx-ink",
	title: "_title_1halj_183",
	description: "_description_1halj_193",
	actions: "_actions_1halj_200",
	close: "_close_1halj_208"
}, la = "__mercurySheet";
function ua(t, n) {
	let r = e.useRef(null), i = e.useRef(!1), [a, o] = e.useReducer((e) => e + 1, 0);
	e.useEffect(() => {
		if (!t) return;
		i.current = !0;
		let e = 0;
		if (!r.current) {
			let e = window.history.state, t = Math.random().toString(36).slice(2);
			window.history.pushState({
				...e,
				[la]: t
			}, ""), r.current = {
				id: t,
				parent: e?.[la]
			};
		}
		let a = (t) => {
			r.current && t.state?.[la] === r.current.parent && (r.current = null, n.current?.close(), window.clearTimeout(e), e = window.setTimeout(() => {
				i.current && !r.current && o();
			}, 0));
		};
		return window.addEventListener("popstate", a), () => {
			i.current = !1, window.clearTimeout(e), window.removeEventListener("popstate", a), queueMicrotask(() => {
				!i.current && r.current && (window.history.state?.[la] === r.current.id && window.history.back(), r.current = null);
			});
		};
	}, [
		t,
		n,
		a
	]);
}
// src/dialog/Dialog.tsx
var da = e.createContext({
	sheet: !1,
	resolvedMotion: "liquid"
});
function fa(t = "(max-width: 639px)") {
	let n = e.useCallback((e) => {
		if (typeof matchMedia > "u") return () => {};
		let n = matchMedia(t);
		return n.addEventListener("change", e), () => n.removeEventListener("change", e);
	}, [t]), r = e.useCallback(() => typeof matchMedia < "u" && matchMedia(t).matches, [t]);
	return e.useSyncExternalStore(n, r, () => !1);
}
var pa = {
	Root: function(t) {
		let { variant: n = "auto", closeOnBack: r = !0, open: i, defaultOpen: o = !1, onOpenChange: s, actionsRef: c, children: d, ...f } = t, p = fa(), m = n === "sheet" || n === "auto" && p, h = z(), g = i !== void 0, [_, v] = e.useState(o), y = g ? i : _, [b, x] = e.useState(m), [S, C] = e.useState(y), w = y && S ? b : m;
		y === S ? !y && b !== m && x(m) : (C(y), y && b !== m && x(m));
		let T = e.useRef(null), E = c ?? T;
		ua(y && w && r, E);
		let D = e.useCallback((e, t) => {
			s?.(e, t), !t.isCanceled && !g && v(e);
		}, [g, s]), O = e.useMemo(() => ({
			sheet: w,
			resolvedMotion: h
		}), [w, h]);
		return w ? /* @__PURE__ */ a(da.Provider, {
			value: O,
			children: /* @__PURE__ */ a(u.Root, {
				...f,
				actionsRef: E,
				swipeDirection: "down",
				open: y,
				onOpenChange: (e, t) => D(e, t),
				children: d
			})
		}) : /* @__PURE__ */ a(da.Provider, {
			value: O,
			children: /* @__PURE__ */ a(l.Root, {
				...f,
				actionsRef: E,
				open: y,
				onOpenChange: (e, t) => D(e, t),
				children: d
			})
		});
	},
	Trigger: e.forwardRef(function(t, n) {
		let { sheet: r } = e.useContext(da);
		return a(r ? u.Trigger : l.Trigger, {
			...t,
			ref: n
		});
	}),
	Portal: function(t) {
		let { sheet: n } = e.useContext(da);
		return a(n ? u.Portal : l.Portal, { ...t });
	},
	Backdrop: e.forwardRef(function({ className: t, ...n }, r) {
		let { sheet: i, resolvedMotion: o } = e.useContext(da);
		return a(i ? u.Backdrop : l.Backdrop, {
			...n,
			ref: r,
			"data-motion": o,
			className: B(ca.backdrop, t)
		});
	}),
	Popup: e.forwardRef(function({ className: t, children: n, ...r }, i) {
		let { sheet: s, resolvedMotion: c } = e.useContext(da);
		return s ? /* @__PURE__ */ a(u.Viewport, {
			className: ca.sheetViewport,
			children: /* @__PURE__ */ o(u.Popup, {
				...r,
				ref: i,
				"data-motion": c,
				className: B(ca.sheetPopup, t),
				children: [/* @__PURE__ */ a("div", {
					className: ca.handle,
					"aria-hidden": "true"
				}), /* @__PURE__ */ a(u.Content, {
					className: ca.sheetContent,
					children: n
				})]
			})
		}) : /* @__PURE__ */ a(l.Popup, {
			...r,
			ref: i,
			"data-motion": c,
			className: B(ca.dialogPopup, t),
			children: n
		});
	}),
	Title: e.forwardRef(function({ className: t, ...n }, r) {
		let { sheet: i } = e.useContext(da);
		return a(i ? u.Title : l.Title, {
			...n,
			ref: r,
			className: B(ca.title, t)
		});
	}),
	Description: e.forwardRef(function({ className: t, ...n }, r) {
		let { sheet: i } = e.useContext(da);
		return a(i ? u.Description : l.Description, {
			...n,
			ref: r,
			className: B(ca.description, t)
		});
	}),
	Close: e.forwardRef(function({ className: t, ...n }, r) {
		let { sheet: i } = e.useContext(da);
		return a(i ? u.Close : l.Close, {
			...n,
			ref: r,
			className: B(ca.close, t)
		});
	}),
	Actions: function({ className: e, ...t }) {
		return /* @__PURE__ */ a("div", {
			...t,
			className: B(ca.actions, e)
		});
	}
}, ma = {
	backdrop: "_backdrop_5xrrl_2",
	popup: "_popup_5xrrl_20 mx-ink",
	title: "_title_5xrrl_94",
	description: "_description_5xrrl_102",
	actions: "_actions_5xrrl_109",
	action: "_action_5xrrl_109"
}, ha = e.forwardRef(function({ className: e, ...t }, n) {
	let r = z();
	return /* @__PURE__ */ a(d.Backdrop, {
		...t,
		ref: n,
		"data-motion": r,
		className: B(ma.backdrop, e)
	});
}), ga = e.forwardRef(function({ className: e, ...t }, n) {
	let r = z();
	return /* @__PURE__ */ a(d.Popup, {
		...t,
		ref: n,
		"data-motion": r,
		className: B(ma.popup, e)
	});
}), _a = e.forwardRef(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ a(d.Trigger, {
		...t,
		ref: n,
		className: B(e)
	});
}), eo = e.forwardRef(function({ tone: e = "neutral", className: t, ...n }, r) {
	return /* @__PURE__ */ a(d.Close, {
		...n,
		ref: r,
		"data-tone": e,
		className: B(ma.action, t)
	});
}), to = {
	Root: d.Root,
	Trigger: _a,
	Portal: d.Portal,
	Backdrop: ha,
	Popup: ga,
	Title: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(d.Title, {
			...t,
			className: B(ma.title, e)
		});
	},
	Description: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(d.Description, {
			...t,
			className: B(ma.description, e)
		});
	},
	Actions: function({ className: e, ...t }) {
		return /* @__PURE__ */ a("div", {
			...t,
			className: B(ma.actions, e)
		});
	},
	Close: eo
}, no = {
	trigger: "_trigger_rlw1d_2",
	value: "_value_rlw1d_84",
	icon: "_icon_rlw1d_94",
	positioner: "_positioner_rlw1d_117",
	popup: "_popup_rlw1d_126 mx-ink",
	content: "_content_rlw1d_150",
	surface: "_surface_rlw1d_165",
	clip: "_clip_rlw1d_194",
	list: "_list_rlw1d_217",
	item: "_item_rlw1d_232",
	itemText: "_itemText_rlw1d_277",
	indicator: "_indicator_rlw1d_281",
	mxSelectPop: "_mxSelectPop_rlw1d_328",
	swatch: "_swatch_rlw1d_306",
	swatchDot: "_swatchDot_rlw1d_322"
}, ro = e.createContext(null), io = e.createContext(null);
function ao(t) {
	let n = e.useContext(ro);
	if (!n) throw Error(`Select.${t} must be rendered inside Select.Root.`);
	return n;
}
function oo() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M4 6l4 4 4-4" })
	});
}
function so() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M3.5 8.5l3 3 6-6.5" })
	});
}
var co = {
	Root: function(t) {
		let { open: n, defaultOpen: r = !1, onOpenChange: i, actionsRef: o, children: s, ...c } = t, { controller: l, commitOpenChange: u } = di(n, r, o), d = e.useCallback((e, t) => {
			l.beginOpenChange(e, t), i?.(e, t), u(e, t.isCanceled);
		}, [
			l,
			i,
			u
		]);
		return /* @__PURE__ */ a(ro.Provider, {
			value: l,
			children: /* @__PURE__ */ a(f.Root, {
				...c,
				open: l.open,
				onOpenChange: d,
				actionsRef: l.actionsRef,
				children: s
			})
		});
	},
	Trigger: e.forwardRef(function({ className: t, ...n }, r) {
		let i = ao("Trigger"), o = e.useRef(null), s = en(r, i.triggerRef, o);
		return ur(o, {
			maxTilt: 4,
			maxShift: 2
		}), /* @__PURE__ */ a(f.Trigger, {
			...n,
			ref: s,
			className: B(no.trigger, t)
		});
	}),
	Value: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(f.Value, {
			...t,
			className: B(no.value, e)
		});
	},
	Icon: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ a(f.Icon, {
			...n,
			className: B(no.icon, e),
			children: t ?? /* @__PURE__ */ a(oo, {})
		});
	},
	Portal: function({ children: e, ...t }) {
		let n = ao("Portal");
		return /* @__PURE__ */ o(f.Portal, {
			...t,
			children: [n.resolvedMotion === "liquid" && /* @__PURE__ */ a(hr, {
				ref: n.gooRef,
				id: n.gooId
			}), e]
		});
	},
	Positioner: e.forwardRef(function({ sideOffset: t = 12, collisionPadding: n = 16, align: r = "start", alignItemWithTrigger: i = !1, className: o, children: s, ...c }, l) {
		let u = e.useRef(null), d = en(l, u);
		return /* @__PURE__ */ a(io.Provider, {
			value: u,
			children: /* @__PURE__ */ a(f.Positioner, {
				sideOffset: t,
				collisionPadding: n,
				align: r,
				alignItemWithTrigger: i,
				...c,
				ref: d,
				className: B(no.positioner, o),
				children: s
			})
		});
	}),
	Popup: e.forwardRef(function({ className: t, children: n, ...r }, i) {
		let s = ao("Popup"), c = e.useContext(io), l = e.useRef(null), u = e.useRef(null), d = e.useRef(null), p = e.useRef(null), m = en(i, l);
		return fi(s, c, {
			popupRef: l,
			surfaceRef: u,
			clipRef: d,
			contentRef: p
		}), /* @__PURE__ */ o(f.Popup, {
			...r,
			ref: m,
			"data-motion": s.resolvedMotion,
			className: B(no.popup, t),
			children: [/* @__PURE__ */ a("div", {
				ref: u,
				className: no.surface,
				"aria-hidden": "true"
			}), /* @__PURE__ */ a("div", {
				ref: d,
				className: no.clip,
				children: /* @__PURE__ */ a("div", {
					ref: p,
					className: no.content,
					children: n
				})
			})]
		});
	}),
	List: e.forwardRef(function({ layout: t = "list", className: n, children: r, ...i }, s) {
		let c = e.useRef(null), l = en(s, c);
		return /* @__PURE__ */ o(f.List, {
			...i,
			ref: l,
			"data-layout": t,
			className: B(no.list, n),
			children: [t === "list" && /* @__PURE__ */ a(_r, { containerRef: c }), r]
		});
	}),
	Item: e.forwardRef(function({ className: e, ...t }, n) {
		return /* @__PURE__ */ a(f.Item, {
			...t,
			ref: n,
			className: B(no.item, e)
		});
	}),
	ItemText: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(f.ItemText, {
			...t,
			className: B(no.itemText, e)
		});
	},
	ItemIndicator: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ a(f.ItemIndicator, {
			...n,
			className: B(no.indicator, e),
			children: t ?? /* @__PURE__ */ a(so, {})
		});
	},
	Swatch: function({ color: e, size: t = "md" }) {
		return /* @__PURE__ */ a("span", {
			className: t === "sm" ? no.swatchDot : no.swatch,
			style: { backgroundColor: e },
			"aria-hidden": "true"
		});
	}
}, lo = {
	inputWrap: "_inputWrap_162w0_2",
	input: "_input_162w0_2",
	triggerBtn: "_triggerBtn_162w0_51",
	positioner: "_positioner_162w0_77",
	popup: "_popup_162w0_86 mx-ink",
	content: "_content_162w0_109",
	surface: "_surface_162w0_124",
	clip: "_clip_162w0_148",
	list: "_list_162w0_171",
	item: "_item_162w0_178",
	empty: "_empty_162w0_201",
	indicator: "_indicator_162w0_212"
}, uo = e.createContext(null), fo = e.createContext(null), po = e.createContext(null);
function mo(t) {
	let n = e.useContext(uo);
	if (!n) throw Error(`Combobox.${t} must be rendered inside Combobox.Root.`);
	return n;
}
function ho() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M4 6l4 4 4-4" })
	});
}
function go() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M3.5 8.5l3 3 6-6.5" })
	});
}
var _o = {
	Root: function(t) {
		let { open: n, defaultOpen: r = !1, onOpenChange: i, actionsRef: o, children: s, ...c } = t, { controller: l, commitOpenChange: u } = di(n, r, o), d = e.useRef(null), f = e.useCallback((e, t) => {
			l.beginOpenChange(e, {
				...t,
				trigger: d.current ?? t.trigger
			}), i?.(e, t), u(e, t.isCanceled);
		}, [
			l,
			i,
			u
		]);
		return /* @__PURE__ */ a(fo.Provider, {
			value: d,
			children: /* @__PURE__ */ a(uo.Provider, {
				value: l,
				children: /* @__PURE__ */ a(p.Root, {
					...c,
					open: l.open,
					onOpenChange: f,
					actionsRef: l.actionsRef,
					children: s
				})
			})
		});
	},
	InputControl: function({ placeholder: t = "Search…", className: n }) {
		let r = mo("InputControl"), i = e.useContext(fo), s = en(r.triggerRef, i);
		return /* @__PURE__ */ o("div", {
			ref: s,
			className: B(lo.inputWrap, n),
			children: [/* @__PURE__ */ a(p.Input, {
				placeholder: t,
				className: lo.input
			}), /* @__PURE__ */ a(p.Trigger, {
				"aria-label": "Toggle options",
				className: lo.triggerBtn,
				children: /* @__PURE__ */ a(ho, {})
			})]
		});
	},
	Portal: function({ children: e, ...t }) {
		let n = mo("Portal");
		return /* @__PURE__ */ o(p.Portal, {
			...t,
			children: [n.resolvedMotion === "liquid" && /* @__PURE__ */ a(hr, {
				ref: n.gooRef,
				id: n.gooId
			}), e]
		});
	},
	Positioner: e.forwardRef(function({ sideOffset: t = 12, collisionPadding: n = 16, className: r, children: i, ...o }, s) {
		let c = e.useContext(fo), l = e.useRef(null), u = en(s, l);
		return /* @__PURE__ */ a(po.Provider, {
			value: l,
			children: /* @__PURE__ */ a(p.Positioner, {
				sideOffset: t,
				collisionPadding: n,
				anchor: c ?? void 0,
				...o,
				ref: u,
				className: B(lo.positioner, r),
				children: i
			})
		});
	}),
	Popup: e.forwardRef(function({ className: t, children: n, ...r }, i) {
		let s = mo("Popup"), c = e.useContext(po), l = e.useRef(null), u = e.useRef(null), d = e.useRef(null), f = e.useRef(null), m = en(i, l);
		return fi(s, c, {
			popupRef: l,
			surfaceRef: u,
			clipRef: d,
			contentRef: f
		}), /* @__PURE__ */ o(p.Popup, {
			...r,
			ref: m,
			"data-motion": s.resolvedMotion,
			className: B(lo.popup, t),
			children: [/* @__PURE__ */ a("div", {
				ref: u,
				className: lo.surface,
				"aria-hidden": "true"
			}), /* @__PURE__ */ a("div", {
				ref: d,
				className: lo.clip,
				children: /* @__PURE__ */ a("div", {
					ref: f,
					className: lo.content,
					children: n
				})
			})]
		});
	}),
	List: function({ className: t, children: n, ...r }) {
		let i = e.useRef(null);
		return /* @__PURE__ */ o("div", {
			ref: i,
			className: lo.list,
			children: [/* @__PURE__ */ a(_r, { containerRef: i }), /* @__PURE__ */ a(p.List, {
				...r,
				className: B(lo.list, t),
				children: n
			})]
		});
	},
	Item: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ o(p.Item, {
			...n,
			className: B(lo.item, e),
			children: [/* @__PURE__ */ a("span", { children: t }), /* @__PURE__ */ a(p.ItemIndicator, {
				className: lo.indicator,
				children: /* @__PURE__ */ a(go, {})
			})]
		});
	},
	Empty: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(p.Empty, {
			...t,
			className: B(lo.empty, e)
		});
	}
}, es = {
	positioner: "_positioner_yucpk_2",
	popup: "_popup_yucpk_7 mx-ink",
	list: "_list_yucpk_38",
	item: "_item_yucpk_45",
	separator: "_separator_yucpk_82"
}, ts = e.forwardRef(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ a(m.Trigger, {
		...t,
		ref: n,
		className: B(e)
	});
}), ns = e.forwardRef(function({ className: t, children: n, ...r }, i) {
	let s = e.useRef(null);
	return /* @__PURE__ */ a(m.Popup, {
		...r,
		ref: i,
		className: B(es.popup, t),
		children: /* @__PURE__ */ o("div", {
			ref: s,
			className: es.list,
			children: [/* @__PURE__ */ a(_r, { containerRef: s }), n]
		})
	});
}), rs = {
	Root: m.Root,
	Trigger: ts,
	Portal: m.Portal,
	Positioner: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(m.Positioner, {
			...t,
			className: B(es.positioner, e)
		});
	},
	Popup: ns,
	Item: function({ tone: e = "default", className: t, ...n }) {
		return /* @__PURE__ */ a(m.Item, {
			...n,
			"data-tone": e,
			className: B(es.item, t)
		});
	},
	Separator: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(m.Separator, {
			...t,
			className: B(es.separator, e)
		});
	}
}, is = {
	bar: "_bar_1qbjp_2 mx-ink",
	action: "_action_1qbjp_14",
	positioner: "_positioner_1qbjp_64",
	popup: "_popup_1qbjp_78",
	label: "_label_1qbjp_123"
};
// src/tooltip/TooltipBar.tsx
function as({ items: t, side: n = "top", sideOffset: r = 10, "aria-label": i = "Actions", className: s }) {
	let c = e.useMemo(() => h.createHandle(), []), l = z();
	return /* @__PURE__ */ a(h.Provider, {
		delay: 160,
		closeDelay: 80,
		children: /* @__PURE__ */ o("div", {
			role: "toolbar",
			"aria-label": i,
			className: B(is.bar, s),
			children: [t.map((e) => /* @__PURE__ */ a(h.Trigger, {
				handle: c,
				payload: { label: e.label },
				"aria-label": e.label,
				disabled: e.disabled,
				onClick: e.onClick,
				className: is.action,
				children: e.icon
			}, e.id)), /* @__PURE__ */ a(h.Root, {
				handle: c,
				children: ({ payload: e }) => /* @__PURE__ */ a(h.Portal, { children: /* @__PURE__ */ a(h.Positioner, {
					side: n,
					sideOffset: r,
					collisionPadding: 12,
					className: is.positioner,
					children: /* @__PURE__ */ a(h.Popup, {
						"data-motion": l,
						className: is.popup,
						children: /* @__PURE__ */ a("span", {
							className: is.label,
							children: e?.label ?? ""
						})
					})
				}) })
			})]
		})
	});
}
// src/motion/useSpring.ts
function os(t, n = pt.tactile) {
	let r = z(), i = tt(), a = e.useRef({
		value: 0,
		velocity: 0,
		target: 0
	}), o = e.useRef(0), s = e.useRef(void 0), c = e.useRef(t);
	c.current = t;
	let l = e.useRef(n);
	l.current = n;
	let u = e.useRef(i);
	u.current = i;
	let d = e.useRef(r);
	d.current = r;
	let f = e.useCallback(() => {
		s.current = void 0, cancelAnimationFrame(o.current), o.current = 0;
	}, []), p = e.useCallback((e) => {
		f(), a.current.value = e, a.current.target = e, a.current.velocity = 0, c.current(e);
	}, [f]), m = e.useCallback((e, t) => {
		let n = a.current;
		if (n.target = e, t?.velocity !== void 0 && (n.velocity = t.velocity), d.current === "reduced") {
			f(), n.value = e, n.velocity = 0, c.current(e), t?.onComplete?.();
			return;
		}
		let r = t?.config ?? l.current;
		f(), s.current = t?.onComplete;
		let i = performance.now(), p = (e) => {
			let a = Math.max(.001, Math.min(.05, (e - i) / 1e3));
			i = e;
			let l = Math.max(.05, u.current.timeScale || 1), d = gt(n, r, a * l);
			c.current(n.value), d ? (o.current = 0, s.current = void 0, t?.onComplete?.()) : o.current = requestAnimationFrame(p);
		};
		o.current = requestAnimationFrame(p);
	}, [f]);
	return e.useLayoutEffect(() => {
		if (r !== "reduced" || !o.current) return;
		let e = s.current;
		p(a.current.target), e?.();
	}, [r, p]), e.useEffect(() => f, [f]), e.useMemo(() => ({
		stateRef: a,
		animateTo: m,
		setImmediate: p,
		stop: f
	}), [
		m,
		p,
		f
	]);
}
// src/highlight/useSelectionPill.ts
var ss = {
	response: .375,
	dampingRatio: .853
}, cs = {
	response: .335,
	dampingRatio: .831
};
function ls() {
	let e = z(), r = n(null), i = os((e) => {
		r.current?.style.setProperty("--mx-pill-left", e + "px");
	}), a = os((e) => {
		r.current?.style.setProperty("--mx-pill-right", e + "px");
	});
	return t(() => {
		r.current && (r.current.dataset.motion = e);
	}, [e]), t(() => {
		let e = r.current, t = e?.parentElement;
		if (!t || !e) return;
		let n = !1, o = () => {
			let r = t.querySelector(":scope > [aria-selected=\"true\"], :scope > [data-active]:not([data-active=\"false\"])");
			if (!r || !r.offsetWidth) {
				n = !1, t.style.setProperty("--active-tab-width", "0px"), t.style.setProperty("--active-tab-left", "0px"), e.style.visibility = "hidden";
				return;
			}
			e.style.visibility = "";
			let o = r.offsetLeft, s = o + r.offsetWidth;
			if (t.style.setProperty("--active-tab-width", r.offsetWidth + "px"), t.style.setProperty("--active-tab-left", o + "px"), !n) {
				i.setImmediate(o), a.setImmediate(s), n = !0;
				return;
			}
			let c = o > i.stateRef.current.value;
			o !== i.stateRef.current.target && i.animateTo(o, { config: c ? ss : cs }), s !== a.stateRef.current.target && a.animateTo(s, { config: c ? cs : ss });
		}, s = typeof ResizeObserver > "u" ? null : new ResizeObserver(o);
		s || window.addEventListener("resize", o);
		let c = () => {
			if (s) {
				s.disconnect(), s.observe(t);
				for (let n of t.children) n !== e && s.observe(n);
			}
			o();
		}, l = new MutationObserver((e) => {
			e.some((e) => e.type === "childList" && e.target === t) ? c() : e.some((e) => e.type === "attributes" && e.target.parentElement === t) && o();
		});
		return l.observe(t, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["aria-selected", "data-active"]
		}), c(), () => {
			s ? s.disconnect() : window.removeEventListener("resize", o), l.disconnect();
		};
	}, [i, a]), r;
}
// src/utils/radiogroup.ts
var us = /* @__PURE__ */ new Set([
	"ArrowRight",
	"ArrowDown",
	"ArrowLeft",
	"ArrowUp",
	"Home",
	"End"
]);
function ds(e) {
	if (!us.has(e.key)) return;
	let t = e.currentTarget, n = Array.from(t.querySelectorAll("button[role=\"radio\"]:not(:disabled)"));
	if (n.length === 0) return;
	let r = e.target instanceof Element ? e.target.closest("button[role=\"radio\"]") : null, i = r ? n.indexOf(r) : -1, a;
	if (e.key === "Home") a = 0;
	else if (e.key === "End") a = n.length - 1;
	else {
		let t = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
		a = i < 0 ? t === 1 ? 0 : n.length - 1 : (i + t + n.length) % n.length;
	}
	let o = n[a];
	o && (e.preventDefault(), o.focus(), o.click());
}
var fs = {
	root: "_root_1i9wo_2",
	list: "_list_1i9wo_8 mx-ink",
	indicator: "_indicator_1i9wo_29",
	tab: "_tab_1i9wo_45"
}, ps = e.createContext(null);
function ms(t) {
	let n = e.useContext(ps);
	if (!n) throw Error(`${t} must be used within <Dock.Root>`);
	return n;
}
var hs = e.createContext({ hasEnabledSelection: !1 });
function gs(t, n = []) {
	return e.Children.forEach(t, (t) => {
		if (e.isValidElement(t)) {
			if (t.type === e.Fragment) gs(t.props.children, n);
			else if (t.type === _s) {
				let e = t.props;
				n.push({
					value: e.value,
					disabled: !!e.disabled
				});
			}
		}
	}), n;
}
function _s({ value: t, className: n, disabled: r, onClick: i, children: o, ...s }) {
	let c = ms("Dock.Item"), l = e.useContext(hs), u = c.value === t, d = !r && (u || !l.hasEnabledSelection && t === l.firstEnabledValue);
	return /* @__PURE__ */ a("button", {
		...s,
		type: "button",
		role: "radio",
		"aria-checked": u,
		disabled: r,
		tabIndex: d ? 0 : -1,
		"data-active": u ? "" : void 0,
		"data-disabled": r ? "" : void 0,
		className: B(fs.tab, n),
		onClick: (e) => {
			i?.(e), e.defaultPrevented || c.select(t);
		},
		children: o
	});
}
var ec = {
	Root: function({ value: t, defaultValue: n, onValueChange: r, className: i, children: o, ...s }) {
		let c = t !== void 0, [l, u] = e.useState(n ?? ""), d = c ? t : l, f = e.useCallback((e) => {
			e !== d && (c || u(e), r?.(e));
		}, [
			d,
			c,
			r
		]), p = e.useMemo(() => ({
			value: d,
			select: f
		}), [d, f]);
		return /* @__PURE__ */ a(ps.Provider, {
			value: p,
			children: /* @__PURE__ */ a("div", {
				...s,
				className: B(fs.root, i),
				children: o
			})
		});
	},
	List: function({ className: t, children: n, onKeyDown: r, ...i }) {
		let s = ms("Dock.List"), c = ls(), l = gs(n), u = l.find((e) => !e.disabled)?.value, d = l.some((e) => e.value === s.value && !e.disabled), f = e.useMemo(() => ({
			firstEnabledValue: u,
			hasEnabledSelection: d
		}), [u, d]);
		return /* @__PURE__ */ a(hs.Provider, {
			value: f,
			children: /* @__PURE__ */ o("div", {
				...i,
				role: "radiogroup",
				className: B(fs.list, t),
				onKeyDown: (e) => {
					r?.(e), e.defaultPrevented || ds(e);
				},
				children: [/* @__PURE__ */ a("span", {
					"aria-hidden": "true",
					ref: c,
					className: fs.indicator
				}), n]
			})
		});
	},
	Item: _s
}, tc = {
	list: "_list_4l0k9_2",
	tab: "_tab_4l0k9_14",
	indicator: "_indicator_4l0k9_31"
};
// src/segmented-control/SegmentedControl.tsx
function nc({ options: t, value: n, defaultValue: r, onValueChange: i, size: s = "md", "aria-label": c, className: l }) {
	let u = ls(), d = n !== void 0, f = t.find((e) => !e.disabled)?.value, [p, m] = e.useState(r ?? f ?? t[0]?.value ?? ""), h = d ? n : p, g = t.some((e) => e.value === h && !e.disabled), _ = e.useRef(null), v = e.useRef(!1), y = e.useCallback((e) => {
		e === h || t.find((t) => t.value === e)?.disabled || (d || m(e), i?.(e));
	}, [
		h,
		d,
		i,
		t
	]), b = (e) => {
		let n = _.current;
		if (!n) return;
		let r = n.querySelectorAll("button[role=\"radio\"]");
		for (let n = 0; n < r.length; n++) {
			let i = r[n].getBoundingClientRect();
			if (e >= i.left && e <= i.right) {
				let e = t[n];
				e && !e.disabled && y(e.value);
				break;
			}
		}
	};
	return /* @__PURE__ */ o("div", {
		ref: _,
		role: "radiogroup",
		"aria-label": c,
		"data-size": s,
		className: B(tc.list, l),
		onKeyDown: ds,
		onPointerDown: (e) => {
			e.button === 0 && (v.current = !0);
		},
		onPointerMove: (e) => {
			v.current && e.buttons > 0 && b(e.clientX);
		},
		onPointerUp: () => {
			v.current = !1;
		},
		onPointerCancel: () => {
			v.current = !1;
		},
		children: [/* @__PURE__ */ a("span", {
			"aria-hidden": "true",
			ref: u,
			className: tc.indicator
		}), t.map((e) => {
			let t = h === e.value, n = !e.disabled && (t || !g && e.value === f);
			return /* @__PURE__ */ o("button", {
				type: "button",
				role: "radio",
				"aria-checked": t,
				disabled: e.disabled,
				tabIndex: n ? 0 : -1,
				"data-active": t ? "" : void 0,
				"data-disabled": e.disabled ? "" : void 0,
				onClick: () => y(e.value),
				className: tc.tab,
				children: [e.icon, e.label]
			}, e.value);
		})]
	});
}
var rc = {
	root: "_root_16vug_2",
	list: "_list_16vug_9",
	indicator: "_indicator_16vug_26",
	tab: "_tab_16vug_39",
	panel: "_panel_16vug_91"
}, ic = {
	Root: 
	// src/tabs/Tabs.tsx
	function({ className: e, ...t }) {
		return /* @__PURE__ */ a(g.Root, {
			...t,
			className: B(rc.root, e)
		});
	},
	List: function({ className: e, children: t, ...n }) {
		let r = ls();
		return /* @__PURE__ */ o(g.List, {
			...n,
			className: B(rc.list, e),
			children: [/* @__PURE__ */ a("span", {
				"aria-hidden": "true",
				ref: r,
				className: rc.indicator
			}), t]
		});
	},
	Tab: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(g.Tab, {
			...t,
			className: B(rc.tab, e)
		});
	},
	Panel: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(g.Panel, {
			...t,
			className: B(rc.panel, e)
		});
	}
}, ac = {
	root: "_root_5d4d1_2",
	trackCueOn: "_trackCueOn_5d4d1_61",
	trackCueOff: "_trackCueOff_5d4d1_62",
	thumb: "_thumb_5d4d1_98",
	thumbCore: "_thumbCore_5d4d1_162"
}, oc = e.forwardRef(function({ checked: t, defaultChecked: n = !1, onCheckedChange: r, disabled: i, expression: s, className: c, onPointerDown: l, onPointerMove: u, onPointerUp: d, onPointerCancel: f, onClick: p, ...m }, h) {
	let g = z(), v = _n(s), y = t !== void 0, [b, x] = e.useState(n), S = y ? t : b, C = e.useRef(null), w = en(h, C), T = e.useRef({
		active: !1,
		moved: !1,
		startX: 0,
		startChecked: !1,
		travel: 28,
		velocity: ir(.7),
		suppressNextClick: !1
	}), E = (e, t) => {
		ut("snap"), y || x(e), r?.(e, t);
	}, D = () => {
		let e = C.current;
		e && (e.removeAttribute("data-dragging"), e.style.removeProperty("--mx-sw-drag-x"), e.style.removeProperty("--mx-sw-stretch"), e.style.removeProperty("--mx-sw-track-x"));
	}, O = (e) => {
		if (l?.(e), i || e.button !== 0 || g === "reduced") return;
		let t = C.current;
		if (!t) return;
		let n = t.getBoundingClientRect(), r = Math.max(20, n.width - n.height), a = T.current;
		a.active = !0, a.moved = !1, a.startX = e.clientX, a.startChecked = !!S, a.travel = r, a.suppressNextClick = !1, a.velocity.reset(e.clientX, e.timeStamp);
		try {
			t.setPointerCapture(e.pointerId);
		} catch {}
	}, k = (e) => {
		u?.(e);
		let t = T.current, n = C.current;
		if (!t.active || !n) return;
		let r = e.clientX - t.startX;
		if (t.velocity.push(e.clientX, e.timeStamp), Math.abs(r) > 4 && (t.moved = !0, n.setAttribute("data-dragging", "")), !t.moved) return;
		let i = (t.startChecked ? t.travel : 0) + r, a = i, o = 0;
		i < 0 ? (a = 0, o = _t(i, 14, .55)) : i > t.travel && (a = t.travel, o = _t(i - t.travel, 14, .55));
		let s = v === "essential" ? .35 : v === "experimental" ? 1.4 : 1, c = Math.min(1, Math.abs(r) / (t.travel * 1.15) + Math.abs(o) / 14) * 9 * s, l = (o * .45 + r / t.travel * 2.2) * s, d = Math.max(0, Math.min(t.travel - c, a - (t.startChecked ? c : 0)));
		n.style.setProperty("--mx-sw-drag-x", `${d.toFixed(2)}px`), n.style.setProperty("--mx-sw-stretch", `${c.toFixed(2)}px`), n.style.setProperty("--mx-sw-track-x", `${l.toFixed(2)}px`);
	}, A = (e, t) => {
		let n = T.current;
		if (!n.active) return;
		n.active = !1;
		let i = n.moved;
		if (D(), i && t) {
			let t = e - n.startX, i = n.velocity.getVelocity(), a = (n.startChecked ? n.travel : 0) + t + i * .045 >= n.travel * .5;
			n.suppressNextClick = !0, a !== n.startChecked && (ut("snap"), y || x(a), r?.(a, {})), window.setTimeout(() => {
				n.suppressNextClick = !1;
			}, 60);
		}
	}, j = (e) => {
		d?.(e), A(e.clientX, !0);
	}, M = (e) => {
		f?.(e), A(e.clientX, !1);
	}, N = (e) => {
		T.current.suppressNextClick ? (e.preventDefault(), e.stopPropagation()) : p?.(e);
	};
	return /* @__PURE__ */ o(_.Root, {
		...m,
		checked: S,
		disabled: i,
		onCheckedChange: E,
		onPointerDown: O,
		onPointerMove: k,
		onPointerUp: j,
		onPointerCancel: M,
		onClick: N,
		"data-expression": s,
		ref: w,
		className: B(ac.root, c),
		children: [
			/* @__PURE__ */ a("span", {
				className: ac.trackCueOn,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ a("span", {
				className: ac.trackCueOff,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ a(_.Thumb, {
				"data-motion": g,
				className: ac.thumb,
				children: /* @__PURE__ */ a("span", {
					className: ac.thumbCore,
					"aria-hidden": "true"
				})
			})
		]
	});
}), sc = [
	{
		id: "thumbs-up",
		label: "Approve",
		d: "M4 9.5h2.5v7H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM6.5 9.5l2.7-5.4a1.55 1.55 0 0 1 2.7 1.15V8h3.3a1.6 1.6 0 0 1 1.58 1.9l-.85 4.8a2 2 0 0 1-1.97 1.8H6.5"
	},
	{
		id: "heart",
		label: "Love",
		d: "M10 16.4l-5.6-5.4A3.75 3.75 0 0 1 9.7 5.7l.3.35.3-.35a3.75 3.75 0 0 1 5.3 5.3L10 16.4z"
	},
	{
		id: "flame",
		label: "Momentum",
		d: "M10.2 2.8c.45 2.2-1.15 3.6-1.15 5.1 0 .95.65 1.55 1.45 1.55 1 0 1.7-.95 1.8-2.05 1.65 1.15 2.7 3 2.7 5.1a5 5 0 1 1-10 0c0-3.1 2-5.4 5.2-9.7z"
	},
	{
		id: "bolt",
		label: "Fast",
		d: "M11 2.8L4.8 11h4.6l-.4 6.2L15.2 9h-4.6l.4-6.2z"
	},
	{
		id: "star",
		label: "Star",
		d: "M10 3.2l2.05 4.18 4.6.67-3.33 3.25.79 4.58L10 13.72l-4.11 2.16.79-4.58-3.33-3.25 4.6-.67L10 3.2z"
	},
	{
		id: "trophy",
		label: "Milestone",
		d: "M6.4 3.5h7.2v4.1a3.6 3.6 0 0 1-7.2 0V3.5zM6.4 5H4.2A1.2 1.2 0 0 0 3 6.2v.5A2.3 2.3 0 0 0 5.3 9h1.1M13.6 5h2.2A1.2 1.2 0 0 1 17 6.2v.5A2.3 2.3 0 0 1 14.7 9h-1.1M10 11.2v4.3M7 16.5h6"
	},
	{
		id: "eye",
		label: "Watching",
		d: "M2.6 10s2.7-4.8 7.4-4.8 7.4 4.8 7.4 4.8-2.7 4.8-7.4 4.8S2.6 10 2.6 10zM10 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z"
	},
	{
		id: "smile",
		label: "Happy",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.2 11.8c.7 1.2 1.7 1.8 2.8 1.8s2.1-.6 2.8-1.8",
		dots: [[7.6, 8.5], [12.4, 8.5]]
	},
	{
		id: "laugh",
		label: "Delighted",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM6.8 11.2h6.4a3.2 3.2 0 0 1-6.4 0zM6.7 8.4c.4-.6 1.2-.6 1.6 0M11.7 8.4c.4-.6 1.2-.6 1.6 0"
	},
	{
		id: "wink",
		label: "Playful",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.2 11.8c.7 1.2 1.7 1.8 2.8 1.8s2.1-.6 2.8-1.8M11.4 8.5h2.2",
		dots: [[7.6, 8.5]]
	},
	{
		id: "neutral",
		label: "Neutral",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.5 12.6h5",
		dots: [[7.6, 8.5], [12.4, 8.5]]
	},
	{
		id: "surprised",
		label: "Surprised",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM10 13.9a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z",
		dots: [[7.6, 8.2], [12.4, 8.2]]
	},
	{
		id: "thinking",
		label: "Curious",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.6 13c1.4-.4 3.2-.5 4.8-.1M11.2 6.5l2.2-.4",
		dots: [[7.6, 8.9], [12.4, 9.1]]
	},
	{
		id: "cool",
		label: "Confident",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.8 12.9c.9.7 2.2.8 3.6.1M5.4 8.1h3.4v1.6a1.4 1.4 0 0 1-1.4 1.4H6.8a1.4 1.4 0 0 1-1.4-1.4V8.1zm5.8 0h3.4v1.6a1.4 1.4 0 0 1-1.4 1.4h-.6a1.4 1.4 0 0 1-1.4-1.4V8.1zm-2.4.5h2.4"
	},
	{
		id: "check",
		label: "Verified",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.1 10.2l2 2 4-4.2"
	},
	{
		id: "pin",
		label: "Pinned",
		d: "M7 4h6M8 4v4.2L6 10.5v1.5h8v-1.5l-2-2.3V4M10 12v4.8"
	},
	{
		id: "bookmark",
		label: "Saved",
		d: "M5.8 3.5h8.4a1 1 0 0 1 1 1v12.2L10 13.5l-5.2 3.2V4.5a1 1 0 0 1 1-1z"
	},
	{
		id: "comment",
		label: "Comment",
		d: "M4.5 4h11A1.5 1.5 0 0 1 17 5.5v6a1.5 1.5 0 0 1-1.5 1.5H8.8L5.2 16v-3H4.5A1.5 1.5 0 0 1 3 11.5v-6A1.5 1.5 0 0 1 4.5 4z"
	},
	{
		id: "bell",
		label: "Notify",
		d: "M14.5 12.5V8.8a4.5 4.5 0 1 0-9 0v3.7L4 14.5h12l-1.5-2zM8.5 16.5a1.7 1.7 0 0 0 3 0"
	},
	{
		id: "flag",
		label: "Flagged",
		d: "M5 16.8V3.8M5 4.5h9.5l-1.8 3.2 1.8 3.3H5"
	},
	{
		id: "link",
		label: "Link",
		d: "M8.2 13H6.5a3 3 0 0 1 0-6h1.7M11.8 7h1.7a3 3 0 0 1 0 6h-1.7M7.5 10h5"
	},
	{
		id: "search",
		label: "Inspect",
		d: "M9.2 14.4a5.2 5.2 0 1 0 0-10.4 5.2 5.2 0 0 0 0 10.4zM13.2 13.2L16.5 16.5"
	},
	{
		id: "code",
		label: "Code",
		d: "M6.5 7L3.5 10l3 3M13.5 7l3 3-3 3M11.2 5.5l-2.4 9"
	},
	{
		id: "sliders",
		label: "Tune",
		d: "M4 6h12M4 10h12M4 14h12M7.5 4.5v3M12.5 8.5v3M8.5 12.5v3"
	},
	{
		id: "layers",
		label: "Design",
		d: "M10 3.5L3.5 7 10 10.5 16.5 7 10 3.5zM3.5 10.5L10 14l6.5-3.5M3.5 13.8L10 17l6.5-3.2"
	},
	{
		id: "compass",
		label: "Explore",
		d: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12.8 7.2l-1.5 4.1-4.1 1.5 1.5-4.1 4.1-1.5z"
	},
	{
		id: "sun",
		label: "Light",
		d: "M10 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM10 3v1.6M10 15.4V17M3 10h1.6M15.4 10H17M5.1 5.1l1.1 1.1M13.8 13.8l1.1 1.1M14.9 5.1l-1.1 1.1M6.2 13.8l-1.1 1.1"
	},
	{
		id: "moon",
		label: "Night",
		d: "M15.4 12.6A5.8 5.8 0 0 1 7.4 4.6a5.8 5.8 0 1 0 8 8z"
	}
], cc = new Map(sc.map((e) => [e.id, e]));
function lc({ def: e, size: t = 18 }) {
	return /* @__PURE__ */ o("svg", {
		viewBox: "0 0 20 20",
		width: t,
		height: t,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ a("path", { d: e.d }), e.dots?.map(([e, t], n) => /* @__PURE__ */ a("circle", {
			cx: e,
			cy: t,
			r: "0.95",
			fill: "currentColor",
			stroke: "none"
		}, n))]
	});
}
var uc = {
	group: "_group_k0fzd_2",
	item: "_item_k0fzd_12",
	icon: "_icon_k0fzd_76",
	emoji: "_emoji_k0fzd_90",
	count: "_count_k0fzd_95"
}, dc = {
	Root: 
	// src/reactions/Reactions.tsx
	function({ className: e, ...t }) {
		return /* @__PURE__ */ a(y, {
			...t,
			className: B(uc.group, e)
		});
	},
	Item: e.forwardRef(function({ icon: e, emoji: t, count: n, children: r, className: i, "aria-label": s, ...c }, l) {
		let u = typeof t == "string" ? cc.get(t) : void 0, d = s ?? (!r && u ? u.label : void 0);
		return /* @__PURE__ */ o(v, {
			...c,
			ref: l,
			"aria-label": d,
			className: B(uc.item, i),
			children: [
				e == null ? u ? /* @__PURE__ */ a("span", {
					className: uc.icon,
					"aria-hidden": "true",
					children: /* @__PURE__ */ a(lc, {
						def: u,
						size: 17
					})
				}) : t && /* @__PURE__ */ a("span", {
					className: uc.emoji,
					"aria-hidden": "true",
					children: t
				}) : /* @__PURE__ */ a("span", {
					className: uc.icon,
					"aria-hidden": "true",
					children: e
				}),
				r,
				typeof n == "number" && /* @__PURE__ */ a("span", {
					className: uc.count,
					children: n
				})
			]
		});
	})
}, fc = {
	field: "_field_1uo1i_2",
	label: "_label_1uo1i_9",
	input: "_input_1uo1i_19",
	enhancedWrap: "_enhancedWrap_1uo1i_76",
	box: "_box_1uo1i_83",
	floatingLabel: "_floatingLabel_1uo1i_122",
	bareInput: "_bareInput_1uo1i_148",
	bareWithLabel: "_bareWithLabel_1uo1i_169",
	clearBtn: "_clearBtn_1uo1i_174",
	metaRow: "_metaRow_1uo1i_216",
	hint: "_hint_1uo1i_224",
	counter: "_counter_1uo1i_234",
	mxCountPop: "_mxCountPop_1uo1i_277",
	description: "_description_1uo1i_265",
	error: "_error_1uo1i_271"
}, pc = e.forwardRef(function({ shape: t = "rounded", label: n, clearable: r = !1, onClear: i, showCount: s = !1, status: c = "default", hint: l, expression: u, className: d, value: f, defaultValue: p, onChange: m, onFocus: h, onBlur: g, maxLength: _, id: v, placeholder: y, ...b }, S) {
	let C = e.useId(), w = v ?? C, T = e.useRef(null), E = en(S, T), D = !!(n || r || s || l || c !== "default"), O = f !== void 0, [k, A] = e.useState(() => String(p ?? "").length), [j, M] = e.useState(!1), N = O ? String(f ?? "").length : k, P = N > 0;
	if (!D) return /* @__PURE__ */ a(x, {
		...b,
		id: v,
		value: f,
		defaultValue: p,
		maxLength: _,
		placeholder: y,
		onChange: m,
		onFocus: h,
		onBlur: g,
		ref: E,
		"data-shape": t,
		"data-expression": u,
		className: B(fc.input, d)
	});
	let F = !!(_ && N >= _ * .85), I = !!(_ && N >= _), L = () => {
		!O && T.current && ((Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set)?.call(T.current, ""), T.current.dispatchEvent(new Event("input", { bubbles: !0 })), A(0)), i?.(), T.current?.focus();
	};
	return /* @__PURE__ */ o("div", {
		className: B(fc.enhancedWrap, d),
		"data-focused": j ? "" : void 0,
		"data-filled": P ? "" : void 0,
		"data-status": c,
		"data-shape": t,
		"data-expression": u,
		children: [/* @__PURE__ */ o("div", {
			className: fc.box,
			children: [
				n && /* @__PURE__ */ a("label", {
					htmlFor: w,
					className: fc.floatingLabel,
					children: n
				}),
				/* @__PURE__ */ a(x, {
					...b,
					id: w,
					ref: E,
					value: f,
					defaultValue: p,
					maxLength: _,
					placeholder: n && !j ? "" : y,
					"aria-invalid": c === "error" || void 0,
					"data-invalid": c === "error" ? "" : void 0,
					onFocus: (e) => {
						M(!0), h?.(e);
					},
					onBlur: (e) => {
						M(!1), g?.(e);
					},
					onChange: (e) => {
						O || A(e.currentTarget.value.length), m?.(e);
					},
					className: B(fc.bareInput, n && fc.bareWithLabel)
				}),
				r && /* @__PURE__ */ a("button", {
					type: "button",
					"aria-label": "Clear input",
					tabIndex: P ? 0 : -1,
					"data-visible": P ? "" : void 0,
					onClick: L,
					className: fc.clearBtn,
					children: /* @__PURE__ */ a("svg", {
						viewBox: "0 0 16 16",
						width: "14",
						height: "14",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2.1",
						strokeLinecap: "round",
						"aria-hidden": "true",
						children: /* @__PURE__ */ a("path", { d: "M4.5 4.5l7 7M11.5 4.5l-7 7" })
					})
				})
			]
		}), (l || s) && /* @__PURE__ */ o("div", {
			className: fc.metaRow,
			children: [/* @__PURE__ */ a("span", {
				className: fc.hint,
				"data-status": c,
				children: l
			}), s && /* @__PURE__ */ a("span", {
				className: fc.counter,
				"data-near": F ? "" : void 0,
				"data-at": I ? "" : void 0,
				"aria-live": "polite",
				children: _ ? `${N}/${_}` : N
			}, N)]
		})]
	});
}), mc = {
	Root({ className: e, ...t }) {
		return /* @__PURE__ */ a(b.Root, {
			...t,
			className: B(fc.field, e)
		});
	},
	Label({ className: e, ...t }) {
		return /* @__PURE__ */ a(b.Label, {
			...t,
			className: B(fc.label, e)
		});
	},
	Description({ className: e, ...t }) {
		return /* @__PURE__ */ a(b.Description, {
			...t,
			className: B(fc.description, e)
		});
	},
	Error({ className: e, ...t }) {
		return /* @__PURE__ */ a(b.Error, {
			...t,
			className: B(fc.error, e)
		});
	},
	Control: pc
}, hc = { textarea: "_textarea_6csxr_2" }, gc = 240, _c = e.forwardRef(function({ autoGrow: t = !0, className: n, ...r }, i) {
	let o = e.useRef(null), s = en(i, o), c = t && !(typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("field-sizing", "content")), l = r.value;
	return e.useLayoutEffect(() => {
		if (!c) return;
		let e = o.current;
		if (!e) return;
		let t = () => {
			e.style.height = "auto", e.style.height = `${Math.min(e.scrollHeight, gc)}px`;
		}, n = e.form, r = 0, i = () => {
			cancelAnimationFrame(r), r = requestAnimationFrame(t);
		};
		return t(), e.addEventListener("input", t), n?.addEventListener("reset", i), typeof window < "u" && window.addEventListener("resize", t), () => {
			cancelAnimationFrame(r), e.removeEventListener("input", t), n?.removeEventListener("reset", i), typeof window < "u" && window.removeEventListener("resize", t);
		};
	}, [c, l]), /* @__PURE__ */ a("textarea", {
		...r,
		ref: s,
		"data-auto-grow": t ? "" : void 0,
		className: B(hc.textarea, n)
	});
}), el = {
	group: "_group_w620e_2",
	input: "_input_w620e_26",
	toggle: "_toggle_w620e_46"
};
// src/password-field/PasswordField.tsx
function tl() {
	return /* @__PURE__ */ o("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ a("path", { d: "M2.5 10s2.8-5 7.5-5 7.5 5 7.5 5-2.8 5-7.5 5-7.5-5-7.5-5z" }), /* @__PURE__ */ a("circle", {
			cx: "10",
			cy: "10",
			r: "2.2"
		})]
	});
}
function nl() {
	return /* @__PURE__ */ o("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ a("path", { d: "M3 3l14 14" }), /* @__PURE__ */ a("path", { d: "M8.5 5.2A7 7 0 0 1 10 5c4.7 0 7.5 5 7.5 5a13 13 0 0 1-2.5 3.1M6 6.8A13 13 0 0 0 2.5 10S5.3 15 10 15c1.1 0 2.1-.2 3-.6" })]
	});
}
var rl = e.forwardRef(function({ id: e, disabled: t, revealed: n, defaultRevealed: r, onRevealedChange: i, placeholder: s = "Enter password", className: c, ...l }, u) {
	return /* @__PURE__ */ a(S.Root, {
		id: e,
		disabled: t,
		revealed: n,
		defaultRevealed: r,
		onRevealedChange: i,
		children: /* @__PURE__ */ o(S.Group, {
			className: B(el.group, c),
			children: [/* @__PURE__ */ a(S.Input, {
				...l,
				ref: u,
				placeholder: s,
				className: el.input
			}), /* @__PURE__ */ o(S.Toggle, {
				"aria-label": "Toggle password visibility",
				className: el.toggle,
				children: [/* @__PURE__ */ a(S.ToggleIndicator, {
					match: "off",
					children: /* @__PURE__ */ a(tl, {})
				}), /* @__PURE__ */ a(S.ToggleIndicator, {
					match: "on",
					children: /* @__PURE__ */ a(nl, {})
				})]
			})]
		})
	});
}), il = {
	group: "_group_ap8yk_2",
	btn: "_btn_ap8yk_23",
	input: "_input_ap8yk_77"
};
// src/number-field/NumberField.tsx
function al() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M3.5 8h9" })
	});
}
function ol() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M8 3.5v9M3.5 8h9" })
	});
}
function sl({ "aria-label": e = "Quantity", className: t, ...n }) {
	return /* @__PURE__ */ a(C.Root, {
		...n,
		className: B(t),
		children: /* @__PURE__ */ o(C.Group, {
			className: il.group,
			children: [
				/* @__PURE__ */ a(C.Decrement, {
					"aria-label": `Decrease ${e}`,
					className: il.btn,
					children: /* @__PURE__ */ a(al, {})
				}),
				/* @__PURE__ */ a(C.Input, {
					"aria-label": e,
					className: il.input
				}),
				/* @__PURE__ */ a(C.Increment, {
					"aria-label": `Increase ${e}`,
					className: il.btn,
					children: /* @__PURE__ */ a(ol, {})
				})
			]
		})
	});
}
var cl = {
	root: "_root_rn7ma_2",
	slot: "_slot_rn7ma_9"
};
// src/otp-field/OTPField.tsx
function ll({ length: e = 6, className: t, ...n }) {
	return /* @__PURE__ */ a(w.Root, {
		...n,
		length: e,
		className: B(cl.root, t),
		children: Array.from({ length: e }, (t, n) => /* @__PURE__ */ a(w.Input, {
			className: cl.slot,
			"aria-label": n === 0 ? void 0 : `Digit ${n + 1} of ${e}`
		}, n))
	});
}
var ul = {
	form: "_form_ekowz_2",
	fieldset: "_fieldset_ekowz_9",
	legend: "_legend_ekowz_21"
};
// src/form/Form.tsx
function dl({ className: e, ...t }) {
	return /* @__PURE__ */ a(E, {
		...t,
		className: B(ul.form, e)
	});
}
var fl = {
	Root({ className: e, ...t }) {
		return /* @__PURE__ */ a(T.Root, {
			...t,
			className: B(ul.fieldset, e)
		});
	},
	Legend({ className: e, ...t }) {
		return /* @__PURE__ */ a(T.Legend, {
			...t,
			className: B(ul.legend, e)
		});
	}
}, pl = {
	root: "_root_1p5h3_2",
	indicator: "_indicator_1p5h3_84",
	checkPath: "_checkPath_1p5h3_100",
	mxCheckStamp: "_mxCheckStamp_1p5h3_124"
};
// src/checkbox/Checkbox.tsx
function ml() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 18 18",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", {
			d: "M3.8 9.4l3.5 3.4 6.9-7.4",
			pathLength: 100,
			className: pl.checkPath
		})
	});
}
var hl = e.forwardRef(function({ material: t, expression: n, className: r, ...i }, o) {
	let s = e.useRef(null), c = en(o, s);
	return ur(s, {
		maxTilt: 8,
		maxShift: 2,
		expression: n
	}), /* @__PURE__ */ a(D.Root, {
		...i,
		"data-material": t,
		"data-expression": n,
		ref: c,
		className: B(pl.root, r),
		children: /* @__PURE__ */ a(D.Indicator, {
			className: pl.indicator,
			children: /* @__PURE__ */ a(ml, {})
		})
	});
}), gl = {
	group: "_group_1pm1o_2",
	row: "_row_1pm1o_8",
	radio: "_radio_1pm1o_29",
	svg: "_svg_1pm1o_69",
	outer: "_outer_1pm1o_77",
	ring: "_ring_1pm1o_86",
	innerDot: "_innerDot_1pm1o_97",
	indicator: "_indicator_1pm1o_116",
	label: "_label_1pm1o_120"
}, _l = {
	Root: 
	// src/radio/RadioGroup.tsx
	function({ className: e, ...t }) {
		return /* @__PURE__ */ a(k, {
			...t,
			className: B(gl.group, e)
		});
	},
	Item: e.forwardRef(function({ children: e, className: t, ...n }, r) {
		return /* @__PURE__ */ o("label", {
			className: B(gl.row, t),
			children: [/* @__PURE__ */ o(O.Root, {
				...n,
				ref: r,
				className: gl.radio,
				children: [/* @__PURE__ */ o("svg", {
					viewBox: "0 0 26 26",
					width: "26",
					height: "26",
					className: gl.svg,
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ a("circle", {
							cx: "13",
							cy: "13",
							r: "13",
							className: gl.outer
						}),
						/* @__PURE__ */ a("circle", {
							cx: "13",
							cy: "13",
							r: "12.25",
							className: gl.ring
						}),
						/* @__PURE__ */ a("circle", {
							cx: "13",
							cy: "13",
							r: "5",
							className: gl.innerDot
						})
					]
				}), /* @__PURE__ */ a(O.Indicator, { className: gl.indicator })]
			}), e && /* @__PURE__ */ a("span", {
				className: gl.label,
				children: e
			})]
		});
	})
}, eu = {
	root: "_root_1gi2n_2",
	header: "_header_1gi2n_12",
	label: "_label_1gi2n_19",
	valuePill: "_valuePill_1gi2n_27",
	elasticWrap: "_elasticWrap_1gi2n_47",
	control: "_control_1gi2n_57",
	track: "_track_1gi2n_64",
	indicator: "_indicator_1gi2n_79",
	ticks: "_ticks_1gi2n_86",
	tick: "_tick_1gi2n_86",
	thumb: "_thumb_1gi2n_108",
	thumbGrip: "_thumbGrip_1gi2n_150"
}, tu = e.forwardRef(function({ "aria-label": t, label: n, showValue: r, formatValue: i = (e) => String(e), ticks: s, expression: c, className: l, value: u, defaultValue: d, onValueChange: f, min: p = 0, max: m = 100, ...h }, g) {
	let _ = z(), v = _n(c), y = e.useRef(null), [b, x] = e.useState(!1), [S, C] = e.useState(d ?? p), w = u === void 0 ? S : u, T = Array.isArray(w) ? Math.max(1, w.length) : 1, E = Array.isArray(w) ? w.map((e) => i(e)).join(" – ") : i(w), D = !!(n || r), O = s === !0 ? 9 : typeof s == "number" && s >= 2 ? Math.min(25, s) : 0, k = (e) => {
		if (!b || _ === "reduced" || v === "essential") return;
		let t = y.current;
		if (!t) return;
		let n = t.getBoundingClientRect(), r = 0;
		e.clientX < n.left ? r = _t(e.clientX - n.left, 24, .45) : e.clientX > n.right && (r = _t(e.clientX - n.right, 24, .45));
		let i = v === "experimental" ? 1.4 : 1, a = 1 + Math.abs(r) / Math.max(120, n.width) * .5 * i, o = Math.max(.88, 1 - Math.abs(r) / 140 * i);
		t.style.setProperty("--mx-sl-over-x", `${(r * .42 * i).toFixed(2)}px`), t.style.setProperty("--mx-sl-sx", a.toFixed(4)), t.style.setProperty("--mx-sl-sy", o.toFixed(4));
	}, j = () => {
		x(!1);
		let e = y.current;
		e && (e.style.removeProperty("--mx-sl-over-x"), e.style.removeProperty("--mx-sl-sx"), e.style.removeProperty("--mx-sl-sy"));
	};
	return /* @__PURE__ */ o(A.Root, {
		...h,
		min: p,
		max: m,
		value: u,
		defaultValue: d,
		onValueChange: (e, t) => {
			u === void 0 && C(e), f?.(e, t);
		},
		"data-expression": c,
		"data-dragging": b ? "" : void 0,
		ref: g,
		className: B(eu.root, l),
		children: [D && /* @__PURE__ */ o("div", {
			className: eu.header,
			children: [n && /* @__PURE__ */ a("span", {
				className: eu.label,
				children: n
			}), /* @__PURE__ */ a("span", {
				className: eu.valuePill,
				children: E
			})]
		}), /* @__PURE__ */ a("div", {
			ref: y,
			className: eu.elasticWrap,
			onPointerDown: (e) => {
				e.button === 0 && x(!0);
			},
			onPointerMove: k,
			onPointerUp: j,
			onPointerCancel: j,
			children: /* @__PURE__ */ a(A.Control, {
				className: eu.control,
				children: /* @__PURE__ */ o(A.Track, {
					className: eu.track,
					children: [
						/* @__PURE__ */ a(A.Indicator, { className: eu.indicator }),
						O > 0 && /* @__PURE__ */ a("div", {
							className: eu.ticks,
							"aria-hidden": "true",
							children: Array.from({ length: O }, (e, t) => /* @__PURE__ */ a("span", { className: eu.tick }, t))
						}),
						Array.from({ length: T }, (e, r) => /* @__PURE__ */ a(A.Thumb, {
							index: r,
							"aria-label": function(e, t, n) {
								return e <= 1 ? n : t === 0 ? "Minimum" : t === e - 1 ? "Maximum" : `Value ${t + 1}`;
							}(T, r, t ?? n),
							className: eu.thumb,
							children: /* @__PURE__ */ a("span", {
								className: eu.thumbGrip,
								"aria-hidden": "true"
							})
						}, r))
					]
				})
			})
		})]
	});
}), nu = {
	root: "_root_197ic_2",
	item: "_item_197ic_9",
	trigger: "_trigger_197ic_16",
	header: "_header_197ic_22",
	chevron: "_chevron_197ic_69",
	panel: "_panel_197ic_93",
	panelInner: "_panelInner_197ic_109"
};
// src/accordion/Accordion.tsx
function ru() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M4 6l4 4 4-4" })
	});
}
var iu = {
	Root: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(j.Root, {
			...t,
			className: B(nu.root, e)
		});
	},
	Item: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(j.Item, {
			...t,
			className: B(nu.item, e)
		});
	},
	Trigger: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ a(j.Header, {
			className: nu.header,
			children: /* @__PURE__ */ o(j.Trigger, {
				...n,
				className: B(nu.trigger, e),
				children: [/* @__PURE__ */ a("span", { children: t }), /* @__PURE__ */ a("span", {
					className: nu.chevron,
					children: /* @__PURE__ */ a(ru, {})
				})]
			})
		});
	},
	Panel: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ a(j.Panel, {
			...n,
			className: B(nu.panel, e),
			children: /* @__PURE__ */ a("div", {
				className: nu.panelInner,
				children: t
			})
		});
	}
}, au = {
	root: "_root_syt1i_2",
	trigger: "_trigger_syt1i_8",
	panel: "_panel_syt1i_45",
	panelInner: "_panelInner_syt1i_61"
};
// src/collapsible/Collapsible.tsx
function ou() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M4 6l4 4 4-4" })
	});
}
var su = {
	Root: function({ className: e, ...t }) {
		return /* @__PURE__ */ a(M.Root, {
			...t,
			className: B(au.root, e)
		});
	},
	Trigger: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ o(M.Trigger, {
			...n,
			className: B(au.trigger, e),
			children: [/* @__PURE__ */ a("span", { children: t }), /* @__PURE__ */ a(ou, {})]
		});
	},
	Panel: function({ className: e, children: t, ...n }) {
		return /* @__PURE__ */ a(M.Panel, {
			...n,
			className: B(au.panel, e),
			children: /* @__PURE__ */ a("div", {
				className: au.panelInner,
				children: t
			})
		});
	}
}, cu = {
	root: "_root_l8fej_2",
	label: "_label_l8fej_10",
	value: "_value_l8fej_17",
	track: "_track_l8fej_28",
	indicator: "_indicator_l8fej_36",
	"mx-progress-slide": "_mx-progress-slide_l8fej_62"
};
// src/progress/Progress.tsx
function lu({ label: e, showValue: t = !0, className: n, ...r }) {
	return /* @__PURE__ */ o(N.Root, {
		...r,
		className: B(cu.root, n),
		children: [
			e && /* @__PURE__ */ a(N.Label, {
				className: cu.label,
				children: e
			}),
			t && r.value !== null && /* @__PURE__ */ a(N.Value, { className: cu.value }),
			/* @__PURE__ */ a(N.Track, {
				className: cu.track,
				children: /* @__PURE__ */ a(N.Indicator, { className: cu.indicator })
			})
		]
	});
}
var uu = {
	root: "_root_datau_2",
	label: "_label_datau_10",
	value: "_value_datau_16",
	track: "_track_datau_22",
	indicator: "_indicator_datau_30"
};
// src/meter/Meter.tsx
function du({ label: e, showValue: t = !0, tone: n = "auto", value: r, max: i = 100, className: s, ...c }) {
	let l = i > 0 ? r / i : 0, u = n === "auto" ? l >= .85 ? "danger" : "accent" : n;
	return /* @__PURE__ */ o(P.Root, {
		...c,
		value: r,
		max: i,
		className: B(uu.root, s),
		children: [
			e && /* @__PURE__ */ a(P.Label, {
				className: uu.label,
				children: e
			}),
			t && /* @__PURE__ */ a(P.Value, { className: uu.value }),
			/* @__PURE__ */ a(P.Track, {
				className: uu.track,
				children: /* @__PURE__ */ a(P.Indicator, {
					"data-tone": u,
					className: uu.indicator
				})
			})
		]
	});
}
var fu = {
	root: "_root_1gou0_2",
	image: "_image_1gou0_37",
	fallback: "_fallback_1gou0_43"
};
// src/avatar/Avatar.tsx
function pu(e) {
	if (!e) return "?";
	let t = e.trim().split(/\s+/);
	return ((t[0]?.[0] ?? "") + (t[1]?.[0] ?? t[0]?.[1] ?? "")).toUpperCase();
}
function mu({ src: e, alt: t, name: n, fallback: r, size: i = "md", className: s }) {
	let c = t ?? n ?? "", l = r ?? pu(n);
	return /* @__PURE__ */ o(F.Root, {
		"data-size": i,
		className: B(fu.root, s),
		children: [e && /* @__PURE__ */ a(F.Image, {
			src: e,
			alt: c,
			className: fu.image
		}), /* @__PURE__ */ a(F.Fallback, {
			className: fu.fallback,
			children: l
		})]
	});
}
var hu = {
	badge: "_badge_1k2ki_2",
	dot: "_dot_1k2ki_60",
	chip: "_chip_1k2ki_77",
	chipAction: "_chipAction_1k2ki_125",
	srOnly: "_srOnly_1k2ki_182",
	chipRemove: "_chipRemove_1k2ki_195"
};
// src/chip/Chip.tsx
function gu() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.2",
		strokeLinecap: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M4.5 4.5l7 7M11.5 4.5l-7 7" })
	});
}
function _u({ tone: e = "neutral", variant: t = "soft", size: n = "md", dot: r, className: i, children: s, ...c }) {
	return r && !s ? /* @__PURE__ */ a("span", {
		...c,
		"data-tone": e,
		className: B(hu.dot, i)
	}) : /* @__PURE__ */ o("span", {
		...c,
		"data-tone": e,
		"data-variant": t,
		"data-size": n,
		className: B(hu.badge, i),
		children: [r && /* @__PURE__ */ a("span", {
			"data-tone": e,
			className: hu.dot,
			"aria-hidden": "true"
		}), s]
	});
}
function ed({ selected: t, onClick: n, onRemove: r, removeLabel: i, className: s, children: c, ...l }) {
	let u = e.useId();
	if (r) {
		if (n) {
			let e = `${u}-label`, d = l.id ? `${l.id}-remove` : `${u}-remove`, f = `${u}-remove-prefix`;
			return /* @__PURE__ */ o("span", {
				"data-selected": t ? "" : void 0,
				"data-disabled": l.disabled ? "" : void 0,
				className: B(hu.chip, s),
				children: [/* @__PURE__ */ a("button", {
					type: "button",
					...l,
					"aria-pressed": t,
					onClick: n,
					className: hu.chipAction,
					children: /* @__PURE__ */ a("span", {
						id: e,
						children: c
					})
				}), /* @__PURE__ */ o("button", {
					type: "button",
					id: d,
					"aria-label": i,
					"aria-labelledby": i ? void 0 : `${f} ${e}`,
					disabled: l.disabled,
					onClick: r,
					className: hu.chipRemove,
					children: [!i && /* @__PURE__ */ a("span", {
						id: f,
						className: hu.srOnly,
						children: "Remove"
					}), /* @__PURE__ */ a(gu, {})]
				})]
			});
		}
		let e = l.id ?? `${u}-remove`, d = `${u}-remove-prefix`, f = !!(l["aria-label"] || l["aria-labelledby"]);
		return /* @__PURE__ */ o("span", {
			"data-selected": t ? "" : void 0,
			"data-disabled": l.disabled ? "" : void 0,
			className: B(hu.chip, s),
			children: [/* @__PURE__ */ a("span", {
				id: u,
				children: c
			}), /* @__PURE__ */ o("button", {
				type: "button",
				...l,
				id: e,
				"aria-label": f ? l["aria-label"] : "Remove",
				"aria-labelledby": f ? l["aria-labelledby"] : `${d} ${u}`,
				onClick: r,
				className: hu.chipRemove,
				children: [!f && /* @__PURE__ */ a("span", {
					id: d,
					className: hu.srOnly,
					children: "Remove"
				}), /* @__PURE__ */ a(gu, {})]
			})]
		});
	}
	return /* @__PURE__ */ a("button", {
		type: "button",
		...l,
		"aria-pressed": t,
		"data-selected": t ? "" : void 0,
		onClick: n,
		className: B(hu.chip, s),
		children: c
	});
}
var td = {
	group: "_group_ygz64_2",
	row: "_row_ygz64_11",
	rowButton: "_rowButton_ygz64_32",
	leading: "_leading_ygz64_61",
	body: "_body_ygz64_76",
	title: "_title_ygz64_84",
	subtitle: "_subtitle_ygz64_90",
	trailing: "_trailing_ygz64_95"
};
// src/list-row/ListRow.tsx
function nd() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M6 4l4 4-4 4" })
	});
}
function rd({ className: e, ...t }) {
	return /* @__PURE__ */ a("div", {
		...t,
		className: B(td.group, e)
	});
}
function id(e) {
	let { title: t, subtitle: n, leading: r, trailing: s, chevron: c, className: l, onClick: u } = e, d = { ...e };
	delete d.onClick, delete d.title, delete d.subtitle, delete d.leading, delete d.trailing, delete d.chevron, delete d.className;
	let f = /* @__PURE__ */ o(i, { children: [
		r && /* @__PURE__ */ a("span", {
			className: td.leading,
			children: r
		}),
		/* @__PURE__ */ o("span", {
			className: td.body,
			children: [/* @__PURE__ */ a("span", {
				className: td.title,
				children: t
			}), n && /* @__PURE__ */ a("span", {
				className: td.subtitle,
				children: n
			})]
		}),
		(s || c) && /* @__PURE__ */ o("span", {
			className: td.trailing,
			children: [s, c && /* @__PURE__ */ a(nd, {})]
		})
	] });
	return u ? /* @__PURE__ */ a("button", {
		type: "button",
		...d,
		onClick: u,
		className: B(td.row, td.rowButton, l),
		children: f
	}) : /* @__PURE__ */ a("div", {
		...d,
		className: B(td.row, l),
		children: f
	});
}
var ad = {
	root: "_root_142fa_2",
	viewport: "_viewport_142fa_8",
	content: "_content_142fa_21",
	scrollbar: "_scrollbar_142fa_25",
	thumb: "_thumb_142fa_42"
};
// src/scroll-area/ScrollArea.tsx
function od({ maxHeight: e = 200, children: t, className: n }) {
	return /* @__PURE__ */ o(I.Root, {
		className: B(ad.root, n),
		style: { maxHeight: e },
		children: [/* @__PURE__ */ a(I.Viewport, {
			className: ad.viewport,
			style: { maxHeight: e },
			children: /* @__PURE__ */ a(I.Content, {
				className: ad.content,
				children: t
			})
		}), /* @__PURE__ */ a(I.Scrollbar, {
			orientation: "vertical",
			className: ad.scrollbar,
			children: /* @__PURE__ */ a(I.Thumb, { className: ad.thumb })
		})]
	});
}
var sd = {
	skeleton: "_skeleton_7jovy_2",
	"mx-skeleton-pulse": "_mx-skeleton-pulse_7jovy_29"
};
// src/skeleton/Skeleton.tsx
function cd({ width: e = "100%", height: t = 16, shape: n = "rounded", style: r, className: i, ...o }) {
	return /* @__PURE__ */ a("span", {
		...o,
		"aria-hidden": "true",
		"data-shape": n,
		className: B(sd.skeleton, i),
		style: {
			width: e,
			height: t,
			...r
		}
	});
}
var ld = {
	root: "_root_hhq29_2",
	illustration: "_illustration_hhq29_14",
	icon: "_icon_hhq29_19",
	title: "_title_hhq29_35",
	description: "_description_hhq29_44",
	action: "_action_hhq29_52"
};
// src/empty-state/EmptyState.tsx
function ud() {
	return /* @__PURE__ */ o("svg", {
		viewBox: "0 0 140 100",
		width: "128",
		height: "92",
		"aria-hidden": "true",
		className: ld.illustration,
		children: [
			/* @__PURE__ */ a("ellipse", {
				cx: "70",
				cy: "86",
				rx: "46",
				ry: "7",
				fill: "currentColor",
				fillOpacity: "0.09"
			}),
			/* @__PURE__ */ a("rect", {
				x: "36",
				y: "60",
				width: "68",
				height: "22",
				rx: "11",
				fill: "var(--mx-palette-pistachio)",
				stroke: "var(--mx-palette-ink)",
				strokeWidth: "2.5"
			}),
			/* @__PURE__ */ a("rect", {
				x: "48",
				y: "37",
				width: "44",
				height: "21",
				rx: "10.5",
				fill: "var(--mx-palette-butter)",
				stroke: "var(--mx-palette-ink)",
				strokeWidth: "2.5"
			}),
			/* @__PURE__ */ a("circle", {
				cx: "70",
				cy: "23",
				r: "12",
				fill: "var(--mx-palette-tangerine)",
				stroke: "var(--mx-palette-ink)",
				strokeWidth: "2.5"
			}),
			/* @__PURE__ */ a("path", {
				d: "M108 26l2.4 5.2 5.2 2.4-5.2 2.4-2.4 5.2-2.4-5.2-5.2-2.4 5.2-2.4z",
				fill: "var(--mx-palette-periwinkle)"
			}),
			/* @__PURE__ */ a("circle", {
				cx: "28",
				cy: "40",
				r: "4.5",
				fill: "var(--mx-palette-bubblegum)"
			})
		]
	});
}
function dd({ icon: e, title: t, description: n, action: r, headingLevel: i = 3, className: s }) {
	let c = `h${i}`;
	return /* @__PURE__ */ o("div", {
		className: B(ld.root, s),
		children: [
			e ? /* @__PURE__ */ a("div", {
				className: ld.icon,
				"aria-hidden": "true",
				children: e
			}) : /* @__PURE__ */ a(ud, {}),
			/* @__PURE__ */ a(c, {
				className: ld.title,
				children: t
			}),
			n && /* @__PURE__ */ a("p", {
				className: ld.description,
				children: n
			}),
			r && /* @__PURE__ */ a("div", {
				className: ld.action,
				children: r
			})
		]
	});
}
// src/toast/physics.ts
var fd = {
	enter: {
		stiffness: 320,
		damping: 26,
		mass: 1
	},
	morph: {
		stiffness: 340,
		damping: 27,
		mass: 1
	},
	stack: {
		stiffness: 400,
		damping: 36,
		mass: 1
	}
};
function pd(e, t, n, r) {
	let i = Math.sqrt(t / r), a = n / (2 * Math.sqrt(t * r));
	if (a < 1) {
		let t = i * Math.sqrt(1 - a * a);
		return 1 - Math.exp(-a * i * e) * (Math.cos(t * e) + a * i / t * Math.sin(t * e));
	}
	if (a === 1) return 1 - Math.exp(-i * e) * (1 + i * e);
	let o = i * Math.sqrt(a * a - 1), s = -a * i + o, c = -a * i - o;
	return 1 - (c * Math.exp(s * e) - s * Math.exp(c * e)) / (c - s);
}
function md(e = {}) {
	let { stiffness: t = 170, damping: n = 18, mass: r = 1 } = e, i = (e) => pd(e, t, n, r), a = 1 / 120, o = 0;
	for (let e = 0; e <= 5; e += a) Math.abs(1 - i(e)) > .001 && (o = e);
	o = Math.max(o + a, .05);
	let s = Math.max(2, Math.ceil(o * 60)), c = [];
	for (let e = 0; e <= s; e++) c.push(String(+i(e / s * o).toFixed(4)));
	return c[s] = "1", {
		easing: `linear(${c.join(",")})`,
		duration: Math.round(o * 1e3)
	};
}
function hd(e, t) {
	return t ? {
		enter: {
			...e.enter,
			...t.enter
		},
		morph: {
			...e.morph,
			...t.morph
		},
		stack: {
			...e.stack,
			...t.stack
		}
	} : e;
}
var gd = class {
	x;
	v = 0;
	to;
	cfg;
	constructor(e, t) {
		this.x = e, this.to = e, this.cfg = {
			stiffness: 170,
			damping: 18,
			mass: 1,
			...t
		};
	}
	tune(e) {
		Object.assign(this.cfg, e);
	}
	step(e) {
		let { stiffness: t, damping: n, mass: r } = this.cfg, i = 1 / 240;
		for (let a = 0; a < e; a += i) this.v += (-t * (this.x - this.to) - n * this.v) / r * i, this.x += this.v * i;
		return Math.abs(this.v) < .05 && Math.abs(this.x - this.to) < .05 ? (this.x = this.to, this.v = 0, !1) : !0;
	}
}, _d = /* @__PURE__ */ new Set(), ef = 0, tf = 0;
function nf(e) {
	let t = Math.min(.1, Math.max(0, (e - tf) / 1e3));
	tf = e;
	for (let e of _d) e(t) || _d.delete(e);
	ef = _d.size ? requestAnimationFrame(nf) : 0;
}
function rf(e) {
	_d.add(e), !ef && typeof requestAnimationFrame == "function" && (tf = performance.now(), ef = requestAnimationFrame(nf));
}
function af(e) {
	_d.delete(e), !_d.size && ef && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(ef), ef = 0);
}
// src/toast/icons.ts
var of = "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18", sf = {
	success: [of, "M7.9 12.4l3 3 5.3-6"],
	error: [
		of,
		"M9.3 9.3l5.4 5.4",
		"M14.7 9.3l-5.4 5.4"
	],
	warning: [
		of,
		"M12 7.6v5.2",
		"M12 16.3h.01"
	],
	info: [
		of,
		"M12 11v5.2",
		"M12 7.8h.01"
	],
	loading: [of]
};
function cf(e, t) {
	if (!t) return e;
	let n = { ...e };
	for (let e of Object.keys(t)) {
		let r = t[e];
		r && r.length > 0 && (n[e] = [...r]);
	}
	return n;
}
// src/toast/sound.ts
var lf, uf = {
	success: [[
		392,
		0,
		1
	], [
		523.3,
		.1,
		1
	]],
	error: [[
		233.1,
		0,
		1
	], [
		185,
		.13,
		1
	]],
	warning: [[
		349.2,
		0,
		.8
	], [
		349.2,
		.16,
		.6
	]],
	info: [[
		466.2,
		0,
		.9
	]]
};
function df(e, t, n, r, i) {
	let a = e.currentTime + r, o = n * (1 + (Math.random() - .5) * .008);
	for (let [n, r, s] of [[
		1,
		.6,
		.5
	], [
		2,
		.06,
		.15
	]]) {
		let c = e.createOscillator(), l = e.createGain();
		c.frequency.value = o * n, l.gain.setValueAtTime(1e-4, a), l.gain.linearRampToValueAtTime(r * i, a + .015), l.gain.exponentialRampToValueAtTime(1e-4, a + s), c.connect(l).connect(t), c.start(a), c.stop(a + s + .05);
	}
}
function ff(e, t = .5) {
	let n = uf[e];
	if (!n || typeof window > "u") return;
	let r = window.AudioContext || window.webkitAudioContext;
	if (r) try {
		if ((lf ??= new r()).state === "suspended" && lf.resume().catch(() => {}), lf.state === "closed") return;
		let e = lf.createGain();
		e.gain.value = Math.min(1, Math.max(0, t)) * .45;
		let i = lf.createBiquadFilter();
		i.type = "lowpass", i.frequency.value = 1300;
		let a = lf.createDelay();
		a.delayTime.value = .11;
		let o = lf.createGain();
		o.gain.value = .1, e.connect(i), i.connect(lf.destination), i.connect(a).connect(o).connect(lf.destination);
		for (let [t, r, i] of n) df(lf, e, t, r, i);
	} catch {}
}
// src/toast/store.ts
var pf = {
	openDelay: 450,
	closing: 340,
	exit: 220,
	duration: 5e3
}, mf = (e, t) => e === "loading" || e === "error" || t ? 0 : pf.duration, hf = Symbol("mx.toast.countdown"), gf = (e) => e.lifeTimer === void 0 ? e.remaining : Math.max(0, e.remaining - (Date.now() - e.startedAt)), _f = {
	region: "Notifications",
	dismiss: "Dismiss notification"
}, ep = (e) => Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
function tp(e) {
	return e === "success" || e === "error" || e === "warning" || e === "info" || e === "loading" ? e : e === "danger" || e === "destructive" ? "error" : e === "accent" ? "success" : "info";
}
function np(e) {
	let t = {
		toasts: [],
		position: e?.position ?? "top-center",
		theme: e?.theme ?? "system",
		labels: e?.labels ? {
			..._f,
			...ep(e.labels)
		} : _f,
		filled: e?.filled ?? !1,
		springs: hd(fd, e?.springs),
		icons: cf(sf, e?.icons),
		status: "",
		alert: ""
	}, n = !1, r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), a = 0, o = e?.sound ?? !1, s = e?.volume ?? .5, c = e?.held ?? "list", l = !1, u = [], d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = typeof document > "u" ? void 0 : document, m = !!p?.hidden, h = () => {
		for (let e of r) e();
	}, g = (e) => {
		t = {
			...t,
			toasts: e
		}, h();
	}, _ = (e) => t.toasts.find((t) => t.id === e), v = (e, n) => g(t.toasts.map((t) => t.id === e ? {
		...t,
		...n
	} : t)), y = (e, r, i, a) => {
		try {
			typeof o == "function" ? o(e) : (o === !0 || o === "mercury" && ot()) && ff(e, s);
		} catch {}
		let c = i ? `${r}. ${i}` : r, l = a ? `${c}. Actions available.` : c;
		try {
			let t = p;
			t && typeof t.ariaNotify == "function" && t.ariaNotify(l, { priority: e === "error" ? "high" : "normal" });
		} catch {}
		n = !n;
		let u = l + (n ? "\xA0" : "");
		t = {
			...t,
			[e === "error" ? "alert" : "status"]: u
		}, h();
	};
	function b(e) {
		let t = i.get(e);
		t && (clearTimeout(t.lifeTimer), t.lifeTimer = void 0, _(e)?.phase === "open" && !t.paused && !m && t.base > 0 && (t.startedAt = Date.now(), t.lifeTimer = setTimeout(() => T(e), t.remaining)), t.countdownSubs?.forEach((e) => e()));
	}
	function x(e, n, r = {}) {
		let o = !!(r.action || r.secondary || r.image || r.meta || r.className || r.material !== void 0 || r.filled !== void 0);
		if (r.id === void 0 && !o) {
			let a = t.toasts.at(-1);
			if (a && a.type === e && a.title === n && a.description === r.description && a.duration === (r.duration ?? mf(e, !1)) && a.progress === r.progress && !a.action && !a.secondary && !a.image && !a.meta && !a.className && a.material === void 0 && a.filled === void 0 && (a.phase === "enter" || a.phase === "open")) return function(e) {
				let t = i.get(e), n = _(e);
				t && n && (v(e, { count: n.count + 1 }), t.remaining = t.base, b(e));
			}(a.id), f.get(a.id) ?? a.id;
		}
		let s = r.id ?? `mx-toast-${++a}`;
		if (r.id === void 0) for (; i.has(s) || d.has(s) || u.some((e) => e.id === s);) s = `mx-toast-${++a}`;
		let p = t.toasts.filter((e) => e.phase === "enter" || e.phase === "open"), m = (r.duration ?? mf(e, !!(r.action || r.secondary))) === 0, h = (e) => i.get(e.id)?.base === 0 && e.type !== "loading", x = r.id === void 0 ? void 0 : u.find((e) => e.id === s);
		if (x) return Object.assign(x, {
			type: e,
			title: n,
			opts: r,
			holds: m
		}), s;
		let S = r.id === void 0 ? void 0 : _(d.get(s) ?? s);
		if (c === "queue" && !l && !S && (p.some(h) || u.length)) return u.push({
			id: s,
			type: e,
			title: n,
			opts: r,
			holds: m
		}), s;
		let C = S ?? p.at(-1);
		if (c === "list" && !S && (m ? C && h(C) && (C = void 0) : C = p.filter((e) => !h(e)).at(-1)), C) return S && (S.phase === "closing" || S.phase === "exit") && (clearTimeout(i.get(S.id)?.phaseTimer), v(S.id, { phase: "open" })), d.set(s, C.id), f.set(C.id, s), v(C.id, { count: 1 }), w(C.id, {
			type: e,
			title: n,
			description: r.description ?? "",
			action: r.action ?? null,
			secondary: r.secondary ?? null,
			meta: r.meta ?? null,
			image: r.image ?? null,
			className: r.className ?? null,
			filled: r.filled ?? null,
			material: r.material ?? null,
			progress: r.progress ?? null,
			...r.duration !== void 0 && { duration: r.duration }
		}), s;
		f.set(s, s);
		let T = r.duration ?? mf(e, !!(r.action || r.secondary)), E = {
			startedAt: 0,
			remaining: T,
			base: T,
			paused: !1
		};
		return i.set(s, E), g([...t.toasts, {
			id: s,
			type: e,
			title: n,
			description: r.description,
			phase: "enter",
			duration: E.remaining,
			action: r.action,
			secondary: r.secondary,
			meta: r.meta,
			image: r.image,
			progress: r.progress,
			count: 1,
			className: r.className,
			filled: r.filled,
			material: r.material
		}]), y(e, n, r.description, !!(r.action || r.secondary)), E.phaseTimer = setTimeout(() => {
			_(s)?.phase === "enter" && (v(s, { phase: "open" }), b(s));
		}, pf.openDelay), s;
	}
	function S() {
		if (u.length && !t.toasts.some((e) => e.phase === "enter" || e.phase === "open")) {
			let e = u.shift();
			l = !0, x(e.type, e.title, {
				...e.opts,
				id: e.id
			}), l = !1;
		}
	}
	function C(e, t) {
		let n = u.find((t) => t.id === e);
		if (n) {
			let e = n.opts;
			for (let [r, i] of Object.entries(t)) i !== void 0 && (r === "type" ? n.type = i : r === "title" ? n.title = i : e[r] = i ?? void 0);
			n.holds = (n.opts.duration ?? mf(n.type, !!(n.opts.action || n.opts.secondary))) === 0;
			return;
		}
		let r = d.get(e) ?? e;
		f.get(r) === e && w(r, t);
	}
	function w(e, t) {
		let n = _(e), r = i.get(e);
		if (n && r) {
			if (v(e, {
				...t.title !== void 0 && { title: t.title },
				...t.description !== void 0 && { description: t.description || void 0 },
				...t.progress !== void 0 && { progress: t.progress ?? void 0 },
				...t.action !== void 0 && { action: t.action ?? void 0 },
				...t.secondary !== void 0 && { secondary: t.secondary ?? void 0 },
				...t.meta !== void 0 && { meta: t.meta ?? void 0 },
				...t.image !== void 0 && { image: t.image ?? void 0 },
				...t.className !== void 0 && { className: t.className ?? void 0 },
				...t.filled !== void 0 && { filled: t.filled ?? void 0 },
				...t.material !== void 0 && { material: t.material ?? void 0 },
				...t.type !== void 0 && { type: t.type }
			}), t.duration !== void 0) r.remaining = t.duration;
			else if (t.type !== void 0 || t.action !== void 0 || t.secondary !== void 0) {
				let t = _(e);
				r.remaining = mf(t.type, !!(t.action || t.secondary));
			}
			if ((t.duration !== void 0 || t.type !== void 0 || t.action !== void 0 || t.secondary !== void 0) && (r.base = r.remaining, v(e, { duration: r.remaining })), b(e), (t.progress === void 0 || t.type !== void 0 || t.progress === 1 && (t.title !== void 0 && t.title !== n.title || t.description !== void 0 && t.description !== n.description)) && (t.title !== void 0 || t.description !== void 0 || t.type !== void 0)) {
				let r = _(e);
				y(t.type ?? n.type, t.title ?? n.title, t.description === void 0 ? n.description : t.description || void 0, !!(r?.action || r?.secondary));
			}
		}
	}
	function T(e, n = {}) {
		let r = _(e), a = i.get(e);
		if (!r || !a || r.phase === "exit" || r.phase === "closing" && !n.immediate) return;
		clearTimeout(a.phaseTimer), E(a);
		let o = () => {
			v(e, { phase: "exit" }), a.phaseTimer = setTimeout(() => {
				i.delete(e), f.delete(e), d.forEach((t, n) => {
					t === e && d.delete(n);
				}), g(t.toasts.filter((t) => t.id !== e)), S();
			}, pf.exit);
		};
		if (n.immediate) return o();
		v(e, { phase: "closing" }), a.phaseTimer = setTimeout(o, pf.closing);
	}
	function E(e) {
		e.lifeTimer !== void 0 && (e.remaining = gf(e), clearTimeout(e.lifeTimer), e.lifeTimer = void 0, e.countdownSubs?.forEach((e) => e()));
	}
	function D(e) {
		if (e === void 0) {
			for (let e of i.keys()) D(e);
			return;
		}
		let t = i.get(e);
		t && !t.paused && (t.paused = !0, E(t));
	}
	function O(e) {
		if (e === void 0) {
			for (let e of i.keys()) O(e);
			return;
		}
		let t = i.get(e);
		t && (t.paused = !1, b(e));
	}
	return p?.addEventListener("visibilitychange", () => {
		m !== p.hidden && ((m = p.hidden) ? i.forEach(E) : i.forEach((e, t) => b(t)));
	}), {
		[hf](e, t) {
			let n = i.get(e);
			if (!n) return;
			let r = n.countdownSubs ??= /* @__PURE__ */ new Set();
			return r.add(t), {
				remaining: () => n.base > 0 ? Math.min(1, gf(n) / n.base) : 1,
				running: () => n.lifeTimer !== void 0,
				unsubscribe: () => {
					r.delete(t);
				}
			};
		},
		show: x,
		add: function(e) {
			let t = tp(e.type), n = e.title ?? e.description ?? "Notification", r = e.title ? e.description : void 0;
			return x(t, n, {
				id: e.id,
				description: r,
				duration: e.duration ?? e.timeout,
				action: e.action,
				secondary: e.secondary,
				meta: e.meta,
				image: e.image,
				progress: e.progress,
				className: e.className,
				filled: e.filled,
				material: e.material
			});
		},
		success: (e, t) => x("success", e, t),
		error: (e, t) => x("error", e, t),
		warning: (e, t) => x("warning", e, t),
		info: (e, t) => x("info", e, t),
		loading: (e, t) => x("loading", e, t),
		promise: function(e, t) {
			let n = x("loading", t.loading), r;
			try {
				r = typeof e == "function" ? e() : e;
			} catch (e) {
				r = Promise.reject(e);
			}
			return r.then((e) => C(n, {
				type: "success",
				title: typeof t.success == "function" ? t.success(e) : t.success
			}), (e) => C(n, {
				type: "error",
				title: typeof t.error == "function" ? t.error(e) : t.error
			})), r;
		},
		update: C,
		act: function(e, t = "action") {
			let n = _(e);
			if (!n || n.phase === "closing" || n.phase === "exit") return;
			let r = f.get(e), i = n[t]?.onClick();
			f.get(e) === r && _(e) === n && (i && typeof i == "object" && !("then" in i) ? w(e, {
				action: null,
				secondary: null,
				...i
			}) : T(e));
		},
		dismiss: function(e, n = {}) {
			if (e === void 0) {
				u.length = 0, t.toasts.forEach((e) => T(e.id, n));
				return;
			}
			let r = u.findIndex((t) => t.id === e);
			if (r >= 0) {
				u.splice(r, 1);
				return;
			}
			let i = e, a = d.get(i) ?? i;
			f.get(a) === i ? T(a, n) : d.delete(i);
		},
		close: T,
		pause: D,
		resume: O,
		configure: function(e) {
			e.held && (c = e.held), e.sound !== void 0 && (o = e.sound), e.volume !== void 0 && (s = e.volume);
			let n = e.labels ? {
				...t.labels,
				...ep(e.labels)
			} : t.labels, r = e.springs ? hd(t.springs, e.springs) : t.springs, i = e.icons ? cf(t.icons, e.icons) : t.icons, a = e.position ?? t.position, l = e.theme ?? t.theme, u = e.filled ?? t.filled;
			(a !== t.position || l !== t.theme || u !== t.filled || n.region !== t.labels.region || n.dismiss !== t.labels.dismiss || e.springs !== void 0 || e.icons !== void 0) && (t = {
				...t,
				position: a,
				theme: l,
				filled: u,
				labels: n,
				springs: r,
				icons: i
			}, h());
		},
		subscribe(e) {
			return r.add(e), () => {
				r.delete(e);
			};
		},
		getState: () => t
	};
}
var rp = np(), ip = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), ap = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, op = /* @__PURE__ */ new Set(), sp = !1;
function cp(e) {
	e && (op.add(e), sp || (sp = !0, requestAnimationFrame(() => {
		sp = !1;
		for (let e of op) {
			if (!e.isConnected) continue;
			let t = parseFloat(getComputedStyle(e).getPropertyValue("--mx-toast-gap")) || 8, n = [...e.querySelectorAll("[data-toast-slot]")].map((e) => [Number(e.style.getPropertyValue("--mx-toast-i")) || 0, e]).sort((e, t) => e[0] - t[0]), r = (e) => e.firstElementChild?.getAttribute("data-phase");
			n.filter(([, e]) => r(e) === "enter" || r(e) === "open").length > 1 ? e.setAttribute("data-list", "") : n.length <= 1 && e.removeAttribute("data-list");
			let i = 0;
			for (let [, e] of n) {
				let n = `${i}px`;
				e.style.getPropertyValue("--mx-toast-ey") || (e.setAttribute("data-new", ""), requestAnimationFrame(() => requestAnimationFrame(() => e.removeAttribute("data-new")))), e.style.getPropertyValue("--mx-toast-ey") !== n && e.style.setProperty("--mx-toast-ey", n), r(e) !== "closing" && r(e) !== "exit" && (i += e.offsetHeight + t);
			}
		}
		op.clear();
	})));
}
function lp(e, t, n, r) {
	let i = e.firstElementChild;
	if (!(i instanceof HTMLElement)) return () => {};
	let a = i.querySelector("[data-toast-body]"), o = getComputedStyle(i), s = parseFloat(o.getPropertyValue("--mx-toast-size")) || 44, c = Number(o.getPropertyValue("--mx-toast-dir")) || -1, l = c * (s + (parseFloat(o.getPropertyValue("--mx-toast-pad")) || 16) + 24), u = () => {
		let e = parseFloat(o.getPropertyValue("--mx-toast-radius"));
		return Number.isNaN(e) ? 24 : e;
	}, d = (e, t) => {
		let n = parseFloat(o.getPropertyValue(e));
		return Number.isNaN(n) ? t : n;
	}, f = () => !!(r.reducedMotion?.() || ap()), p = d("--mx-toast-enter-scale", .5), m = d("--mx-toast-stretch", 1), h = n.getState().springs, g = new gd(s, h.morph), _ = new gd(s, h.morph), v = new gd(l, h.enter);
	v.to = 0;
	let y = new gd(0, {
		stiffness: 520,
		damping: 13,
		mass: 1
	}), b = n.getState().toasts.find((e) => e.id === t)?.phase ?? "enter", x = s, S = 0, C = s, w = s, T = () => {
		let e = ip((g.x - s) / Math.max(1, x - s)), t = ip(S > 2 ? (g.x - x) / S : (e - .45) / .55), n = (v.x - l) / -l, r = ip(Math.abs(v.v) / 6e3, 0, .18) * m, a = ip(Math.abs(g.v) / 2e4, 0, .05), o = p + (1 - p) * n;
		i.style.width = `${g.x}px`, i.style.height = `${_.x}px`, i.style.setProperty("--mx-toast-r", `${Math.min(_.x / 2, u())}px`), i.style.translate = `${y.x}px ${v.x}px`, i.style.scale = `${o * (1 - r * .7) * (1 + a * .5)} ${o * (1 + r) * (1 - a)}`, i.style.opacity = String(ip(n * 2)), i.style.setProperty("--mx-toast-tp", e.toFixed(3)), i.style.setProperty("--mx-toast-ap", t.toFixed(3)), i.toggleAttribute("data-settled", e >= 1);
	}, E = (e) => {
		let t = r.timeScale?.() ?? 1, n = e * Math.max(.05, t), a = [
			g.step(n),
			_.step(n),
			v.step(n),
			y.step(n)
		].some(Boolean);
		return T(), !a && b !== "exit" && (i.style.translate = "none", i.style.scale = "none"), a;
	}, D = () => {
		f() ? ([
			g,
			_,
			v,
			y
		].forEach((e) => {
			e.x = e.to, e.v = 0;
		}), T(), i.style.translate = "none", i.style.scale = "none") : rf(E);
	}, O, k = () => {
		let e = b === "open";
		g.to = e ? C : s, _.to = e ? w : s;
	}, A = () => {
		if (!a) return;
		let e = a.querySelector("[data-toast-copy]"), t = a.querySelector("[data-toast-action], [data-toast-close]"), n = [...a.querySelectorAll("[data-toast-action], [data-toast-close]")], r = !!(e && n.some((t) => t.offsetTop >= e.offsetTop + e.offsetHeight));
		a.toggleAttribute("data-wrapped", r), C = Math.ceil((s + a.offsetWidth) / 2) * 2, w = Math.max(s, a.offsetHeight);
		let i = !!(t && e && t.offsetTop >= e.offsetTop + e.offsetHeight);
		x = t && e && !i ? s + e.offsetWidth + 6 : C, S = C - x, b === "open" && (k(), D());
	}, j = typeof ResizeObserver < "u" ? new ResizeObserver(() => cp(e.parentElement)) : null;
	j?.observe(e), cp(e.parentElement);
	let M = typeof ResizeObserver < "u" ? new ResizeObserver(A) : null;
	a && M?.observe(a), A(), b === "open" && (g.x = C, _.x = w), D();
	let N = (e) => {
		if (!f()) {
			if (e === "error") y.v = 380;
			else if (e === "warning") v.v = -c * 200;
			else return;
			D();
		}
	}, P = n.getState().toasts.find((e) => e.id === t)?.type, F = n.getState().toasts.find((e) => e.id === t)?.count ?? 1, I = n.subscribe(() => {
		cp(e.parentElement);
		let r = n.getState(), i = r.toasts.find((e) => e.id === t);
		i && (i.count > F && b === "open" && (v.v = -c * 240, D()), F = i.count, i.type !== P && (P = i.type, b === "open" && N(i.type)), i.phase !== b && ((b = i.phase) === "closing" ? (g.tune({
			stiffness: 380,
			damping: 36
		}), _.tune({
			stiffness: 380,
			damping: 36
		}), g.v = 320) : (g.tune(r.springs.morph), _.tune(r.springs.morph), b === "open" && (g.v = -260, clearTimeout(O), O = setTimeout(() => {
			P && N(P);
		}, 200))), b !== "exit" && (k(), D())));
	}), L = a?.querySelector("[data-toast-copy]"), ee = (e) => ({
		html: e.innerHTML,
		node: e.cloneNode(!0),
		w: e.offsetWidth,
		title: e.querySelector("[data-toast-title]")?.innerHTML,
		kind: `${i.dataset.type}|${!!i.querySelector("[data-toast-progress]")}`
	}), te = L ? ee(L) : void 0, ne, re = 0, ie = typeof MutationObserver < "u" ? new MutationObserver(() => {
		if (!L || !a) return;
		let e = te;
		if (te = ee(L), !e || e.html === te.html || e.title === te.title || e.kind === te.kind && te.kind.endsWith("true") || b !== "open" || f() || performance.now() - re < 450) return;
		re = performance.now(), ne?.remove(), ne = document.createElement("div"), ne.className = L.className, ne.setAttribute("data-toast-ghost", ""), ne.setAttribute("aria-hidden", "true"), ne.style.width = `${e.w}px`, ne.append(...e.node.childNodes), a.append(ne);
		let t = ne, n = "cubic-bezier(.2,.8,.2,1)";
		typeof t.animate == "function" ? (t.animate([{
			opacity: 1,
			transform: "none",
			filter: "blur(0)"
		}, {
			opacity: 0,
			transform: "translateY(-12px)",
			filter: "blur(4px)"
		}], {
			duration: 280,
			easing: n,
			fill: "forwards"
		}).onfinish = () => t.remove(), L.animate([{
			opacity: 0,
			transform: "translateY(12px)",
			filter: "blur(4px)"
		}, {
			opacity: 1,
			transform: "none",
			filter: "blur(0)"
		}], {
			duration: 380,
			easing: n
		})) : t.remove();
	}) : null;
	L && ie?.observe(L, {
		childList: !0,
		characterData: !0,
		subtree: !0
	});
	let ae = () => i.querySelector("[data-toast-svg]"), R, oe = null, se = () => {
		R?.cancel(), R = void 0, (oe = ae()) && !f() && typeof oe.animate == "function" && (R = oe.animate([{ rotate: "0deg" }, { rotate: "360deg" }], {
			duration: 800,
			iterations: 1e400
		}));
	}, ce = i.dataset.type;
	ce === "loading" && se();
	let le = setTimeout(() => i.setAttribute("data-ready", ""), 900), ue = typeof MutationObserver < "u" ? new MutationObserver(() => {
		let e = i.dataset.type;
		if (e === ce) return;
		let t = ce;
		if (ce = e, e === "loading") {
			se();
			return;
		}
		let r = ae();
		if (r && t !== "loading" && !f() && typeof r.animate == "function") {
			let { easing: e, duration: t } = md(n.getState().springs.stack);
			r.animate([{
				scale: "0.6",
				opacity: .3
			}, {
				scale: "1",
				opacity: 1
			}], {
				duration: t,
				easing: e
			});
		}
		let a = oe;
		if (t === "loading" && R && a?.isConnected && typeof a.animate == "function") {
			let e = Number(R.currentTime ?? 0) % 800 / 800 * 360;
			R.cancel(), R = void 0, a.animate([{ rotate: `${e}deg` }, { rotate: "360deg" }], {
				duration: 650,
				easing: "cubic-bezier(.2,.7,.2,1)"
			});
		}
	}) : null, de = typeof MutationObserver < "u" ? new MutationObserver(() => {
		ce !== "loading" || oe?.isConnected && oe === ae() || se();
	}) : null;
	return de?.observe(i, {
		childList: !0,
		subtree: !0
	}), ue?.observe(i, {
		attributes: !0,
		attributeFilter: ["data-type"]
	}), () => {
		af(E), clearTimeout(O), clearTimeout(le), de?.disconnect(), ue?.disconnect(), R?.cancel(), M?.disconnect(), j?.disconnect(), ie?.disconnect(), I(), ne?.remove();
	};
}
function up(e, t, n) {
	let r = 0, i = 0, a = 0, o = !1, s = () => e.closest("[data-toast-viewport]")?.dataset.position?.startsWith("top") ? -1 : 1, c = (t) => {
		t.button !== 0 || t.target.closest("button") || (r = t.clientX, i = t.clientY, a = t.timeStamp, o = !0, e.setPointerCapture(t.pointerId), e.setAttribute("data-dragging", ""));
	}, l = (t) => {
		if (!o) return;
		let n = t.clientX - r, a = t.clientY - i;
		a * s() < 0 && (a *= .2), e.style.setProperty("--mx-toast-dx", `${n}px`), e.style.setProperty("--mx-toast-dy", `${a}px`);
	}, u = (c) => {
		if (!o) return;
		o = !1;
		let l = c.clientX - r, u = c.clientY - i, d = u * s(), f = Math.hypot(l, d) / Math.max(1, c.timeStamp - a), p = d > 40 || Math.abs(l) > 80 || f > .5 && (d > 15 || Math.abs(l) > 15);
		if (e.removeAttribute("data-dragging"), p) {
			let r = Math.hypot(l, u) || 1, i = Math.max(160, f * 320);
			e.setAttribute("data-flung", ""), e.style.setProperty("--mx-toast-dx", `${l / r * i}px`), e.style.setProperty("--mx-toast-dy", `${u / r * i}px`), n.close(t, { immediate: !0 });
		} else e.style.removeProperty("--mx-toast-dx"), e.style.removeProperty("--mx-toast-dy");
	}, d = () => {
		o && (o = !1, e.removeAttribute("data-dragging"), e.style.removeProperty("--mx-toast-dx"), e.style.removeProperty("--mx-toast-dy"));
	};
	return e.addEventListener("pointerdown", c), e.addEventListener("pointermove", l), e.addEventListener("pointerup", u), e.addEventListener("pointercancel", d), () => {
		e.removeEventListener("pointerdown", c), e.removeEventListener("pointermove", l), e.removeEventListener("pointerup", u), e.removeEventListener("pointercancel", d);
	};
}
function dp(e, t, n, r) {
	let i = n[hf](t, s);
	if (!i) return () => {};
	let a = () => !!(r.reducedMotion?.() || ap()), o = () => {
		let t = i.remaining();
		return e.style.setProperty("--mx-toast-time-left", String(t)), i.running() && t > 0;
	};
	function s() {
		let e = n.getState().toasts.find((e) => e.id === t);
		(e?.action || e?.secondary) && e.duration > 0 && o() && !a() ? rf(o) : af(o);
	}
	return s(), () => {
		i.unsubscribe(), af(o), e.style.removeProperty("--mx-toast-time-left");
	};
}
function fp(e, t, n = rp, r = {}) {
	let i = up(e, t, n), a = lp(e, t, n, r), o = dp(e, t, n, r);
	return () => {
		i(), a(), o();
	};
}
var pp = "dialog,[role=\"dialog\"],[aria-modal=\"true\"],[role=\"menu\"],[role=\"listbox\"],input,textarea,select,[contenteditable]", mp = 0, hp = /* @__PURE__ */ new Map(), gp = null;
function _p(e) {
	if (!e || !e.contains(document.activeElement)) return;
	let t = e.closest("[data-toast-viewport]"), n = (t ? [...t.querySelectorAll("[data-toast-slot]")].filter((t) => t !== e && t.firstElementChild?.getAttribute("data-phase") === "open") : []).at(-1);
	n ? (n.querySelector("button:not([tabindex=\"-1\"])") ?? n).focus() : gp && gp.isConnected && (gp.focus(), gp = null);
}
function em(e) {
	if (!e.defaultPrevented) {
		if (e.key === "Escape") {
			let t = document.activeElement;
			if (t?.closest(pp)) return;
			let n = t?.closest("[data-toast-viewport] [data-toast-slot]"), r = n?.closest("[data-toast-viewport]"), i = (r && hp.get(r)) ?? rp, a = r?.querySelectorAll("[data-toast-slot]"), o = n && a ? i.getState().toasts[[...a].indexOf(n)] : void 0, s = o && (o.phase === "enter" || o.phase === "open") ? o.id : void 0;
			if (n && !s) return;
			let c = [.../* @__PURE__ */ new Set([rp, ...hp.values()])].filter((e) => e.getState().toasts.length > 0);
			if (!c.length) return;
			e.preventDefault(), n && _p(n), s ? i.close(s) : c.forEach((e) => e.dismiss());
		} else if (e.altKey && (e.code === "KeyT" || e.key.toLowerCase() === "t")) {
			let t = document.querySelectorAll("[data-toast-viewport] [data-toast-slot]"), n = t[t.length - 1], r = n?.querySelector("button:not([tabindex=\"-1\"])") ?? n;
			if (r) {
				e.preventDefault(), document.activeElement instanceof HTMLElement && !document.activeElement.closest("[data-toast-viewport]") && (gp = document.activeElement);
				let t = r.closest("[data-toast-slot]");
				if (t && !t.hasAttribute("data-shortcut-focus")) {
					t.setAttribute("data-shortcut-focus", "");
					let e = (n) => {
						t.contains(n.relatedTarget) || (t.removeAttribute("data-shortcut-focus"), t.removeEventListener("focusout", e));
					};
					t.addEventListener("focusout", e);
				}
				r.focus();
				let n = r.closest("[data-toast-viewport]");
				((n && hp.get(n)) ?? rp).pause();
			}
		}
	}
}
function tm() {
	if (typeof document > "u") return () => {};
	mp++ === 0 && document.addEventListener("keydown", em);
	let e = !1;
	return () => {
		e || (e = !0, --mp === 0 && document.removeEventListener("keydown", em));
	};
}
var nm = {
	liveHost: "_liveHost_gzg6e_2",
	sr: "_sr_gzg6e_6",
	viewport: "_viewport_gzg6e_19",
	slot: "_slot_gzg6e_151",
	pill: "_pill_gzg6e_230",
	body: "_body_gzg6e_258",
	"mx-toast-out": "_mx-toast-out_gzg6e_862",
	icon: "_icon_gzg6e_378",
	media: "_media_gzg6e_388",
	"mx-toast-swap": "_mx-toast-swap_gzg6e_862",
	badge: "_badge_gzg6e_398",
	svg: "_svg_gzg6e_406",
	"mx-toast-draw": "_mx-toast-draw_gzg6e_862",
	"mx-toast-pulse": "_mx-toast-pulse_gzg6e_862",
	"mx-toast-ripple": "_mx-toast-ripple_gzg6e_862",
	"mx-toast-shake": "_mx-toast-shake_gzg6e_862",
	"mx-toast-drop": "_mx-toast-drop_gzg6e_862",
	"mx-toast-dot": "_mx-toast-dot_gzg6e_862",
	copy: "_copy_gzg6e_510",
	title: "_title_gzg6e_536",
	count: "_count_gzg6e_542",
	meta: "_meta_gzg6e_543",
	desc: "_desc_gzg6e_553",
	"mx-toast-in-up": "_mx-toast-in-up_gzg6e_862",
	timer: "_timer_gzg6e_564",
	progress: "_progress_gzg6e_576",
	action: "_action_gzg6e_599",
	close: "_close_gzg6e_600",
	"mx-toast-in-btn": "_mx-toast-in-btn_gzg6e_862",
	secondary: "_secondary_gzg6e_604",
	"mx-toast-fade": "_mx-toast-fade_gzg6e_862"
}, rm = e.createContext(rp);
function im({ item: t, index: n, labels: r, icons: i, defaultFilled: s, store: c, reducedRef: l, timeScaleRef: u }) {
	let d = e.useRef(null), f = t.duration === 0 && t.type !== "loading" && !t.secondary, p = t.filled ?? s;
	e.useEffect(() => {
		let e = d.current;
		if (e) return fp(e, t.id, c, {
			reducedMotion: () => l.current,
			timeScale: () => u.current
		});
	}, [
		t.id,
		c,
		l,
		u
	]);
	let m = { "--mx-toast-i": n }, h = { "--mx-toast-pg": t.progress }, g = () => c.act(t.id, "action"), _ = () => c.act(t.id, "secondary"), v = () => {
		_p(d.current), c.close(t.id);
	}, y = i[t.type] ?? i.info;
	return /* @__PURE__ */ a("div", {
		ref: d,
		className: nm.slot,
		"data-toast-slot": "",
		tabIndex: -1,
		style: m,
		children: /* @__PURE__ */ o("div", {
			className: B(nm.pill, t.className),
			"data-phase": t.phase,
			"data-type": t.type,
			"data-filled": p && !t.material ? "true" : void 0,
			"data-material": t.material,
			children: [
				(t.action || t.secondary) && t.duration > 0 && /* @__PURE__ */ a("div", { className: nm.timer }),
				t.progress !== void 0 && /* @__PURE__ */ a("div", {
					className: nm.progress,
					"data-toast-progress": "",
					style: h
				}),
				/* @__PURE__ */ a("div", {
					className: nm.icon,
					children: t.image ? /* @__PURE__ */ a("img", {
						className: nm.media,
						src: t.image,
						alt: "",
						width: 28,
						height: 28
					}) : /* @__PURE__ */ a("div", {
						className: nm.badge,
						children: /* @__PURE__ */ a("svg", {
							className: nm.svg,
							"data-toast-svg": "",
							viewBox: "0 0 24 24",
							width: 22,
							height: 22,
							"aria-hidden": "true",
							children: y.map((e) => /* @__PURE__ */ a("path", {
								d: e,
								pathLength: 1
							}, e))
						})
					})
				}),
				/* @__PURE__ */ o("div", {
					className: nm.body,
					"data-toast-body": "",
					children: [
						/* @__PURE__ */ o("div", {
							className: nm.copy,
							"data-toast-copy": "",
							children: [/* @__PURE__ */ o("div", {
								className: nm.title,
								"data-toast-title": "",
								children: [
									t.title,
									t.count > 1 && /* @__PURE__ */ o("span", {
										className: nm.count,
										children: ["×", t.count]
									}),
									t.meta && /* @__PURE__ */ a("span", {
										className: nm.meta,
										children: t.meta
									})
								]
							}), t.description && /* @__PURE__ */ a("div", {
								className: nm.desc,
								children: t.description
							})]
						}),
						t.secondary && /* @__PURE__ */ a("button", {
							type: "button",
							className: B(nm.action, nm.secondary),
							"data-toast-action": "",
							tabIndex: t.phase === "open" ? 0 : -1,
							onClick: _,
							children: t.secondary.label
						}),
						t.action && /* @__PURE__ */ a("button", {
							type: "button",
							className: nm.action,
							"data-toast-action": "",
							tabIndex: t.phase === "open" ? 0 : -1,
							onClick: g,
							children: t.action.label
						}),
						f && /* @__PURE__ */ a("button", {
							type: "button",
							className: nm.close,
							"data-toast-close": "",
							"aria-label": r.dismiss,
							tabIndex: t.phase === "open" ? 0 : -1,
							onClick: v,
							children: /* @__PURE__ */ a("svg", {
								viewBox: "0 0 24 24",
								width: 12,
								height: 12,
								"aria-hidden": "true",
								children: /* @__PURE__ */ a("path", { d: "M6 6l12 12M18 6L6 18" })
							})
						})
					]
				})
			]
		})
	});
}
function am({ position: t, theme: n, held: r, sound: i, volume: s, filled: c, springs: l, icons: u, labels: d, bottomOffset: f, topOffset: p, expression: m, store: h = rp, className: g, style: _, children: v }) {
	let y = e.useSyncExternalStore(h.subscribe, h.getState, h.getState), b = z(), x = tt(), { resolvedTheme: S } = gn(), C = _n(m), w = e.useRef(b === "reduced"), T = e.useRef(x.timeScale);
	w.current = b === "reduced", T.current = x.timeScale;
	let [E, D] = e.useState(!1), O = e.useRef(null);
	e.useEffect(() => {
		D(!0);
	}, []);
	let k = d?.region, A = d?.dismiss;
	e.useEffect(() => {
		h.configure({
			position: t,
			theme: n,
			held: r,
			sound: i,
			volume: s,
			filled: c,
			springs: l,
			icons: u
		});
	}, [
		h,
		t,
		n,
		r,
		i,
		s,
		c,
		l,
		u
	]), e.useEffect(() => {
		(k !== void 0 || A !== void 0) && h.configure({ labels: {
			region: k,
			dismiss: A
		} });
	}, [
		h,
		k,
		A
	]), e.useEffect(() => tm(), []), e.useEffect(() => {
		let e = O.current;
		if (e && E) return function(e, t) {
			return hp.set(e, t), () => {
				hp.delete(e);
			};
		}(e, h);
	}, [E, h]);
	let j = y.toasts.length > 0;
	e.useLayoutEffect(() => {
		let e = O.current;
		if (e && E && typeof e.showPopover == "function") try {
			j ? e.matches(":popover-open") || e.showPopover() : e.matches(":popover-open") && e.hidePopover();
		} catch {}
	}, [j, E]);
	let M = e.useMemo(() => {
		let e = md(y.springs.enter), t = md(y.springs.stack);
		return {
			"--mx-toast-pop": e.easing,
			"--mx-toast-pop-dur": `${e.duration}ms`,
			"--mx-toast-stack": t.easing,
			"--mx-toast-stack-dur": `${t.duration}ms`
		};
	}, [y.springs]), N = y.theme === "system" ? S : y.theme, P = y.toasts.length, F = {
		...M,
		...f === void 0 ? null : { "--mx-toast-offset-bottom": `${f}px` },
		...p === void 0 ? null : { "--mx-toast-offset-top": `${p}px` },
		..._
	}, I = typeof HTMLElement < "u" && Object.hasOwn(HTMLElement.prototype, "popover"), ee = E ? L(/* @__PURE__ */ o("div", {
		className: nm.liveHost,
		role: "region",
		"aria-label": y.labels.region,
		children: [
			/* @__PURE__ */ a("div", {
				className: nm.sr,
				role: "status",
				children: y.status
			}),
			/* @__PURE__ */ a("div", {
				className: nm.sr,
				role: "alert",
				children: y.alert
			}),
			/* @__PURE__ */ a("div", {
				ref: O,
				popover: I ? "manual" : void 0,
				className: B(nm.viewport, g),
				"data-toast-viewport": "",
				"data-position": y.position,
				"data-toast-theme": N,
				"data-expression": C,
				"data-motion": b,
				style: F,
				onPointerEnter: () => h.pause(),
				onPointerLeave: (e) => {
					e.currentTarget.contains(document.activeElement) || h.resume();
				},
				onFocus: (e) => {
					e.target.matches(":focus-visible") && h.pause();
				},
				onBlur: (e) => {
					!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.matches(":hover") && h.resume();
				},
				children: y.toasts.map((e, t) => /* @__PURE__ */ a(im, {
					item: e,
					index: P - 1 - t,
					labels: y.labels,
					icons: y.icons,
					defaultFilled: y.filled,
					store: h,
					reducedRef: w,
					timeScaleRef: T
				}, e.id))
			})
		]
	}), document.body) : null;
	return /* @__PURE__ */ o(rm.Provider, {
		value: h,
		children: [v, ee]
	});
}
function om() {
	let t = e.useContext(rm), n = e.useSyncExternalStore(t.subscribe, t.getState, t.getState);
	return e.useMemo(() => ({
		...t,
		toasts: n.toasts,
		state: n
	}), [t, n]);
}
// src/charts/math.ts
function sm(e) {
	let t = e.length;
	if (t === 0) return "";
	if (t === 1) return `M ${e[0].x.toFixed(1)} ${e[0].y.toFixed(1)}`;
	if (t === 2) return `M ${e[0].x.toFixed(1)} ${e[0].y.toFixed(1)} L ${e[1].x.toFixed(1)} ${e[1].y.toFixed(1)}`;
	let n = [], r = [], i = [];
	for (let a = 0; a < t - 1; a++) {
		let t = e[a + 1].x - e[a].x, o = e[a + 1].y - e[a].y;
		n.push(t), r.push(o), i.push(t === 0 ? 0 : o / t);
	}
	let a = [i[0]];
	for (let e = 1; e < t - 1; e++) {
		let t = i[e - 1], r = i[e];
		if (t * r <= 0) a.push(0);
		else {
			let i = n[e - 1], o = n[e], s = i + o;
			a.push(3 * s / ((s + o) / t + (s + i) / r));
		}
	}
	a.push(i[t - 2]);
	let o = `M ${e[0].x.toFixed(1)} ${e[0].y.toFixed(1)}`;
	for (let r = 0; r < t - 1; r++) {
		let t = e[r], i = e[r + 1], s = n[r] / 3, c = t.x + s, l = t.y + a[r] * s, u = i.x - s, d = i.y - a[r + 1] * s;
		o += ` C ${c.toFixed(1)} ${l.toFixed(1)}, ${u.toFixed(1)} ${d.toFixed(1)}, ${i.x.toFixed(1)} ${i.y.toFixed(1)}`;
	}
	return o;
}
function cm(e, t) {
	if (e.length === 0) return "";
	let n = sm(e), r = e[e.length - 1], i = e[0];
	return `${n} L ${r.x.toFixed(1)} ${t.toFixed(1)} L ${i.x.toFixed(1)} ${t.toFixed(1)} Z`;
}
function lm(e, t, n = 4) {
	if (t <= e) return {
		min: 0,
		max: Math.max(10, e || 10),
		ticks: [
			0,
			5,
			10
		]
	};
	let r = (t - e) / Math.max(1, n - 1), i = 10 ** Math.floor(Math.log10(r)), a = r / i, o = (a <= 1 ? 1 : a <= 2 ? 2 : a <= 5 ? 5 : 10) * i, s = Math.floor(e / o) * o, c = Math.ceil(t / o) * o, l = [];
	for (let e = s; e <= c + o * .001; e += o) l.push(Math.abs(e) < o * 1e-10 ? 0 : Number(e.toPrecision(12)));
	return {
		min: s,
		max: c,
		ticks: l
	};
}
function um(t, n = 320) {
	let [r, i] = e.useState(n);
	return e.useLayoutEffect(() => {
		let e = t.current;
		if (!e) return;
		let n = () => {
			let t = Math.floor(e.getBoundingClientRect().width);
			t > 0 && i(t);
		};
		if (n(), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(n);
		return r.observe(e), () => r.disconnect();
	}, [t]), r;
}
function dm(e, t, n) {
	let r = e.reduce((e, t) => Math.min(e, t), 0), i = e.reduce((e, t) => Math.max(e, t), 0), { min: a, max: o, ticks: s } = lm(r, r === i ? 1 : i), c = (e) => t + (o - e) / (o - a) * n;
	return {
		yAt: c,
		zeroY: c(0),
		ticks: s
	};
}
function fm(e) {
	return Math.abs(e) >= 1e6 ? `${(e / 1e6).toFixed(1).replace(/\.0$/, "")}M` : Math.abs(e) >= 1e4 ? `${(e / 1e3).toFixed(0)}k` : Math.abs(e) >= 1e3 ? `${(e / 1e3).toFixed(1).replace(/\.0$/, "")}k` : Number.isInteger(e) ? String(e) : e.toFixed(1);
}
var pm = [
	"var(--mx-chart-1)",
	"var(--mx-chart-2)",
	"var(--mx-chart-3)",
	"var(--mx-chart-4)",
	"var(--mx-chart-5)",
	"var(--mx-chart-6)"
], W = {
	wrap: "_wrap_72fhh_2",
	svg: "_svg_72fhh_18",
	linePath: "_linePath_72fhh_24",
	areaPath: "_areaPath_72fhh_25",
	gridLine: "_gridLine_72fhh_30",
	axisLabel: "_axisLabel_72fhh_37",
	"mx-chart-draw": "_mx-chart-draw_72fhh_372",
	"mx-chart-fade": "_mx-chart-fade_72fhh_372",
	crosshair: "_crosshair_72fhh_74",
	dotHalo: "_dotHalo_72fhh_81",
	dot: "_dot_72fhh_81",
	barRect: "_barRect_72fhh_96",
	"mx-bar-rise": "_mx-bar-rise_72fhh_372",
	tooltip: "_tooltip_72fhh_120",
	tooltipLabel: "_tooltipLabel_72fhh_151",
	tooltipValue: "_tooltipValue_72fhh_158",
	tooltipDot: "_tooltipDot_72fhh_170",
	donutLayout: "_donutLayout_72fhh_178",
	donutStage: "_donutStage_72fhh_187",
	donutTrack: "_donutTrack_72fhh_192",
	donutSeg: "_donutSeg_72fhh_198",
	donutCenter: "_donutCenter_72fhh_219",
	donutValue: "_donutValue_72fhh_231",
	donutLabel: "_donutLabel_72fhh_241",
	legend: "_legend_72fhh_253",
	legendItem: "_legendItem_72fhh_261",
	legendSwatch: "_legendSwatch_72fhh_293",
	legendName: "_legendName_72fhh_300",
	legendVal: "_legendVal_72fhh_310",
	sparkWrap: "_sparkWrap_72fhh_317",
	sparkDot: "_sparkDot_72fhh_323",
	"mx-spark-pop": "_mx-spark-pop_72fhh_372"
};
// src/charts/LineChart.tsx
function mm({ data: t, series: n, variant: r = "area", height: s = 200, color: c = pm[0], showGrid: l = !0, showAxes: u = !0, formatValue: d = fm, "aria-label": f = "Line chart", className: p }) {
	let m = e.useRef(null), h = um(m, 320), [g, _] = e.useState(!1), v = e.useId().replace(/:/g, ""), [y, b] = e.useState(null), x = e.useMemo(() => n?.length ? n : t?.length ? [{
		id: "primary",
		label: "Value",
		color: c,
		data: t
	}] : [], [
		n,
		t,
		c
	]), S = e.useMemo(() => {
		let e = /* @__PURE__ */ new Set(), t = [];
		for (let n of x) for (let r of n.data) e.has(r.label) || (e.add(r.label), t.push(r.label));
		return t;
	}, [x]), C = e.useMemo(() => x.map((e) => new Map(e.data.map((e) => [e.label, e.value]))), [x]), w = S.length, T = u ? 36 : 8, E = u ? 26 : 8, D = Math.max(40, h - T - 10), O = Math.max(40, s - 14 - E), { yAt: k, zeroY: A, ticks: j } = dm(x.flatMap((e) => e.data.map((e) => e.value)), 14, O), M = (e) => w <= 1 ? T + D / 2 : T + e / (w - 1) * D;
	e.useEffect(() => {
		_(!0);
	}, []), e.useEffect(() => {
		b((e) => e !== null && e >= w ? w - 1 : e);
	}, [w]);
	let N = (e) => {
		let t = m.current?.getBoundingClientRect();
		if (!t || w === 0) return;
		let n = e - t.left - T, r = Math.max(0, Math.min(1, n / D));
		b(Math.round(r * (w - 1)));
	}, P = (e) => {
		w !== 0 && (e.key === "ArrowRight" ? (e.preventDefault(), b((e) => e === null ? 0 : Math.min(w - 1, e + 1))) : e.key === "ArrowLeft" ? (e.preventDefault(), b((e) => e === null ? w - 1 : Math.max(0, e - 1))) : e.key === "Escape" && b(null));
	}, F = y === null ? 0 : M(y), I = Math.max(4, Math.min(h - 112 - 4, F - 56)), L = e.useMemo(() => {
		if (w <= 5) return S.map((e, t) => t);
		let e = Math.ceil((w - 1) / 4), t = [];
		for (let n = 0; n < w; n += e) t.push(n);
		return t[t.length - 1] !== w - 1 && t.push(w - 1), t;
	}, [w, S]);
	return /* @__PURE__ */ o("div", {
		ref: m,
		className: B(W.wrap, p),
		tabIndex: 0,
		role: "group",
		"aria-label": `${f}, use left and right arrow keys to inspect values`,
		onKeyDown: P,
		onBlur: () => b(null),
		onPointerDown: (e) => N(e.clientX),
		onPointerMove: (e) => {
			(e.pointerType === "mouse" || e.buttons > 0) && N(e.clientX);
		},
		onPointerLeave: () => b(null),
		children: [/* @__PURE__ */ o("svg", {
			className: W.svg,
			"data-measuring": g ? void 0 : "",
			width: h,
			height: s,
			viewBox: `0 0 ${h} ${s}`,
			role: "img",
			"aria-label": f,
			children: [
				/* @__PURE__ */ a("defs", { children: x.map((e, t) => {
					let n = e.color ?? pm[t % pm.length];
					return /* @__PURE__ */ o("linearGradient", {
						id: `${v}-${t}`,
						x1: "0",
						y1: "0",
						x2: "0",
						y2: "1",
						children: [/* @__PURE__ */ a("stop", {
							offset: "0%",
							style: { stopColor: n },
							stopOpacity: "0.28"
						}), /* @__PURE__ */ a("stop", {
							offset: "100%",
							style: { stopColor: n },
							stopOpacity: "0.01"
						})]
					}, e.id);
				}) }),
				l && j.map((e) => {
					let t = k(e);
					return /* @__PURE__ */ o("g", { children: [/* @__PURE__ */ a("line", {
						x1: T,
						y1: t,
						x2: T + D,
						y2: t,
						className: W.gridLine
					}), u && /* @__PURE__ */ a("text", {
						x: T - 8,
						y: t + 4,
						textAnchor: "end",
						className: W.axisLabel,
						children: d(e)
					})] }, e);
				}),
				u && L.map((e) => /* @__PURE__ */ a("text", {
					x: M(e),
					y: s - 6,
					textAnchor: e === 0 ? "start" : e === w - 1 ? "end" : "middle",
					className: W.axisLabel,
					children: S[e]
				}, `${e}-${S[e]}`)),
				x.map((e, t) => {
					let n = C[t], i = [];
					S.forEach((e, t) => {
						let r = n.get(e);
						r !== void 0 && i.push({
							x: M(t),
							y: k(r)
						});
					});
					let s = e.color ?? pm[t % pm.length];
					return /* @__PURE__ */ o("g", { children: [r === "area" && /* @__PURE__ */ a("path", {
						d: cm(i, A),
						fill: `url(#${v}-${t})`,
						className: W.areaPath
					}), /* @__PURE__ */ a("path", {
						d: sm(i),
						pathLength: 100,
						style: { stroke: s },
						className: W.linePath
					})] }, e.id);
				}),
				y !== null && /* @__PURE__ */ a("line", {
					x1: 0,
					y1: 14,
					x2: 0,
					y2: 14 + O,
					className: W.crosshair,
					style: { transform: `translateX(${F.toFixed(1)}px)` }
				}),
				y !== null && x.map((e, t) => {
					let n = C[t].get(S[y]);
					if (n === void 0) return null;
					let r = e.color ?? pm[t % pm.length], i = M(y), s = k(n);
					return /* @__PURE__ */ o("g", { children: [/* @__PURE__ */ a("circle", {
						cx: i,
						cy: s,
						r: 10,
						style: { fill: r },
						className: W.dotHalo
					}), /* @__PURE__ */ a("circle", {
						cx: i,
						cy: s,
						r: 4.5,
						style: { fill: r },
						className: W.dot
					})] }, e.id);
				})
			]
		}), /* @__PURE__ */ a("div", {
			className: W.tooltip,
			"data-visible": y === null ? void 0 : "",
			style: { transform: `translate3d(${I.toFixed(1)}px, -12px, 0)` },
			"aria-live": "polite",
			role: "status",
			children: y !== null && /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("span", {
				className: W.tooltipLabel,
				children: S[y]
			}), x.map((e, t) => {
				let n = C[t].get(S[y]);
				if (n === void 0) return null;
				let r = e.color ?? pm[t % pm.length];
				return /* @__PURE__ */ o("span", {
					className: W.tooltipValue,
					children: [
						/* @__PURE__ */ a("span", {
							className: W.tooltipDot,
							style: { backgroundColor: r }
						}),
						x.length > 1 ? `${e.label}: ` : "",
						d(n)
					]
				}, e.id);
			})] })
		})]
	});
}
// src/charts/BarChart.tsx
function hm({ data: t, height: n = 200, color: r = pm[0], radius: s = 8, showGrid: c = !0, showAxes: l = !0, formatValue: u = fm, "aria-label": d = "Bar chart", className: f }) {
	let p = e.useRef(null), m = um(p, 320), [h, g] = e.useState(null), _ = t.length, v = l ? 36 : 8, y = l ? 26 : 8, b = Math.max(40, m - v - 8), x = Math.max(40, n - 14 - y), { yAt: S, zeroY: C, ticks: w } = dm(t.map((e) => e.value), 14, x), T = _ > 0 ? b / _ : b, E = Math.max(12, Math.min(44, T * .68)), D = (e) => v + e * T + (T - E) / 2, O = (e) => v + e * T + T / 2, k = e.useRef(!1), A = (e) => {
		let t = p.current;
		if (!t || _ === 0) return;
		let n = e - t.getBoundingClientRect().left - v, r = Math.max(0, Math.min(_ - 1, Math.floor(n / Math.max(1, T))));
		g(r);
	}, j = (e) => {
		_ !== 0 && (e.key === "ArrowRight" ? (e.preventDefault(), g((e) => e === null ? 0 : Math.min(_ - 1, e + 1))) : e.key === "ArrowLeft" ? (e.preventDefault(), g((e) => e === null ? _ - 1 : Math.max(0, e - 1))) : e.key === "Escape" && g(null));
	}, M = h === null ? 0 : O(h), N = Math.max(4, Math.min(m - 104 - 4, M - 52));
	return /* @__PURE__ */ o("div", {
		ref: p,
		className: B(W.wrap, f),
		tabIndex: 0,
		role: "group",
		"aria-label": `${d}, use left and right arrow keys to inspect values`,
		onKeyDown: j,
		onBlur: () => g(null),
		onPointerLeave: () => {
			k.current || g(null);
		},
		onPointerDown: (e) => {
			if (e.button === 0) {
				k.current = !0;
				try {
					e.currentTarget.setPointerCapture(e.pointerId);
				} catch {}
				A(e.clientX);
			}
		},
		onPointerMove: (e) => {
			k.current && A(e.clientX);
		},
		onPointerUp: () => {
			k.current = !1;
		},
		onPointerCancel: () => {
			k.current = !1;
		},
		children: [/* @__PURE__ */ o("svg", {
			className: W.svg,
			width: m,
			height: n,
			viewBox: `0 0 ${m} ${n}`,
			role: "img",
			"aria-label": d,
			children: [c && w.map((e) => {
				let t = S(e);
				return /* @__PURE__ */ o("g", { children: [/* @__PURE__ */ a("line", {
					x1: v,
					y1: t,
					x2: v + b,
					y2: t,
					className: W.gridLine
				}), l && /* @__PURE__ */ a("text", {
					x: v - 8,
					y: t + 4,
					textAnchor: "end",
					className: W.axisLabel,
					children: u(e)
				})] }, e);
			}), t.map((e, t) => {
				let i = h === t, c = h !== null && !i, u = S(e.value), d = Math.abs(u - C), f = Math.min(Math.max(s, E / 2), E / 2, d / 2), p = e.color ?? r;
				return /* @__PURE__ */ o("g", {
					onPointerEnter: () => g(t),
					style: { cursor: "pointer" },
					children: [
						/* @__PURE__ */ a("rect", {
							x: v + t * T,
							y: 14,
							width: T,
							height: x,
							fill: "transparent"
						}),
						/* @__PURE__ */ a("rect", {
							x: D(t),
							y: Math.min(u, C),
							width: E,
							height: d,
							rx: f,
							ry: f,
							opacity: c ? .34 : 1,
							"data-active": i ? "" : void 0,
							style: {
								fill: p,
								transformOrigin: e.value < 0 ? "center top" : void 0,
								animationDelay: `${Math.min(t * 38, 280)}ms`
							},
							className: W.barRect
						}),
						l && /* @__PURE__ */ a("text", {
							x: O(t),
							y: n - 6,
							textAnchor: "middle",
							className: W.axisLabel,
							style: { fill: i ? "var(--mx-color-text)" : void 0 },
							children: e.label
						})
					]
				}, `${e.label}-${t}`);
			})]
		}), /* @__PURE__ */ a("div", {
			className: W.tooltip,
			"data-visible": h === null ? void 0 : "",
			style: { transform: `translate3d(${N.toFixed(1)}px, 2px, 0)` },
			"aria-live": "polite",
			role: "status",
			children: h !== null && t[h] && /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("span", {
				className: W.tooltipLabel,
				children: t[h].label
			}), /* @__PURE__ */ o("span", {
				className: W.tooltipValue,
				children: [/* @__PURE__ */ a("span", {
					className: W.tooltipDot,
					style: { backgroundColor: t[h].color ?? r }
				}), u(t[h].value)]
			})] })
		})]
	});
}
// src/charts/DonutChart.tsx
function gm({ data: t, size: n = 168, thickness: r = 18, centerLabel: i = "Total", showLegend: s = !0, formatValue: c = fm, className: l }) {
	let [u, d] = e.useState(null), [f, p] = e.useState(null), m = u ?? f, [h, g] = e.useState(!1);
	e.useEffect(() => {
		let e = requestAnimationFrame(() => g(!0));
		return () => cancelAnimationFrame(e);
	}, []);
	let _ = t.reduce((e, t) => e + Math.max(0, t.value), 0), v = (n - r - 8) / 2, y = 2 * Math.PI * v, b = t.length > 1 ? r + 10 : 0, x = 0, S = t.map((e, t) => {
		let n = _ > 0 ? Math.max(0, e.value) / _ : 0, r = n * y, i = r <= 0 ? 0 : Math.max(.5, r - b), a = -(x + b / 2);
		return x += r, {
			...e,
			color: e.color ?? pm[t % pm.length],
			drawLen: i,
			offset: a,
			pct: Math.round(n * 100)
		};
	}), C = S.find((e) => e.id === m) ?? null;
	return /* @__PURE__ */ o("div", {
		className: B(W.donutLayout, l),
		children: [/* @__PURE__ */ o("div", {
			className: W.donutStage,
			style: {
				width: n,
				height: n
			},
			onPointerLeave: () => d(null),
			children: [/* @__PURE__ */ o("svg", {
				width: n,
				height: n,
				viewBox: `0 0 ${n} ${n}`,
				children: [/* @__PURE__ */ a("circle", {
					cx: n / 2,
					cy: n / 2,
					r: v,
					strokeWidth: r,
					className: W.donutTrack
				}), /* @__PURE__ */ a("g", {
					transform: `rotate(-90 ${n / 2} ${n / 2})`,
					children: S.map((e) => {
						if (e.drawLen <= 0) return null;
						let t = m === e.id, i = m !== null && !t;
						return /* @__PURE__ */ a("circle", {
							cx: n / 2,
							cy: n / 2,
							r: v,
							style: { stroke: e.color },
							strokeWidth: t ? r + 4 : r,
							strokeDasharray: `${h ? e.drawLen : 0} ${y}`,
							strokeDashoffset: e.offset,
							opacity: i ? .32 : 1,
							className: W.donutSeg,
							tabIndex: 0,
							role: "button",
							"aria-label": `${e.label}: ${c(e.value)} (${e.pct}%)`,
							"aria-pressed": f === e.id,
							onPointerEnter: (t) => {
								t.pointerType === "mouse" && d(e.id);
							},
							onFocus: () => d(e.id),
							onBlur: () => d((t) => t === e.id ? null : t),
							onClick: () => p((t) => t === e.id ? null : e.id),
							onKeyDown: (t) => {
								(t.key === "Enter" || t.key === " ") && (t.preventDefault(), p((t) => t === e.id ? null : e.id));
							}
						}, e.id);
					})
				})]
			}), /* @__PURE__ */ o("div", {
				className: W.donutCenter,
				"aria-live": "polite",
				children: [/* @__PURE__ */ a("span", {
					className: W.donutValue,
					children: c(C ? C.value : _)
				}), /* @__PURE__ */ a("span", {
					className: W.donutLabel,
					children: C ? `${C.label} · ${C.pct}%` : i
				})]
			})]
		}), s && /* @__PURE__ */ a("div", {
			className: W.legend,
			role: "group",
			"aria-label": "Chart legend",
			children: S.map((e) => {
				let t = m === e.id, n = m !== null && !t;
				return /* @__PURE__ */ o("button", {
					type: "button",
					"aria-pressed": f === e.id,
					"data-active": t ? "" : void 0,
					"data-dim": n ? "" : void 0,
					className: W.legendItem,
					onPointerEnter: (t) => {
						t.pointerType === "mouse" && d(e.id);
					},
					onPointerLeave: () => d(null),
					onFocus: () => d(e.id),
					onBlur: () => d(null),
					onClick: () => p((t) => t === e.id ? null : e.id),
					children: [
						/* @__PURE__ */ a("span", {
							className: W.legendSwatch,
							style: { backgroundColor: e.color }
						}),
						/* @__PURE__ */ a("span", {
							className: W.legendName,
							children: e.label
						}),
						/* @__PURE__ */ o("span", {
							className: W.legendVal,
							children: [e.pct, "%"]
						})
					]
				}, e.id);
			})
		})]
	});
}
// src/charts/Sparkline.tsx
function _m({ data: t, width: n = 88, height: r = 28, color: i = pm[0], showFill: s = !0, showEndDot: c = !0, "aria-label": l = "Trend", className: u }) {
	let d = e.useId().replace(/:/g, ""), f = t.length > 0 ? Math.min(...t) : 0, p = t.length > 0 ? Math.max(...t) : 0, m = Math.max(1e-6, p - f), h = n - 8, g = r - 8, _ = t.map((e, r) => ({
		x: t.length <= 1 ? n / 2 : 4 + r / (t.length - 1) * h,
		y: 4 + g - (e - f) / m * g
	})), v = _[_.length - 1];
	return /* @__PURE__ */ o("svg", {
		width: n,
		height: r,
		viewBox: `0 0 ${n} ${r}`,
		role: "img",
		"aria-label": l,
		className: B(W.svg, u),
		style: {
			width: n,
			height: r,
			flex: "none"
		},
		children: [
			s && /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ o("linearGradient", {
				id: d,
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ a("stop", {
					offset: "0%",
					style: { stopColor: i },
					stopOpacity: "0.28"
				}), /* @__PURE__ */ a("stop", {
					offset: "100%",
					style: { stopColor: i },
					stopOpacity: "0"
				})]
			}) }),
			s && /* @__PURE__ */ a("path", {
				d: cm(_, r - 1),
				fill: `url(#${d})`,
				className: W.areaPath
			}),
			/* @__PURE__ */ a("path", {
				d: sm(_),
				pathLength: 100,
				style: { stroke: i },
				strokeWidth: "2",
				className: W.linePath
			}),
			c && v && /* @__PURE__ */ a("circle", {
				cx: v.x,
				cy: v.y,
				r: "3",
				style: { fill: i },
				className: W.sparkDot
			})
		]
	});
}
var G = {
	navBtn: "_navBtn_1ww0y_5",
	openImage: "_openImage_1ww0y_44",
	carouselViewport: "_carouselViewport_1ww0y_98",
	dots: "_dots_1ww0y_102",
	dot: "_dot_1ww0y_102",
	slideScrim: "_slideScrim_1ww0y_154",
	slideTitle: "_slideTitle_1ww0y_162",
	slideCaption: "_slideCaption_1ww0y_169",
	carouselRoot: "_carouselRoot_1ww0y_176",
	carouselSwiper: "_carouselSwiper_1ww0y_188",
	carouselSlide: "_carouselSlide_1ww0y_201",
	carouselFooter: "_carouselFooter_1ww0y_222",
	deckRoot: "_deckRoot_1ww0y_241",
	deckStage: "_deckStage_1ww0y_251",
	deckSwiper: "_deckSwiper_1ww0y_267",
	deckCard: "_deckCard_1ww0y_273",
	deckControls: "_deckControls_1ww0y_293",
	counter: "_counter_1ww0y_299",
	filmRoot: "_filmRoot_1ww0y_308",
	filmStage: "_filmStage_1ww0y_316",
	filmSlide: "_filmSlide_1ww0y_331",
	filmStrip: "_filmStrip_1ww0y_348",
	filmThumbSlide: "_filmThumbSlide_1ww0y_354",
	filmThumb: "_filmThumb_1ww0y_354",
	masonry: "_masonry_1ww0y_401",
	masonryTile: "_masonryTile_1ww0y_411",
	lightbox: "_lightbox_1ww0y_447",
	lightboxTop: "_lightboxTop_1ww0y_490",
	lightboxCounter: "_lightboxCounter_1ww0y_503",
	lightboxStage: "_lightboxStage_1ww0y_513",
	lightboxSwiper: "_lightboxSwiper_1ww0y_521",
	lightboxSlide: "_lightboxSlide_1ww0y_526",
	lightboxImg: "_lightboxImg_1ww0y_534",
	lightboxBottom: "_lightboxBottom_1ww0y_544",
	lightboxMeta: "_lightboxMeta_1ww0y_558"
};
// src/gallery/OpenImageButton.tsx
function eh() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M12.5 3.5h4v4M16.5 3.5l-5 5M7.5 16.5h-4v-4M3.5 16.5l5-5" })
	});
}
function th({ image: e, onClick: t, hidden: n, ref: r }) {
	return e ? /* @__PURE__ */ a("button", {
		type: "button",
		className: G.openImage,
		"data-hidden": n ? "" : void 0,
		ref: r,
		tabIndex: n ? -1 : void 0,
		"aria-hidden": n || void 0,
		inert: n || void 0,
		onClick: t,
		"aria-haspopup": "dialog",
		"aria-label": `Open image: ${e.title || e.alt}`,
		children: /* @__PURE__ */ a(eh, {})
	}) : null;
}
// src/gallery/useReducedMotion.ts
function nh() {
	return z() === "reduced";
}
// src/gallery/Lightbox.tsx
function rh() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M5.5 5.5l9 9M14.5 5.5l-9 9" })
	});
}
function ih() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M12.5 4.5L7 10l5.5 5.5" })
	});
}
function ah() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M7.5 4.5L13 10l-5.5 5.5" })
	});
}
function oh({ images: t, index: n, loop: r = !1, onIndexChange: s, onClose: c, finalFocus: u }) {
	let d = nh(), f = t.length, p = n !== null && t[n] !== void 0, m = p ? t[n] : null, h = r && f >= 3, g = e.useRef(null), _ = e.useRef(null), v = e.useRef(null), y = e.useRef(null), b = e.useRef(1), x = e.useRef(null), S = e.useCallback((e) => {
		let t = v.current, n = _.current;
		t && (e && !d ? (t.style.transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)", t.style.transform = "") : (t.style.removeProperty("transition"), t.style.removeProperty("transform"))), n && (n.style.removeProperty("transition"), n.style.removeProperty("opacity"));
	}, [d]), C = e.useCallback(() => {
		let e = v.current, t = _.current;
		e && (e.style.transition = "none"), t && (t.style.transition = "none");
	}, []);
	e.useEffect(() => {
		if (!p || n === null) {
			b.current = 1;
			return;
		}
		let e = y.current;
		if (e && !e.destroyed && e.realIndex !== n) {
			let t = d ? 0 : 280;
			h ? e.slideToLoop(n, t) : e.slideTo(n, t);
		}
	}, [
		p,
		n,
		h,
		d
	]);
	let w = e.useCallback((e) => {
		if (n === null || f === 0) return;
		let t = h ? (n + e + f) % f : Math.max(0, Math.min(f - 1, n + e));
		if (t === n) return;
		s(t);
		let r = y.current;
		if (r && !r.destroyed) {
			let e = d ? 0 : 280;
			h ? r.slideToLoop(t, e) : r.slideTo(t, e);
		}
	}, [
		n,
		f,
		h,
		s,
		d
	]);
	return /* @__PURE__ */ a(l.Root, {
		open: p,
		onOpenChange: (e) => {
			e || c();
		},
		children: /* @__PURE__ */ a(l.Portal, { children: /* @__PURE__ */ a(l.Popup, {
			ref: _,
			className: G.lightbox,
			"aria-label": m?.title || m?.alt || "Image gallery",
			initialFocus: g,
			finalFocus: u,
			onKeyDown: (e) => {
				n === null || e.key !== "ArrowLeft" && e.key !== "ArrowRight" || (e.preventDefault(), w(e.key === "ArrowRight" ? 1 : -1));
			},
			children: m && n !== null && /* @__PURE__ */ o(i, { children: [
				/* @__PURE__ */ o("div", {
					className: G.lightboxTop,
					children: [/* @__PURE__ */ o("span", {
						className: G.lightboxCounter,
						"aria-live": "polite",
						children: [
							n + 1,
							" / ",
							f
						]
					}), /* @__PURE__ */ a(l.Close, {
						ref: g,
						"aria-label": "Close gallery",
						className: G.navBtn,
						children: /* @__PURE__ */ a(rh, {})
					})]
				}),
				/* @__PURE__ */ a("div", {
					ref: v,
					className: G.lightboxStage,
					onPointerDown: (e) => {
						b.current > 1.02 || (e.pointerType !== "mouse" || e.button === 0) && (x.current = {
							id: e.pointerId,
							x: e.clientX,
							y: e.clientY,
							engaged: !1
						});
					},
					onPointerMove: (e) => {
						let t = x.current;
						if (!t || t.id !== e.pointerId) return;
						if (b.current > 1.02) {
							x.current = null, S(!1);
							return;
						}
						let n = e.clientX - t.x, r = e.clientY - t.y;
						if (!t.engaged) {
							if (r > 12 && r > Math.abs(n) * 1.35) t.engaged = !0, C(), e.currentTarget.setPointerCapture(e.pointerId);
							else if (Math.abs(n) > 12) {
								x.current = null, S(!1);
								return;
							} else return;
						}
						let i = Math.max(0, r), a = v.current, o = _.current;
						a && !d && (a.style.transform = `translate3d(0, ${i}px, 0) scale(${Math.max(.88, 1 - i / 1400).toFixed(3)})`), o && (o.style.opacity = String(Math.max(.25, 1 - i / 360)));
					},
					onPointerUp: (e) => {
						let t = x.current;
						t && t.id === e.pointerId && (x.current = null, t.engaged && (e.clientY - t.y > 95 ? (S(!1), c()) : S(!0)));
					},
					onPointerCancel: () => {
						let e = x.current;
						e && (x.current = null, S(e.engaged));
					},
					children: /* @__PURE__ */ a(ee, {
						modules: [ae],
						initialSlide: n,
						loop: h,
						speed: d ? 0 : 320,
						resistanceRatio: .85,
						zoom: {
							maxRatio: 2.5,
							minRatio: 1,
							toggle: !0
						},
						className: G.lightboxSwiper,
						onSwiper: (e) => {
							y.current = e, b.current = 1;
						},
						onZoomChange: (e, t) => {
							b.current = t;
						},
						onRealIndexChange: (e) => {
							e.realIndex !== n && s(e.realIndex);
						},
						children: t.map((e) => /* @__PURE__ */ a(te, {
							className: G.lightboxSlide,
							children: /* @__PURE__ */ a("div", {
								className: "swiper-zoom-container",
								children: /* @__PURE__ */ a("img", {
									src: e.src,
									alt: e.alt,
									className: G.lightboxImg,
									draggable: !1
								})
							})
						}, e.id))
					}, `${h}-${f}`)
				}),
				/* @__PURE__ */ o("div", {
					className: G.lightboxBottom,
					children: [
						/* @__PURE__ */ a("button", {
							type: "button",
							"aria-label": "Previous image",
							disabled: !h && n === 0,
							onClick: () => w(-1),
							className: G.navBtn,
							children: /* @__PURE__ */ a(ih, {})
						}),
						/* @__PURE__ */ o("div", {
							className: G.lightboxMeta,
							children: [m.title && /* @__PURE__ */ a("p", {
								className: G.slideTitle,
								children: m.title
							}), m.caption && /* @__PURE__ */ a("p", {
								className: G.slideCaption,
								children: m.caption
							})]
						}),
						/* @__PURE__ */ a("button", {
							type: "button",
							"aria-label": "Next image",
							disabled: !h && n === f - 1,
							onClick: () => w(1),
							className: G.navBtn,
							children: /* @__PURE__ */ a(ah, {})
						})
					]
				})
			] })
		}) })
	});
}
// src/gallery/CarouselGallery.tsx
function sh() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M12.5 4.5L7 10l5.5 5.5" })
	});
}
function ch() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M7.5 4.5L13 10l-5.5 5.5" })
	});
}
function lh({ images: t, lightbox: n = !0, loop: r = !1, "aria-label": i = "Image carousel", className: s }) {
	let c = nh(), l = e.useRef(null), u = e.useRef(null), [d, f] = e.useState(0), [p, m] = e.useState(null), h = t.length, g = r && h >= 3, _ = e.useCallback((e) => {
		for (let t of e.slides) {
			if (c) {
				t.style.transform = "", t.style.opacity = "";
				continue;
			}
			let e = Math.min(1, Math.abs(t.progress ?? 0)), n = 1 - e * .065, r = 1 - e * .34;
			t.style.transform = `scale(${n.toFixed(3)})`, t.style.opacity = r.toFixed(3);
		}
	}, [c]);
	e.useEffect(() => {
		let e = u.current;
		e && !e.destroyed && _(e);
	}, [_]);
	let v = e.useCallback((e) => {
		if (h === 0) return;
		let t = g ? (e % h + h) % h : Math.max(0, Math.min(h - 1, e));
		f(t);
		let n = u.current;
		if (n && !n.destroyed) {
			let e = c ? 0 : 380;
			g ? n.slideToLoop(t, e) : n.slideTo(t, e);
		}
	}, [
		h,
		g,
		c
	]);
	return h === 0 ? /* @__PURE__ */ a("div", {
		className: B(G.carouselRoot, s),
		children: /* @__PURE__ */ a(dd, {
			title: "No images",
			description: "Add images to start the carousel."
		})
	}) : /* @__PURE__ */ o("div", {
		className: B(G.carouselRoot, s),
		children: [
			/* @__PURE__ */ o("div", {
				className: G.carouselViewport,
				role: "region",
				"aria-roledescription": "carousel",
				"aria-label": i,
				onKeyDown: (e) => {
					e.key === "ArrowRight" ? (e.preventDefault(), v(d + 1)) : e.key === "ArrowLeft" && (e.preventDefault(), v(d - 1));
				},
				children: [/* @__PURE__ */ a(ee, {
					slidesPerView: "auto",
					centeredSlides: !0,
					spaceBetween: 12,
					loop: g,
					resistanceRatio: .85,
					speed: c ? 0 : 380,
					watchSlidesProgress: !0,
					grabCursor: !0,
					className: G.carouselSwiper,
					onSwiper: (e) => {
						u.current = e, d > 0 && d < h && (g ? e.slideToLoop(d, 0) : e.slideTo(d, 0)), _(e);
					},
					onProgress: _,
					onSetTransition: (e, t) => {
						let n = c || t === 0 ? "none" : `transform ${t}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${t}ms ease-out`;
						for (let t of e.slides) t.style.transition = n;
					},
					onRealIndexChange: (e) => f(e.realIndex),
					children: t.map((e, t) => {
						let r = d === t;
						return /* @__PURE__ */ a(te, {
							className: G.carouselSlide,
							children: /* @__PURE__ */ o("div", {
								role: "button",
								tabIndex: r ? 0 : -1,
								"aria-label": `${r && n ? "View image" : "Select slide"}: ${e.title ?? e.alt}`,
								style: {
									width: "100%",
									height: "100%",
									position: "relative"
								},
								onClick: () => {
									r ? n && m(t) : v(t);
								},
								onKeyDown: (e) => {
									(e.key === "Enter" || e.key === " ") && (e.preventDefault(), r ? n && m(t) : v(t));
								},
								children: [/* @__PURE__ */ a("img", {
									src: e.src,
									alt: e.alt,
									draggable: !1
								}), (e.title || e.caption) && /* @__PURE__ */ o("div", {
									className: G.slideScrim,
									children: [e.title && /* @__PURE__ */ a("p", {
										className: G.slideTitle,
										children: e.title
									}), e.caption && /* @__PURE__ */ a("p", {
										className: G.slideCaption,
										children: e.caption
									})]
								})]
							})
						}, e.id);
					})
				}, `${g}-${h}`), n && /* @__PURE__ */ a(th, {
					image: t[d],
					ref: l,
					onClick: () => m(d)
				})]
			}),
			/* @__PURE__ */ o("div", {
				className: G.carouselFooter,
				children: [
					/* @__PURE__ */ a("button", {
						type: "button",
						"aria-label": "Previous slide",
						disabled: !g && d === 0,
						onClick: () => v(d - 1),
						className: G.navBtn,
						children: /* @__PURE__ */ a(sh, {})
					}),
					/* @__PURE__ */ a("div", {
						className: G.dots,
						role: "group",
						"aria-label": "Slides",
						children: t.map((e, t) => /* @__PURE__ */ a("button", {
							type: "button",
							"aria-current": d === t ? "true" : void 0,
							"aria-label": `Slide ${t + 1}: ${e.title ?? e.alt}`,
							"data-active": d === t ? "" : void 0,
							onClick: () => v(t),
							className: G.dot
						}, e.id))
					}),
					/* @__PURE__ */ a("button", {
						type: "button",
						"aria-label": "Next slide",
						disabled: !g && d === h - 1,
						onClick: () => v(d + 1),
						className: G.navBtn,
						children: /* @__PURE__ */ a(ch, {})
					})
				]
			}),
			n && /* @__PURE__ */ a(oh, {
				images: t,
				index: p,
				loop: r,
				finalFocus: l,
				onIndexChange: (e) => {
					m(e), v(e);
				},
				onClose: () => m(null)
			})
		]
	});
}
// src/gallery/SwipeDeck.tsx
function uh() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M12.5 4.5L7 10l5.5 5.5" })
	});
}
function dh() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 20 20",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M7.5 4.5L13 10l-5.5 5.5" })
	});
}
function fh({ images: t, lightbox: n = !0, loop: r = !0, "aria-label": i = "Swipeable photo deck", className: s }) {
	let c = nh(), l = e.useRef(null), u = e.useRef(null), [d, f] = e.useState(0), [p, m] = e.useState(!1), [h, g] = e.useState(null), _ = t.length, v = r && _ >= 3, y = v && _ < 9 ? Math.ceil(9 / _) : 1, b = e.useMemo(() => y === 1 ? t.map((e, t) => ({
		img: e,
		logicalIndex: t,
		key: e.id
	})) : Array.from({ length: y }, (e, n) => t.map((e, t) => ({
		img: e,
		logicalIndex: t,
		key: `${n}-${e.id}`
	}))).flat(), [t, y]), x = e.useCallback((e) => {
		if (!e || e.destroyed || _ === 0) return;
		let n = e.slides[e.activeIndex] ?? e.slides.find((e) => e.classList.contains("swiper-slide-active"));
		e.slides.forEach((e, r) => {
			let i = e === n, a = Number(e.getAttribute("data-swiper-slide-index")), o = Number.isFinite(a) ? (a % _ + _) % _ : r % _;
			i ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", "true");
			let s = e.querySelector("img");
			s && (s.alt = i ? t[o]?.alt ?? "" : "");
		});
	}, [_, t]);
	e.useEffect(() => {
		x(l.current);
	}, [x]);
	let S = e.useRef(null), C = e.useCallback(() => {
		S.current !== null && (clearTimeout(S.current), S.current = null);
	}, []), w = e.useCallback(() => {
		C(), m(!1);
	}, [C]), T = e.useCallback(() => {
		m(!0), C(), S.current = setTimeout(() => {
			S.current = null, m(!1);
		}, (c ? 0 : 340) + 700);
	}, [C, c]);
	e.useEffect(() => C, [C]);
	let E = e.useCallback((e) => {
		if (_ <= 1) return;
		let t = c ? 0 : 340, n = l.current;
		if (v) {
			n && !n.destroyed ? e === 1 ? n.slideNext(t) : n.slidePrev(t) : f((t) => (t + e + _) % _);
			return;
		}
		let r = Math.max(0, Math.min(_ - 1, d + e));
		f(r), n && !n.destroyed && n.slideTo(r, t);
	}, [
		_,
		v,
		d,
		c
	]), D = e.useCallback((e) => {
		if (_ === 0) return;
		let t = v ? (e % _ + _) % _ : Math.max(0, Math.min(_ - 1, e));
		f(t);
		let n = l.current;
		if (n && !n.destroyed) {
			let e = c ? 0 : 340;
			v ? n.slideToLoop(t, e) : n.slideTo(t, e);
		}
	}, [
		_,
		v,
		c
	]);
	return _ === 0 ? /* @__PURE__ */ a("div", {
		className: B(G.deckRoot, s),
		children: /* @__PURE__ */ a(dd, {
			title: "No images",
			description: "Add images to start the deck."
		})
	}) : /* @__PURE__ */ o("div", {
		className: B(G.deckRoot, s),
		children: [
			/* @__PURE__ */ o("div", {
				className: G.deckStage,
				tabIndex: 0,
				role: "region",
				"aria-roledescription": "carousel",
				"aria-label": i,
				onKeyDown: (e) => {
					e.key === "ArrowRight" ? (e.preventDefault(), E(1)) : e.key === "ArrowLeft" && (e.preventDefault(), E(-1));
				},
				children: [/* @__PURE__ */ a(ee, {
					modules: [ne],
					effect: c ? "slide" : "cards",
					cardsEffect: {
						slideShadows: !1,
						perSlideOffset: 8,
						perSlideRotate: 2.5
					},
					loop: v,
					loopPreventsSliding: !1,
					resistanceRatio: .78,
					speed: c ? 0 : 340,
					grabCursor: !0,
					className: G.deckSwiper,
					onSwiper: (e) => {
						l.current = e, d > 0 && d < _ && (v ? e.slideToLoop(d, 0) : e.slideTo(d, 0)), x(e);
					},
					onLoopFix: (e) => x(e),
					onActiveIndexChange: (e) => x(e),
					onSliderFirstMove: T,
					onTouchEnd: w,
					onTransitionEnd: (e) => {
						w(), x(e);
					},
					onRealIndexChange: (e) => {
						f((e.realIndex % _ + _) % _), x(e);
					},
					children: b.map(({ img: e, logicalIndex: t, key: r }) => /* @__PURE__ */ o(te, {
						className: G.deckCard,
						onClick: () => {
							n && d === t && !p && g(t);
						},
						children: [/* @__PURE__ */ a("img", {
							src: e.src,
							alt: e.alt,
							draggable: !1
						}), (e.title || e.caption) && /* @__PURE__ */ o("div", {
							className: G.slideScrim,
							children: [e.title && /* @__PURE__ */ a("p", {
								className: G.slideTitle,
								children: e.title
							}), e.caption && /* @__PURE__ */ a("p", {
								className: G.slideCaption,
								children: e.caption
							})]
						})]
					}, r))
				}, `${v}-${_}-${c}`), n && /* @__PURE__ */ a(th, {
					image: t[d],
					ref: u,
					hidden: p,
					onClick: () => g(d)
				})]
			}),
			/* @__PURE__ */ o("div", {
				className: G.deckControls,
				children: [
					/* @__PURE__ */ a("button", {
						type: "button",
						"aria-label": "Previous card",
						disabled: !v && d === 0,
						onClick: () => E(-1),
						className: G.navBtn,
						children: /* @__PURE__ */ a(uh, {})
					}),
					/* @__PURE__ */ o("span", {
						className: G.counter,
						"aria-live": "polite",
						children: [
							d + 1,
							" / ",
							_
						]
					}),
					/* @__PURE__ */ a("button", {
						type: "button",
						"aria-label": "Next card",
						disabled: !v && d === _ - 1,
						onClick: () => E(1),
						className: G.navBtn,
						children: /* @__PURE__ */ a(dh, {})
					})
				]
			}),
			n && /* @__PURE__ */ a(oh, {
				images: t,
				index: h,
				loop: r,
				finalFocus: u,
				onIndexChange: (e) => {
					g(e), D(e);
				},
				onClose: () => g(null)
			})
		]
	});
}
// src/gallery/FilmstripGallery.tsx
function ph({ images: t, lightbox: n = !0, loop: r = !1, "aria-label": i = "Filmstrip gallery", className: s }) {
	let c = nh(), l = e.useRef(null), [u, d] = e.useState(null), f = e.useRef(null), [p, m] = e.useState(0), [h, g] = e.useState(null), _ = t.length, v = r && _ >= 3, y = e.useCallback((e) => {
		if (_ === 0) return;
		let t = v ? (e % _ + _) % _ : Math.max(0, Math.min(_ - 1, e));
		m(t);
		let n = c ? 0 : 320, r = l.current;
		r && !r.destroyed && (v ? r.slideToLoop(t, n) : r.slideTo(t, n)), u && !u.destroyed && u.slideTo(t, n);
	}, [
		_,
		v,
		c,
		u
	]);
	return _ === 0 ? /* @__PURE__ */ a("div", {
		className: B(G.filmRoot, s),
		children: /* @__PURE__ */ a(dd, {
			title: "No images",
			description: "Add images to start the gallery."
		})
	}) : /* @__PURE__ */ o("div", {
		className: B(G.filmRoot, s),
		children: [
			/* @__PURE__ */ a("div", {
				className: G.filmStage,
				tabIndex: 0,
				role: "region",
				"aria-roledescription": "carousel",
				"aria-label": i,
				onKeyDown: (e) => {
					e.key === "ArrowRight" ? (e.preventDefault(), y(p + 1)) : e.key === "ArrowLeft" && (e.preventDefault(), y(p - 1));
				},
				children: /* @__PURE__ */ a(ee, {
					modules: [ie],
					thumbs: { swiper: u && !u.destroyed ? u : null },
					loop: v,
					resistanceRatio: .85,
					speed: c ? 0 : 340,
					grabCursor: !0,
					style: {
						width: "100%",
						height: "100%"
					},
					onSwiper: (e) => {
						l.current = e, p > 0 && p < _ && (v ? e.slideToLoop(p, 0) : e.slideTo(p, 0));
					},
					onRealIndexChange: (e) => {
						m(e.realIndex), u && !u.destroyed && u.slideTo(e.realIndex, c ? 0 : 280);
					},
					children: t.map((e, t) => /* @__PURE__ */ o(te, {
						className: G.filmSlide,
						onClick: () => {
							p === t ? n && g(t) : y(t);
						},
						children: [/* @__PURE__ */ a("img", {
							src: e.src,
							alt: e.alt,
							draggable: !1
						}), (e.title || e.caption) && /* @__PURE__ */ o("div", {
							className: G.slideScrim,
							children: [e.title && /* @__PURE__ */ a("p", {
								className: G.slideTitle,
								children: e.title
							}), e.caption && /* @__PURE__ */ a("p", {
								className: G.slideCaption,
								children: e.caption
							})]
						})]
					}, e.id))
				}, `${v}-${_}`)
			}),
			n && /* @__PURE__ */ a(th, {
				image: t[p],
				ref: f,
				onClick: () => g(p)
			}),
			/* @__PURE__ */ a(ee, {
				modules: [re, ie],
				slidesPerView: "auto",
				spaceBetween: 8,
				freeMode: {
					enabled: !0,
					momentumRatio: .7
				},
				watchSlidesProgress: !0,
				speed: c ? 0 : 280,
				className: G.filmStrip,
				role: "group",
				"aria-label": "Thumbnails",
				onSwiper: d,
				children: t.map((e, t) => /* @__PURE__ */ a(te, {
					className: G.filmThumbSlide,
					children: /* @__PURE__ */ a("button", {
						type: "button",
						"aria-current": p === t ? "true" : void 0,
						"aria-label": e.title ?? e.alt,
						"data-active": p === t ? "" : void 0,
						onClick: () => y(t),
						className: G.filmThumb,
						children: /* @__PURE__ */ a("img", {
							src: e.src,
							alt: "",
							draggable: !1
						})
					})
				}, e.id))
			}),
			n && /* @__PURE__ */ a(oh, {
				images: t,
				index: h,
				loop: r,
				finalFocus: f,
				onIndexChange: (e) => {
					g(e), y(e);
				},
				onClose: () => g(null)
			})
		]
	});
}
// src/gallery/MasonryGallery.tsx
var mh = [
	"4 / 5",
	"1 / 1",
	"3 / 4",
	"4 / 3",
	"5 / 6",
	"1 / 1"
];
function hh({ images: t, lightbox: n = !0, loop: r = !1, "aria-label": s = "Photo grid", className: c }) {
	let [l, u] = e.useState(null), d = e.useRef(null);
	return t.length === 0 ? /* @__PURE__ */ a(dd, {
		title: "No images",
		description: "Add images to fill the gallery.",
		className: c
	}) : /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("div", {
		className: B(G.masonry, c),
		role: "group",
		"aria-label": s,
		children: t.map((e, t) => /* @__PURE__ */ a("button", {
			type: "button",
			className: G.masonryTile,
			style: { aspectRatio: e.aspect ?? mh[t % mh.length] },
			"aria-label": `Open ${e.title ?? e.alt}`,
			onClick: (e) => {
				n && (d.current = e.currentTarget, u(t));
			},
			children: /* @__PURE__ */ a("img", {
				src: e.src,
				alt: e.alt,
				draggable: !1
			})
		}, e.id))
	}), n && /* @__PURE__ */ a(oh, {
		images: t,
		index: l,
		loop: r,
		finalFocus: d,
		onIndexChange: u,
		onClose: () => u(null)
	})] });
}
var K = {
	matButter: "_matButter_1bk8m_3",
	matPistachio: "_matPistachio_1bk8m_4",
	matPeach: "_matPeach_1bk8m_5",
	matBubblegum: "_matBubblegum_1bk8m_6",
	matPeriwinkle: "_matPeriwinkle_1bk8m_7",
	matTangerine: "_matTangerine_1bk8m_8",
	matSky: "_matSky_1bk8m_9",
	matSage: "_matSage_1bk8m_10",
	matInk: "_matInk_1bk8m_11",
	matMilk: "_matMilk_1bk8m_12",
	rollingRoot: "_rollingRoot_1bk8m_15",
	rollingSizer: "_rollingSizer_1bk8m_58",
	rollingLabel: "_rollingLabel_1bk8m_73",
	rollingDrum: "_rollingDrum_1bk8m_86",
	rollingBand: "_rollingBand_1bk8m_92",
	rollingViewport: "_rollingViewport_1bk8m_105",
	rollingItem: "_rollingItem_1bk8m_119",
	rollingStepRow: "_rollingStepRow_1bk8m_143",
	rollingStepBtn: "_rollingStepBtn_1bk8m_154",
	liquidRangeWrap: "_liquidRangeWrap_1bk8m_183",
	liquidRangeHead: "_liquidRangeHead_1bk8m_190",
	liquidRangeLabel: "_liquidRangeLabel_1bk8m_197",
	liquidRangeValue: "_liquidRangeValue_1bk8m_204",
	liquidRangeTrack: "_liquidRangeTrack_1bk8m_212",
	liquidRangeFill: "_liquidRangeFill_1bk8m_232",
	liquidRangeTicks: "_liquidRangeTicks_1bk8m_241",
	liquidRangeTick: "_liquidRangeTick_1bk8m_241",
	liquidRangeThumb: "_liquidRangeThumb_1bk8m_268",
	stackScene: "_stackScene_1bk8m_291",
	stackStage: "_stackStage_1bk8m_300",
	stackCard: "_stackCard_1bk8m_314",
	stackStamp: "_stackStamp_1bk8m_332",
	stackStampRight: "_stackStampRight_1bk8m_347",
	stackStampLeft: "_stackStampLeft_1bk8m_354",
	stackControls: "_stackControls_1bk8m_361",
	stackActionBtn: "_stackActionBtn_1bk8m_369",
	sticker: "_sticker_1bk8m_423",
	kineticRoot: "_kineticRoot_1bk8m_488",
	kineticText: "_kineticText_1bk8m_502",
	kineticGlyph: "_kineticGlyph_1bk8m_511",
	orbitRoot: "_orbitRoot_1bk8m_531",
	orbitTrigger: "_orbitTrigger_1bk8m_540",
	orbitItem: "_orbitItem_1bk8m_576",
	morphFabShell: "_morphFabShell_1bk8m_634",
	morphFabSurface: "_morphFabSurface_1bk8m_654",
	morphFabTrigger: "_morphFabTrigger_1bk8m_713",
	morphFabIcon: "_morphFabIcon_1bk8m_784",
	morphFabLabel: "_morphFabLabel_1bk8m_792",
	morphFabPanel: "_morphFabPanel_1bk8m_796",
	morphFabPanelHead: "_morphFabPanelHead_1bk8m_832",
	morphFabPanelTitle: "_morphFabPanelTitle_1bk8m_839",
	morphFabClose: "_morphFabClose_1bk8m_847",
	morphFabPanelBody: "_morphFabPanelBody_1bk8m_882",
	gaugeWrap: "_gaugeWrap_1bk8m_887",
	gaugeCenter: "_gaugeCenter_1bk8m_910",
	gaugeVal: "_gaugeVal_1bk8m_921",
	gaugeSub: "_gaugeSub_1bk8m_930",
	elasticAccList: "_elasticAccList_1bk8m_940",
	elasticAccItem: "_elasticAccItem_1bk8m_947",
	elasticAccBtn: "_elasticAccBtn_1bk8m_959",
	elasticAccPlus: "_elasticAccPlus_1bk8m_985",
	elasticAccBodyWrap: "_elasticAccBodyWrap_1bk8m_1003",
	elasticAccBody: "_elasticAccBody_1bk8m_1003",
	elasticAccBodyInner: "_elasticAccBodyInner_1bk8m_1021",
	peelCard: "_peelCard_1bk8m_1029",
	peelBack: "_peelBack_1bk8m_1038",
	peelFront: "_peelFront_1bk8m_1047",
	peelCornerBtn: "_peelCornerBtn_1bk8m_1078",
	magDock: "_magDock_1bk8m_1111",
	magDockItem: "_magDockItem_1bk8m_1122"
}, gh = {
	butter: K.matButter,
	pistachio: K.matPistachio,
	peach: K.matPeach,
	bubblegum: K.matBubblegum,
	periwinkle: K.matPeriwinkle,
	tangerine: K.matTangerine,
	sky: K.matSky,
	sage: K.matSage,
	ink: K.matInk,
	milk: K.matMilk
}, _h = 44, eg = 28, tg = Math.round(_h / (eg * Math.PI / 180));
function ng({ items: t, value: n, onValueChange: r, label: i, material: s, loop: c = !1, perspective: l = !1, "aria-label": u, className: d }) {
	let f = z(), p = !!l && f !== "reduced", m = typeof l == "number" && l > 0 ? l : 520, h = Math.max(0, t.findIndex((e) => e.value === n)), [g, _] = e.useState(h), v = e.useRef(null), y = os((e) => {
		_(e);
	}, pt.dial);
	e.useEffect(() => {
		if (!v.current?.active) {
			let e = y.stateRef.current.value;
			if (Math.abs(h - e) > 6) {
				let t = h > e ? -3 : 3;
				y.setImmediate(h + t);
			}
			y.animateTo(h);
		}
	}, [h, y]);
	let b = e.useCallback((e, i = 0) => {
		if (!t.length) return;
		let a;
		a = c ? (Math.round(e) % t.length + t.length) % t.length : Math.max(0, Math.min(t.length - 1, Math.round(e))), c && Math.abs(a - e) > t.length / 2 ? y.setImmediate(a) : y.animateTo(a, { velocity: i });
		let o = t[a];
		o && o.value !== n && r(o.value);
	}, [
		t,
		c,
		r,
		y,
		n
	]), x = (e) => {
		b(h + e);
	}, S = (e) => {
		if (e.target.closest("button") || e.button !== 0) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		let t = y.stateRef.current.value;
		v.current = {
			active: !0,
			pointerId: e.pointerId,
			startY: e.clientY,
			startPos: t,
			lastY: e.clientY,
			lastTime: performance.now(),
			velocityItems: 0
		};
	}, C = (e) => {
		let n = v.current;
		if (!n || !n.active || n.pointerId !== e.pointerId) return;
		let r = performance.now(), i = Math.max(.008, (r - n.lastTime) / 1e3), a = -(e.clientY - n.startY) / _h, o = n.startPos + a, s = o;
		c || (o < 0 ? s = _t(o, 2.2, .5) : o > t.length - 1 && (s = t.length - 1 + _t(o - (t.length - 1), 2.2, .5)));
		let l = -(e.clientY - n.lastY) / _h / i;
		n.velocityItems = n.velocityItems * .55 + l * .45, n.lastY = e.clientY, n.lastTime = r, y.setImmediate(s), _(s);
	}, w = (e) => {
		let t = v.current;
		if (!t || !t.active || t.pointerId !== e.pointerId) return;
		t.active = !1;
		let n = y.stateRef.current.value + Math.max(-4, Math.min(4, t.velocityItems * .14));
		b(n, t.velocityItems);
	}, T = (e) => {
		e.preventDefault();
		let t = e.deltaY > 0 ? 1 : -1;
		x(t);
	}, E = (e) => {
		e.key === "ArrowUp" || e.key === "ArrowLeft" ? (e.preventDefault(), x(-1)) : e.key === "ArrowDown" || e.key === "ArrowRight" ? (e.preventDefault(), x(1)) : e.key === "Home" ? (e.preventDefault(), b(0)) : e.key === "End" && (e.preventDefault(), b(t.length - 1));
	}, D = Math.round(g), O = p ? [
		-3,
		-2,
		-1,
		0,
		1,
		2,
		3
	] : [
		-2,
		-1,
		0,
		1,
		2
	], k = e.useMemo(() => t.reduce((e, t) => t.label.length > e.length ? t.label : e, ""), [t]);
	return /* @__PURE__ */ o("div", {
		role: "spinbutton",
		tabIndex: 0,
		"aria-label": u ?? i ?? "Picker",
		"aria-valuenow": h,
		"aria-valuemin": 0,
		"aria-valuemax": Math.max(0, t.length - 1),
		"aria-valuetext": t[h]?.label ?? "",
		"data-perspective": p ? "" : void 0,
		onPointerDown: S,
		onPointerMove: C,
		onPointerUp: w,
		onPointerCancel: w,
		onWheel: T,
		onKeyDown: E,
		className: B(K.rollingRoot, s && gh[s], d),
		style: p ? { "--_rolling-perspective": `${m}px` } : void 0,
		children: [
			i && /* @__PURE__ */ a("span", {
				className: K.rollingLabel,
				children: i
			}),
			/* @__PURE__ */ a("span", {
				className: K.rollingSizer,
				"aria-hidden": "true",
				children: k
			}),
			/* @__PURE__ */ o("div", {
				className: K.rollingDrum,
				children: [
					/* @__PURE__ */ a("div", {
						className: K.rollingBand,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ a("div", {
						className: K.rollingViewport,
						"aria-hidden": "true",
						children: O.map((e) => {
							let n = D + e, r = n;
							c && t.length > 0 && (r = (n % t.length + t.length) % t.length);
							let i = t[r];
							if (!i) return null;
							let o = n - g, s, l;
							if (p) {
								let e = -o * eg;
								if (Math.abs(e) >= 88) return null;
								s = `translate3d(0, -50%, 0) translateZ(-${tg}px) rotateX(${e.toFixed(2)}deg) translateZ(${tg}px)`, l = Math.max(.12, Math.cos(e * Math.PI / 180) ** 1.6);
							} else {
								let e = o * _h, t = Math.max(.72, 1 - Math.abs(o) * .15);
								s = `translate3d(0, calc(-50% + ${e.toFixed(1)}px), 0) scale(${t.toFixed(3)})`, l = Math.max(.14, 1 - Math.abs(o) * .42);
							}
							return /* @__PURE__ */ a("div", {
								className: K.rollingItem,
								style: {
									transform: s,
									opacity: l
								},
								children: i.label
							}, `${n}-${i.value}`);
						})
					}),
					/* @__PURE__ */ o("div", {
						className: K.rollingStepRow,
						children: [/* @__PURE__ */ a("button", {
							type: "button",
							tabIndex: -1,
							"aria-label": `Previous ${i ?? "value"}`,
							className: K.rollingStepBtn,
							onClick: () => x(-1),
							children: /* @__PURE__ */ a("svg", {
								viewBox: "0 0 16 16",
								width: "12",
								height: "12",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.2",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								children: /* @__PURE__ */ a("path", { d: "M4 10l4-4 4 4" })
							})
						}), /* @__PURE__ */ a("button", {
							type: "button",
							tabIndex: -1,
							"aria-label": `Next ${i ?? "value"}`,
							className: K.rollingStepBtn,
							onClick: () => x(1),
							children: /* @__PURE__ */ a("svg", {
								viewBox: "0 0 16 16",
								width: "12",
								height: "12",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.2",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								children: /* @__PURE__ */ a("path", { d: "M4 6l4 4 4-4" })
							})
						})]
					})
				]
			})
		]
	});
}
// src/expressive/LiquidRange.tsx
function rg({ value: t, onValueChange: n, min: r = 0, max: i = 100, step: s = 1, label: c, formatValue: l, formatThumb: u, fillColor: d = "var(--mx-palette-tangerine)", trackColor: f = "var(--mx-color-surface-interactive)", ticks: p = 11, "aria-label": m, className: h }) {
	let g = e.useRef(null), [_, v] = e.useState(!1), [y, b] = e.useState(0), [x, S] = e.useState(0), C = e.useRef(0), w = os((e) => b(e), pt.elastic), T = os((e) => S(e), pt.squish), E = i > r ? Math.max(0, Math.min(1, (t - r) / (i - r))) : 0, D = (e) => {
		let a = g.current;
		if (!a) return;
		let o = a.getBoundingClientRect(), c = (e - o.left) / Math.max(1, o.width);
		if (c < 0) {
			let e = _t(c * 110, 26, .6);
			w.setImmediate(e), b(e);
		} else if (c > 1) {
			let e = _t((c - 1) * 110, 26, .6);
			w.setImmediate(e), b(e);
		} else y !== 0 && w.animateTo(0);
		let l = Math.round((r + Math.max(0, Math.min(1, c)) * (i - r)) / s) * s, u = Number(Math.max(r, Math.min(i, l)).toFixed(4));
		u !== t && n(u);
	}, O = (e) => {
		e.button === 0 && (e.currentTarget.setPointerCapture(e.pointerId), C.current = e.clientX, v(!0), D(e.clientX));
	}, k = (e) => {
		if (!_) return;
		let t = e.clientX - C.current;
		C.current = e.clientX;
		let n = Math.max(-14, Math.min(14, t * .9));
		T.animateTo(n), D(e.clientX);
	}, A = () => {
		_ && (v(!1), w.animateTo(0), T.animateTo(0));
	}, j = (e) => {
		let a = s * 5, o = t;
		if (e.key === "ArrowRight" || e.key === "ArrowUp") o = t + s;
		else if (e.key === "ArrowLeft" || e.key === "ArrowDown") o = t - s;
		else if (e.key === "PageUp") o = t + a;
		else if (e.key === "PageDown") o = t - a;
		else if (e.key === "Home") o = r;
		else if (e.key === "End") o = i;
		else return;
		e.preventDefault(), n(Math.max(r, Math.min(i, o)));
	}, M = l ? l(t) : String(t), N = 1 + Math.min(.065, Math.abs(y) / 280), P = 1 - Math.min(.065, Math.abs(y) / 360), F = y * .48, I = 6 + E * 88, L = Math.max(12, I + 4);
	return /* @__PURE__ */ o("div", {
		className: B(K.liquidRangeWrap, h),
		children: [(c || l) && /* @__PURE__ */ o("div", {
			className: K.liquidRangeHead,
			children: [c && /* @__PURE__ */ a("span", {
				className: K.liquidRangeLabel,
				children: c
			}), /* @__PURE__ */ a("span", {
				className: K.liquidRangeValue,
				children: M
			})]
		}), /* @__PURE__ */ o("div", {
			ref: g,
			role: "slider",
			tabIndex: 0,
			"aria-label": m ?? (typeof c == "string" ? c : "Value"),
			"aria-valuemin": r,
			"aria-valuemax": i,
			"aria-valuenow": t,
			"aria-valuetext": M,
			onPointerDown: O,
			onPointerMove: k,
			onPointerUp: A,
			onPointerCancel: A,
			onKeyDown: j,
			className: K.liquidRangeTrack,
			style: {
				"--_track-bg": f,
				"--_fill-bg": d,
				transform: `translate3d(${F.toFixed(1)}px, 0, 0) scale(${N.toFixed(4)}, ${P.toFixed(4)})`,
				transformOrigin: y < 0 ? "right center" : "left center"
			},
			children: [
				/* @__PURE__ */ a("div", {
					className: K.liquidRangeFill,
					style: { width: `${L}%` }
				}),
				p > 0 && /* @__PURE__ */ a("div", {
					className: K.liquidRangeTicks,
					"aria-hidden": "true",
					children: Array.from({ length: p }, (e, t) => {
						let n = p > 1 ? t / (p - 1) : 0, r = n <= E, i = Math.abs(n - E) < .08;
						return /* @__PURE__ */ a("span", {
							className: K.liquidRangeTick,
							"data-passed": r ? "" : void 0,
							"data-near": i && _ ? "" : void 0
						}, t);
					})
				}),
				/* @__PURE__ */ a("div", {
					className: K.liquidRangeThumb,
					"aria-hidden": "true",
					style: {
						left: `${I}%`,
						transform: `scale(${_ ? "1.14, 0.94" : "1, 1"}) rotate(${x.toFixed(1)}deg)`
					},
					children: u ? u(t) : Math.round(E * 100)
				})
			]
		})]
	});
}
// src/expressive/CardStack.tsx
var ig = [
	0,
	5.2,
	-5.8,
	3.4
], ag = [
	0,
	16,
	-16,
	10
];
function og({ cards: t, onSwipe: n, onReset: r, keepLabel: i = "Keep", passLabel: s = "Next", className: c }) {
	let [l, u] = e.useState(0), [d, f] = e.useState({
		x: 0,
		y: 0,
		active: !1,
		grabBias: 1
	}), [p, m] = e.useState(null), h = e.useRef(null), g = os((e) => f((t) => ({
		...t,
		x: e
	})), pt.throw), _ = os((e) => f((t) => ({
		...t,
		y: e
	})), pt.throw), v = t.slice(l), y = v[0], b = e.useCallback((e, t = 0, r = 0) => {
		if (!y) return;
		let i = e === "right" ? 560 : -560, a = r * .15 - 24;
		m({
			id: y.id,
			x: i + t * .08,
			y: a,
			rot: e === "right" ? 22 : -22
		}), n?.(y, e), window.setTimeout(() => {
			m(null), g.setImmediate(0), _.setImmediate(0), f({
				x: 0,
				y: 0,
				active: !1,
				grabBias: 1
			}), u((e) => e + 1);
		}, 220);
	}, [
		n,
		g,
		_,
		y
	]), x = e.useCallback(() => {
		m(null), g.setImmediate(0), _.setImmediate(0), f({
			x: 0,
			y: 0,
			active: !1,
			grabBias: 1
		}), u(0), r?.();
	}, [
		r,
		g,
		_
	]), S = (e) => {
		if (!y || p || e.target.closest("button, a, input") || e.button !== 0) return;
		let t = e.currentTarget.getBoundingClientRect(), n = (e.clientY - t.top) / Math.max(1, t.height) < .5 ? 1 : -.75;
		e.currentTarget.setPointerCapture(e.pointerId), h.current = {
			id: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			lastX: e.clientX,
			lastY: e.clientY,
			lastTime: performance.now(),
			vx: 0,
			vy: 0,
			grabBias: n
		}, f({
			x: 0,
			y: 0,
			active: !0,
			grabBias: n
		});
	}, C = (e) => {
		let t = h.current;
		if (!t || t.id !== e.pointerId) return;
		let n = performance.now(), r = Math.max(.008, (n - t.lastTime) / 1e3);
		t.vx = t.vx * .5 + (e.clientX - t.lastX) / r * .5, t.vy = t.vy * .5 + (e.clientY - t.lastY) / r * .5, t.lastX = e.clientX, t.lastY = e.clientY, t.lastTime = n;
		let i = e.clientX - t.startX, a = (e.clientY - t.startY) * .72;
		g.setImmediate(i), _.setImmediate(a), f({
			x: i,
			y: a,
			active: !0,
			grabBias: t.grabBias
		});
	}, w = (e) => {
		let t = h.current;
		if (!t || t.id !== e.pointerId) return;
		h.current = null;
		let n = e.clientX - t.startX;
		if (Math.abs(n) > 105 || Math.abs(t.vx) > 680) {
			let e = n + t.vx * .12 >= 0 ? "right" : "left";
			b(e, t.vx, t.vy);
		} else f((e) => ({
			...e,
			active: !1
		})), g.animateTo(0, { velocity: t.vx * .25 }), _.animateTo(0, { velocity: t.vy * .25 });
	}, T = (e) => {
		y ? e.key === "ArrowRight" ? (e.preventDefault(), b("right")) : e.key === "ArrowLeft" ? (e.preventDefault(), b("left")) : e.key.toLowerCase() === "r" && (e.preventDefault(), x()) : (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "r") && (e.preventDefault(), x());
	}, E = Math.min(1, Math.abs(d.x) / 140), D = d.x > 18 ? Math.min(1, (d.x - 18) / 90) : 0, O = d.x < -18 ? Math.min(1, (-d.x - 18) / 90) : 0, k = v.slice(0, 4);
	return /* @__PURE__ */ o("div", {
		className: B(K.stackScene, c),
		onKeyDown: T,
		children: [/* @__PURE__ */ a("div", {
			className: K.stackStage,
			role: "region",
			"aria-label": "Swipeable card stack. Use left and right arrow keys or the buttons below.",
			tabIndex: 0,
			children: k.length === 0 ? /* @__PURE__ */ o("div", {
				className: B(K.stackCard, K.matMilk),
				style: {
					background: "var(--mx-color-surface-subtle)",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					gap: 16,
					padding: 32,
					textAlign: "center"
				},
				children: [
					/* @__PURE__ */ a("div", {
						style: {
							fontFamily: "var(--mx-font-display)",
							fontSize: 32,
							fontWeight: 750,
							letterSpacing: "-0.04em"
						},
						children: "Deck complete"
					}),
					/* @__PURE__ */ a("p", {
						style: {
							margin: 0,
							maxWidth: "28ch",
							color: "var(--mx-color-text-muted)",
							fontSize: 15
						},
						children: "Every card explored. Deal the stack again to replay the tactile physics."
					}),
					/* @__PURE__ */ a("button", {
						type: "button",
						className: K.stackActionBtn,
						"data-tone": "keep",
						onClick: x,
						children: "Deal again"
					})
				]
			}) : k.slice().reverse().map((e, t) => {
				let n = k.length - 1 - t, r = n === 0, c = p?.id === e.id, l = Math.max(0, n - E * .85), u = r ? d.active ? 1.025 : 1 : Math.max(.84, 1 - l * .052), f = r ? d.y : l * 14, m = r ? d.x : (ag[n] ?? 0) * (1 - E * .55), h = r ? d.x / 18 * d.grabBias : (ig[n] ?? 0) * (1 - E * .4), g = c ? `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.rot}deg) scale(0.95)` : `translate3d(${m.toFixed(1)}px, ${f.toFixed(1)}px, 0) rotate(${h.toFixed(2)}deg) scale(${u.toFixed(3)})`;
				return /* @__PURE__ */ o("div", {
					"data-top": r ? "true" : void 0,
					"data-dragging": r && d.active ? "true" : void 0,
					onPointerDown: r ? S : void 0,
					onPointerMove: r ? C : void 0,
					onPointerUp: r ? w : void 0,
					onPointerCancel: r ? w : void 0,
					className: K.stackCard,
					style: {
						zIndex: 10 - n,
						transform: g,
						opacity: +!c,
						transition: c ? "transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 210ms ease-out" : r && d.active ? "none" : "transform 420ms var(--mx-ease-bouncy)"
					},
					children: [
						r && D > .02 && /* @__PURE__ */ a("div", {
							className: B(K.stackStamp, K.stackStampRight),
							style: {
								opacity: D,
								transform: `rotate(-10deg) scale(${.86 + D * .18})`
							},
							children: i
						}),
						r && O > .02 && /* @__PURE__ */ o("div", {
							className: B(K.stackStamp, K.stackStampLeft),
							style: {
								opacity: O,
								transform: `rotate(10deg) scale(${.86 + O * .18})`
							},
							children: [s, " →"]
						}),
						e.render({
							isTop: r,
							dragging: r && d.active
						})
					]
				}, e.id);
			})
		}), /* @__PURE__ */ o("div", {
			className: K.stackControls,
			role: "group",
			"aria-label": "Card deck actions",
			children: [
				/* @__PURE__ */ o("button", {
					type: "button",
					className: K.stackActionBtn,
					"data-tone": "pass",
					disabled: !y || !!p,
					onClick: () => b("left"),
					children: ["← ", s]
				}),
				/* @__PURE__ */ a("button", {
					type: "button",
					className: K.stackActionBtn,
					"data-tone": "rewind",
					"data-circle": "",
					"aria-label": "Rewind deck",
					title: "Rewind deck",
					onClick: x,
					children: "↺"
				}),
				/* @__PURE__ */ a("button", {
					type: "button",
					className: K.stackActionBtn,
					"data-tone": "keep",
					disabled: !y || !!p,
					onClick: () => b("right"),
					children: i
				})
			]
		})]
	});
}
// src/expressive/TactileControls.tsx
function sg({ children: e, material: t = "butter", shape: n = "pill", rotate: r = 0, onClick: i, pressed: o, className: s }) {
	let c = { "--_rot": `${r}deg` };
	return i ? /* @__PURE__ */ a("button", {
		type: "button",
		"aria-pressed": o,
		onClick: i,
		"data-shape": n,
		"data-interactive": "true",
		className: B(K.sticker, gh[t], s),
		style: c,
		children: e
	}) : /* @__PURE__ */ a("span", {
		"data-shape": n,
		className: B(K.sticker, gh[t], s),
		style: c,
		children: e
	});
}
function cg({ text: t, size: n = "clamp(42px, 7vw, 84px)", baseWeight: r = 620, peakWeight: i = 800, className: s }) {
	let [c, l] = e.useState(null), [u, d] = e.useState(!1), f = z() === "reduced";
	return /* @__PURE__ */ o("span", {
		className: B(K.kineticRoot, s),
		style: { fontSize: n },
		"data-reduced-motion": f ? "" : void 0,
		onPointerLeave: () => {
			l(null), d(!1);
		},
		onPointerDown: f ? void 0 : () => d(!0),
		onPointerUp: () => d(!1),
		onPointerCancel: () => {
			l(null), d(!1);
		},
		children: [/* @__PURE__ */ a("span", {
			className: K.kineticText,
			children: t
		}), Array.from(t).map((e, t) => {
			let n = f || c === null ? 99 : Math.abs(t - c), o = n <= 2 ? Math.max(0, 1 - n * .42) : 0, s = Math.round(r + (i - r) * o), d = Math.round(92 + 8 * o - (u && o > 0 ? 12 : 0)), p = o > 0 ? -(o * (u ? 2 : 9)) : 0, m = c === null ? 0 : (t - c) * 2.2 * o;
			return /* @__PURE__ */ a("span", {
				className: K.kineticGlyph,
				"aria-hidden": "true",
				onPointerEnter: f ? void 0 : () => l(t),
				style: {
					fontVariationSettings: `'wght' ${s}, 'wdth' ${d}`,
					transform: `translate3d(0, ${p.toFixed(1)}px, 0) rotate(${m.toFixed(1)}deg)`
				},
				children: e === " " ? "\xA0" : e
			}, t);
		})]
	});
}
function lg({ items: t, radius: n = 84, label: r = "Toggle orbit menu", className: i }) {
	let [s, c] = e.useState(!1);
	return e.useEffect(() => {
		if (!s) return;
		let e = (e) => {
			e.key === "Escape" && c(!1);
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [s]), /* @__PURE__ */ o("div", {
		className: B(K.orbitRoot, i),
		children: [t.map((e, r) => {
			let i = -Math.PI / 2 + r / Math.max(1, t.length) * Math.PI * 2, o = Math.cos(i) * n, l = Math.sin(i) * n;
			return /* @__PURE__ */ a("button", {
				type: "button",
				tabIndex: s ? 0 : -1,
				"aria-label": e.label,
				title: e.label,
				"data-open": s ? "true" : "false",
				className: B(K.orbitItem, gh[e.material ?? "butter"]),
				style: {
					"--_ox": `${o.toFixed(1)}px`,
					"--_oy": `${l.toFixed(1)}px`,
					"--_delay": `${s ? r * 32 : 0}ms`
				},
				onClick: () => {
					e.onSelect(), c(!1);
				},
				children: e.icon
			}, e.id);
		}), /* @__PURE__ */ a("button", {
			type: "button",
			"aria-expanded": s,
			"aria-label": r,
			onClick: () => c((e) => !e),
			className: K.orbitTrigger,
			children: /* @__PURE__ */ a("svg", {
				viewBox: "0 0 24 24",
				width: "26",
				height: "26",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.4",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ a("path", { d: "M12 5v14M5 12h14" })
			})
		})]
	});
}
var ug = (e, t, n) => e < t ? t : e > n ? n : e, dg = (e, t, n) => e + (t - e) * n, fg = (e, t, n) => {
	let r = ug((n - e) / (t - e), 0, 1);
	return r * r * (3 - 2 * r);
};
function pg(e) {
	let t = e.parentElement;
	for (; t && t !== document.documentElement;) {
		let e = getComputedStyle(t), n = `${e.overflow} ${e.overflowX} ${e.overflowY}`;
		if (/(hidden|clip|auto|scroll)/.test(n)) return t;
		t = t.parentElement;
	}
	return null;
}
function mg(e) {
	let t = e.getBoundingClientRect(), n = getComputedStyle(e), r = parseFloat(n.paddingLeft) || 0, i = parseFloat(n.paddingRight) || 0, a = parseFloat(n.paddingTop) || 0, o = parseFloat(n.paddingBottom) || 0, s = parseFloat(n.borderLeftWidth) || 0, c = parseFloat(n.borderRightWidth) || 0, l = parseFloat(n.borderTopWidth) || 0, u = parseFloat(n.borderBottomWidth) || 0;
	return {
		left: t.left + s + r,
		right: t.right - c - i,
		top: t.top + l + a,
		bottom: t.bottom - u - o,
		width: Math.max(0, t.width - s - c - r - i),
		height: Math.max(0, t.height - l - u - a - o)
	};
}
function hg({ label: t, material: n = "ink", icon: r, open: i, defaultOpen: s = !1, onOpenChange: c, placement: l = "auto", align: u = "center", children: d, className: f }) {
	let p = i !== void 0, [m, h] = e.useState(s), g = p ? i : m, [_, v] = e.useState(g), y = z(), b = tt(), x = e.useId(), S = e.useRef(null), C = e.useRef(null), w = e.useRef(null), T = e.useRef(null), E = e.useRef(null), D = e.useRef(null), O = e.useRef({
		value: +!!g,
		velocity: 0,
		target: +!!g
	}), k = e.useRef(0), A = e.useRef(null), j = e.useRef(g);
	j.current = g;
	let M = e.useRef(y);
	M.current = y;
	let N = e.useRef(b);
	N.current = b;
	let P = e.useRef(l);
	P.current = l;
	let F = e.useRef(u);
	F.current = u;
	let I = e.useCallback((e, t = !1) => {
		e && v(!0), p || h(e), c?.(e), !e && t && requestAnimationFrame(() => w.current?.focus({ preventScroll: !0 }));
	}, [p, c]);
	g && !_ && v(!0);
	let L = e.useCallback(() => I(!0), [I]), ee = e.useCallback(() => I(!1), [I]), te = e.useCallback(() => I(!1, !0), [I]);
	e.useEffect(() => {
		if (!g) return;
		let e = (e) => {
			e.key === "Escape" && (e.stopPropagation(), I(!1, !0));
		}, t = (e) => {
			let t = S.current;
			t && e.target instanceof Node && !t.contains(e.target) && I(!1);
		};
		return window.addEventListener("keydown", e), document.addEventListener("pointerdown", t), () => {
			window.removeEventListener("keydown", e), document.removeEventListener("pointerdown", t);
		};
	}, [g, I]);
	let ne = e.useCallback(() => {
		let e = S.current, t = C.current, n = w.current, r = T.current, i = E.current, a = D.current;
		e && (e.style.minWidth = "", e.style.minHeight = "", e.removeAttribute("data-overlay"), e.removeAttribute("data-morphing")), t && (t.style.width = "", t.style.height = "", t.style.maxWidth = "", t.style.borderRadius = "", t.style.transform = "", t.removeAttribute("data-overlay"), t.removeAttribute("data-settled"), t.removeAttribute("data-morphing")), n && (n.style.opacity = "", n.style.transform = "", n.style.filter = "", n.style.pointerEvents = ""), r && (r.style.transform = ""), i && (i.style.width = "", i.style.minWidth = "", i.style.maxWidth = "", i.style.opacity = "", i.style.transform = "", i.style.filter = "", i.style.pointerEvents = "", i.style.visibility = ""), a && (a.style.transform = "");
	}, []), re = e.useCallback((e, t, n) => {
		let r = C.current, i = w.current, a = T.current, o = E.current, s = D.current;
		if (!r) return;
		let c = ug(e, 0, 1), l = e > 1 ? e - 1 : e < 0 ? e : 0, u = 1 - (1 - c) ** 1.32, d = c ** 1.08, f = Math.max(t.w0 * .92, dg(t.w0, t.w1, u) + (t.w1 - t.w0) * l * .85), p = Math.max(t.h0 * .92, dg(t.h0, t.h1, d) + (t.h1 - t.h0) * l * .85), m = Math.min(f / 2, p / 2, dg(t.r0, t.r1, c));
		if (r.style.width = `${f.toFixed(2)}px`, r.style.height = `${p.toFixed(2)}px`, r.style.borderRadius = `${m.toFixed(2)}px`, t.placement !== "inline") {
			let e = t.shiftX * u;
			r.style.transform = Math.abs(e) > .05 ? `translate3d(${e.toFixed(2)}px, 0, 0)` : "";
		} else r.style.transform = "";
		if (i) {
			let e = 1 - fg(0, .3, c), r = (1 - e) * (t.placement === "up" ? -6 : 6), a = dg(.9, 1, e);
			i.style.opacity = e <= .002 ? "0" : e >= .998 ? "" : e.toFixed(3), i.style.pointerEvents = e < .5 ? "none" : "";
			let o = F.current === "center" ? "translateX(-50%) " : "";
			if (i.style.transform = e >= .998 ? F.current === "center" ? "translateX(-50%)" : "" : `${o}translate3d(0, ${r.toFixed(2)}px, 0) scale(${a.toFixed(4)})`, n === "liquid") {
				let t = (1 - e) * 2.2;
				i.style.filter = t > .12 && e > .01 ? `blur(${t.toFixed(2)}px)` : "";
			} else i.style.filter = "";
		}
		if (a) {
			let e = fg(0, .3, c);
			a.style.transform = e > .002 ? `rotate(${(e * 45).toFixed(1)}deg)` : "";
		}
		if (o) {
			let e = fg(.34, .88, c), r = (1 - e) * (t.placement === "up" ? 8 : -8), i = dg(.88, 1, e);
			o.style.opacity = e <= .002 ? "0" : e >= .998 ? "1" : e.toFixed(3), o.style.pointerEvents = e < .65 ? "none" : "auto";
			let a = F.current === "center" ? "translateX(-50%) " : "";
			if (o.style.transform = e >= .998 ? F.current === "center" ? "translateX(-50%)" : "" : `${a}translate3d(0, ${r.toFixed(2)}px, 0) scale(${i.toFixed(4)})`, n === "liquid") {
				let t = (1 - e) * (1 - e) * 3.6;
				o.style.filter = t > .12 && e > .01 ? `blur(${t.toFixed(2)}px)` : "";
			} else o.style.filter = "";
		}
		if (s) {
			let e = fg(.34, .88, c);
			s.style.transform = e >= .998 ? "" : `rotate(${((1 - e) * -45).toFixed(1)}deg) scale(${dg(.76, 1, e).toFixed(3)})`;
		}
	}, []), ie = e.useCallback((e) => {
		let t = S.current, n = C.current, r = w.current, i = T.current, a = E.current, o = D.current;
		t && t.removeAttribute("data-morphing"), n && (n.setAttribute("data-settled", "open"), n.removeAttribute("data-morphing"), n.style.width = "", n.style.height = "", n.style.maxWidth = `${e.maxW}px`, n.style.borderRadius = `${e.r1}px`, e.placement === "inline" ? n.style.transform = "" : n.style.transform = Math.abs(e.shiftX) > .05 ? `translate3d(${e.shiftX.toFixed(2)}px, 0, 0)` : ""), r && (r.style.opacity = "0", r.style.pointerEvents = "none", r.style.filter = "", r.style.transform = ""), i && (i.style.transform = ""), a && (a.style.width = "max-content", a.style.minWidth = `${Math.min(256, e.maxW)}px`, a.style.maxWidth = `${e.maxW}px`, a.style.opacity = "", a.style.transform = "", a.style.filter = "", a.style.pointerEvents = "", a.style.visibility = ""), o && (o.style.transform = "");
	}, []);
	return e.useLayoutEffect(() => {
		let e = S.current, t = C.current, n = w.current, r = E.current;
		if (!e || !t || !n) return;
		let i = O.current, a = +!!g;
		if (i.target = a, !g && !_ && i.value === 0) {
			A.current = null, ne();
			return;
		}
		let o = (() => {
			let a = A.current, o = Math.max(56, Math.ceil(n.offsetWidth) || a?.w0 || 160), s = Math.max(56, Math.ceil(n.offsetHeight) || a?.h0 || 60), c = pg(e), l = {
				left: 12,
				right: window.innerWidth - 12,
				top: 12,
				bottom: window.innerHeight - 12,
				width: Math.max(200, window.innerWidth - 24),
				height: Math.max(200, window.innerHeight - 24)
			}, u = c ? mg(c) : l, d = Math.max(o, Math.floor(Math.min(u.width, l.width, 360))), f = a?.w1 ?? Math.max(o, Math.min(280, d)), p = a?.h1 ?? Math.max(s, 148);
			if (r) {
				r.style.minWidth = `${Math.min(256, d)}px`, r.style.maxWidth = `${d}px`, r.style.width = "max-content";
				let e = Math.ceil(r.offsetWidth);
				f = Math.max(o, Math.min(d, e)), r.style.width = `${f}px`, p = Math.max(s, Math.ceil(r.offsetHeight));
			}
			let m = parseFloat(getComputedStyle(t).getPropertyValue("--mx-radius-lg")), h = s / 2, _ = Math.min(f / 2, p / 2, Number.isFinite(m) && m > 0 ? m : 28), v;
			if (a && (i.value > .01 || !g)) v = a.placement;
			else {
				let t = e.getBoundingClientRect(), n = Math.max(0, p - s), r = t.top - u.top, i = u.bottom - t.bottom, a = Math.min(r, t.top - 12), o = Math.min(i, window.innerHeight - t.bottom - 12);
				v = P.current === "inline" ? "inline" : P.current === "up" ? "up" : P.current === "down" ? "down" : a >= n + 8 ? "up" : o >= n + 8 ? "down" : r >= n + 8 ? "up" : i >= n + 8 ? "down" : "inline";
			}
			let y = 0;
			if (v !== "inline") {
				let t = e.getBoundingClientRect(), n = Math.max(u.left, l.left), r = Math.min(u.right, l.right), i;
				i = F.current === "start" ? t.left : F.current === "end" ? t.right - f : t.left + t.width / 2 - f / 2;
				let a = i + f;
				i < n ? y = n - i : a > r && (y = r - a);
			}
			return {
				w0: o,
				h0: s,
				w1: f,
				h1: p,
				r0: h,
				r1: _,
				maxW: d,
				shiftX: y,
				placement: v
			};
		})();
		if (A.current = o, o.placement === "inline" ? (e.style.minWidth = "", e.style.minHeight = "", e.removeAttribute("data-overlay"), t.removeAttribute("data-overlay")) : (e.style.minWidth = `${o.w0}px`, e.style.minHeight = `${o.h0}px`, e.setAttribute("data-overlay", o.placement), t.setAttribute("data-overlay", o.placement)), M.current === "reduced") {
			cancelAnimationFrame(k.current), k.current = 0, i.value = a, i.velocity = 0, g ? ie(o) : (A.current = null, ne(), v(!1));
			return;
		}
		if (t.removeAttribute("data-settled"), t.setAttribute("data-morphing", ""), e.setAttribute("data-morphing", ""), r && (r.style.width = `${o.w1}px`, r.style.visibility = ""), re(i.value, o, M.current), i.value === a && i.velocity === 0) {
			g ? ie(o) : (A.current = null, ne(), v(!1));
			return;
		}
		cancelAnimationFrame(k.current);
		let s = function(e) {
			let t = e?.closest("[data-expression]")?.getAttribute("data-expression") ?? (typeof document < "u" ? document.documentElement.getAttribute("data-expression") : null);
			return t === "essential" ? {
				open: {
					response: .28,
					dampingRatio: .96
				},
				close: {
					response: .24,
					dampingRatio: .98
				}
			} : t === "experimental" ? {
				open: {
					response: .46,
					dampingRatio: .68
				},
				close: {
					response: .34,
					dampingRatio: .84
				}
			} : {
				open: {
					response: .42,
					dampingRatio: .78
				},
				close: {
					response: .32,
					dampingRatio: .9
				}
			};
		}(e), c = a === 1 ? s.open : s.close, l = performance.now(), u = (e) => {
			let t = Math.max(.001, Math.min(.05, (e - l) / 1e3));
			l = e;
			let n = Math.max(.05, N.current.timeScale || 1), r = gt(i, c, t * n);
			re(i.value, o, M.current), r ? (k.current = 0, a === 1 && j.current ? ie(o) : a === 0 && !j.current && (i.value = 0, i.velocity = 0, A.current = null, ne(), v(!1))) : k.current = requestAnimationFrame(u);
		};
		return k.current = requestAnimationFrame(u), () => {
			cancelAnimationFrame(k.current);
		};
	}, [
		g,
		_,
		y,
		re,
		ne,
		ie
	]), e.useEffect(() => () => cancelAnimationFrame(k.current), []), /* @__PURE__ */ a("div", {
		ref: S,
		"data-open": g ? "true" : "false",
		"data-align": u,
		className: B(K.morphFabShell, f),
		children: /* @__PURE__ */ o("div", {
			ref: C,
			"data-open": g ? "true" : "false",
			"data-align": u,
			className: B(K.morphFabSurface, gh[n]),
			children: [/* @__PURE__ */ o("button", {
				ref: w,
				type: "button",
				"aria-expanded": g,
				"aria-controls": x,
				tabIndex: g ? -1 : 0,
				"aria-hidden": g || void 0,
				onClick: L,
				className: K.morphFabTrigger,
				children: [/* @__PURE__ */ a("span", {
					ref: T,
					className: K.morphFabIcon,
					"aria-hidden": "true",
					children: r ?? /* @__PURE__ */ a("svg", {
						viewBox: "0 0 20 20",
						width: "18",
						height: "18",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2.3",
						strokeLinecap: "round",
						children: /* @__PURE__ */ a("path", { d: "M10 4v12M4 10h12" })
					})
				}), /* @__PURE__ */ a("span", {
					className: K.morphFabLabel,
					children: t
				})]
			}), _ && /* @__PURE__ */ o("div", {
				ref: E,
				id: x,
				role: "region",
				"aria-label": t,
				"aria-hidden": !g || void 0,
				className: K.morphFabPanel,
				children: [/* @__PURE__ */ o("div", {
					className: K.morphFabPanelHead,
					children: [/* @__PURE__ */ a("span", {
						className: K.morphFabPanelTitle,
						children: t
					}), /* @__PURE__ */ a("button", {
						ref: D,
						type: "button",
						"aria-label": `Close ${t}`,
						tabIndex: g ? 0 : -1,
						onClick: te,
						className: K.morphFabClose,
						children: /* @__PURE__ */ a("svg", {
							viewBox: "0 0 16 16",
							width: "14",
							height: "14",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.3",
							strokeLinecap: "round",
							"aria-hidden": "true",
							children: /* @__PURE__ */ a("path", { d: "M4 4l8 8M12 4l-8 8" })
						})
					})]
				}), /* @__PURE__ */ a("div", {
					className: K.morphFabPanelBody,
					children: d(ee)
				})]
			})]
		})
	});
}
function gg({ value: t, onValueChange: n, min: r = 0, max: i = 100, segments: s = 24, unit: c = "", label: l = "Dial", activeColor: u = "var(--mx-palette-tangerine)", size: d = 224, className: f }) {
	let p = e.useRef(null), [m, h] = e.useState(!1), g = i > r ? Math.max(0, Math.min(1, (t - r) / (i - r))) : 0, _ = Math.round(g * s), v = (e, a) => {
		let o = p.current;
		if (!o) return;
		let s = o.getBoundingClientRect(), c = s.left + s.width / 2, l = s.top + s.height / 2, u = Math.atan2(a - l, e - c) * 180 / Math.PI;
		u < 0 && (u += 360);
		let d = u - 135;
		d < -45 && (d += 360);
		let f = Math.round(r + Math.max(0, Math.min(270, d)) / 270 * (i - r));
		f !== t && n(f);
	}, y = (e) => {
		e.button === 0 && (e.currentTarget.setPointerCapture(e.pointerId), h(!0), v(e.clientX, e.clientY));
	}, b = (e) => {
		m && v(e.clientX, e.clientY);
	}, x = (e) => {
		let a = Math.max(1, Math.round((i - r) / s));
		e.key === "ArrowRight" || e.key === "ArrowUp" ? (e.preventDefault(), n(Math.min(i, t + a))) : (e.key === "ArrowLeft" || e.key === "ArrowDown") && (e.preventDefault(), n(Math.max(r, t - a)));
	}, S = d / 2, C = S - 22;
	return /* @__PURE__ */ o("div", {
		ref: p,
		role: "slider",
		tabIndex: 0,
		"aria-label": l,
		"aria-valuemin": r,
		"aria-valuemax": i,
		"aria-valuenow": t,
		"aria-valuetext": `${t}${c}`,
		onPointerDown: y,
		onPointerMove: b,
		onPointerUp: () => h(!1),
		onPointerCancel: () => h(!1),
		onKeyDown: x,
		className: B(K.gaugeWrap, f),
		style: {
			width: d,
			height: d
		},
		children: [/* @__PURE__ */ a("svg", {
			viewBox: `0 0 ${d} ${d}`,
			width: d,
			height: d,
			"aria-hidden": "true",
			children: Array.from({ length: s }, (e, t) => {
				let n = 135 + t / Math.max(1, s - 1) * 270, r = t < _, i = t === Math.max(0, _ - 1) && _ > 0, o = i ? 26 : r ? 20 : 14, c = i ? 8 : 6;
				return /* @__PURE__ */ a("g", {
					transform: `translate(${S} ${S}) rotate(${n}) translate(${C - o / 2} 0)`,
					children: /* @__PURE__ */ a("rect", {
						x: -o / 2,
						y: -c / 2,
						width: o,
						height: c,
						rx: c / 2,
						fill: r ? u : "currentColor",
						opacity: r ? 1 : .16,
						style: { transition: "width 180ms ease-out, opacity 140ms ease-out" }
					})
				}, t);
			})
		}), /* @__PURE__ */ o("div", {
			className: K.gaugeCenter,
			children: [/* @__PURE__ */ o("div", {
				className: K.gaugeVal,
				children: [t, c]
			}), /* @__PURE__ */ a("div", {
				className: K.gaugeSub,
				children: l
			})]
		})]
	});
}
function _g({ items: t, defaultOpenId: n, className: r }) {
	let [i, s] = e.useState(n ?? t[0]?.id ?? null);
	return /* @__PURE__ */ a("div", {
		className: B(K.elasticAccList, r),
		children: t.map((e) => {
			let t = i === e.id;
			return /* @__PURE__ */ o("div", {
				"data-open": t ? "true" : "false",
				className: B(K.elasticAccItem, e.material && gh[e.material]),
				children: [/* @__PURE__ */ o("button", {
					type: "button",
					"aria-expanded": t,
					onClick: () => s(t ? null : e.id),
					className: K.elasticAccBtn,
					children: [/* @__PURE__ */ a("span", { children: e.title }), /* @__PURE__ */ a("span", {
						className: K.elasticAccPlus,
						"aria-hidden": "true",
						children: /* @__PURE__ */ a("svg", {
							viewBox: "0 0 16 16",
							width: "14",
							height: "14",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.4",
							strokeLinecap: "round",
							children: /* @__PURE__ */ a("path", { d: "M8 3v10M3 8h10" })
						})
					})]
				}), /* @__PURE__ */ a("div", {
					className: K.elasticAccBodyWrap,
					children: /* @__PURE__ */ a("div", {
						className: K.elasticAccBody,
						children: /* @__PURE__ */ a("div", {
							className: K.elasticAccBodyInner,
							children: e.content
						})
					})
				})]
			}, e.id);
		})
	});
}
function e_({ front: t, back: n, frontMaterial: r = "peach", backMaterial: i = "ink", peelLabel: s = "Peel ↗", closeLabel: c = "Close ↙", className: l }) {
	let [u, d] = e.useState(!1);
	return /* @__PURE__ */ o("div", {
		"data-peeled": u ? "true" : "false",
		className: B(K.peelCard, l),
		style: {
			"--_back-bg": i === "ink" ? "var(--mx-surface-ink-card, var(--mx-palette-ink))" : `var(--mx-palette-${i})`,
			"--_back-fg": i === "ink" ? "var(--mx-palette-milk)" : "var(--mx-palette-ink)"
		},
		children: [
			/* @__PURE__ */ a("div", {
				className: K.peelBack,
				"aria-hidden": !u,
				children: n
			}),
			/* @__PURE__ */ a("div", {
				className: B(K.peelFront, gh[r]),
				"aria-hidden": u,
				children: t
			}),
			/* @__PURE__ */ a("button", {
				type: "button",
				"aria-pressed": u,
				className: K.peelCornerBtn,
				onClick: () => d((e) => !e),
				children: u ? c : s
			})
		]
	});
}
function t_({ items: t, value: n, onValueChange: r, "aria-label": i = "Navigation", className: s }) {
	let [c, l] = e.useState(null);
	return /* @__PURE__ */ a("nav", {
		"aria-label": i,
		className: B(K.magDock, s),
		children: t.map((e) => {
			let t = e.id === n, i = c?.id === e.id ? c : null;
			return /* @__PURE__ */ o("button", {
				type: "button",
				"data-active": t ? "true" : void 0,
				"aria-current": t ? "page" : void 0,
				className: K.magDockItem,
				onPointerMove: (t) => {
					let n = t.currentTarget.getBoundingClientRect(), r = ((t.clientX - n.left) / n.width - .5) * 10, i = ((t.clientY - n.top) / n.height - .5) * 8;
					l({
						id: e.id,
						x: r,
						y: i
					});
				},
				onPointerLeave: () => l(null),
				onClick: () => r(e.id),
				style: i ? { transform: `translate3d(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px, 0) scale(1.04)` } : void 0,
				children: [e.icon, /* @__PURE__ */ a("span", { children: e.label })]
			}, e.id);
		})
	});
}
var n_ = {
	text: "_text_1uxus_3",
	heading: "_heading_1uxus_58",
	link: "_link_1uxus_77",
	icon: "_icon_1uxus_113",
	visuallyHidden: "_visuallyHidden_1uxus_131",
	divider: "_divider_1uxus_145",
	statusWrap: "_statusWrap_1uxus_183",
	statusDot: "_statusDot_1uxus_191",
	tag: "_tag_1uxus_209",
	tagRemove: "_tagRemove_1uxus_234",
	spinner: "_spinner_1uxus_255",
	mxSpin: "_mxSpin_1uxus_348",
	circular: "_circular_1uxus_281",
	circularTrack: "_circularTrack_1uxus_294",
	circularBar: "_circularBar_1uxus_299",
	circularLabel: "_circularLabel_1uxus_313",
	avatarGroup: "_avatarGroup_1uxus_322",
	avatarOverflow: "_avatarOverflow_1uxus_335"
};
// src/primitives/Primitives.tsx
function r_({ as: e = "p", variant: t = "body", size: n, weight: r, tone: i, truncate: o, className: s, ...c }) {
	return /* @__PURE__ */ a(e, {
		...c,
		"data-variant": t,
		"data-size": n,
		"data-weight": r,
		"data-tone": i,
		"data-truncate": o ? "" : void 0,
		className: B(n_.text, s)
	});
}
function i_({ level: e = 2, size: t, className: n, ...r }) {
	let i = `h${e}`, o = t ?? (e === 1 ? "display" : e === 2 ? "heading" : e === 3 ? "title" : "md");
	return /* @__PURE__ */ a(i, {
		...r,
		"data-size": o,
		className: B(n_.heading, n)
	});
}
var a_ = e.forwardRef(function({ variant: e = "default", underline: t = "hover", external: n, className: r, target: i, rel: o, ...s }, c) {
	return /* @__PURE__ */ a("a", {
		ref: c,
		...s,
		target: n ? i ?? "_blank" : i,
		rel: n ? o ?? "noopener noreferrer" : o,
		"data-variant": e,
		"data-underline": t,
		className: B(n_.link, r)
	});
});
function o_({ size: e = "md", label: t, className: n, children: r, ...i }) {
	return /* @__PURE__ */ a("span", {
		...i,
		"data-size": e,
		role: t ? "img" : void 0,
		"aria-label": t,
		"aria-hidden": !t || void 0,
		className: B(n_.icon, n),
		children: r
	});
}
function s_({ className: e, ...t }) {
	return /* @__PURE__ */ a("span", {
		...t,
		className: B(n_.visuallyHidden, e)
	});
}
function c_({ orientation: e = "horizontal", label: t, inset: n, className: r, ...i }) {
	return /* @__PURE__ */ a("div", {
		...i,
		role: "separator",
		"aria-orientation": e,
		"data-orientation": e,
		"data-labeled": t ? "" : void 0,
		"data-inset": n ? "" : void 0,
		className: B(n_.divider, r),
		children: t
	});
}
function l_({ tone: e = "success", label: t, className: n, ...r }) {
	return t ? /* @__PURE__ */ o("span", {
		...r,
		className: B(n_.statusWrap, n),
		children: [/* @__PURE__ */ a("span", {
			"data-tone": e,
			className: n_.statusDot,
			"aria-hidden": "true"
		}), /* @__PURE__ */ a("span", { children: t })]
	}) : /* @__PURE__ */ a("span", {
		...r,
		"data-tone": e,
		className: B(n_.statusDot, n)
	});
}
function u_({ tone: e = "neutral", size: t = "md", icon: n, onRemove: r, removeLabel: i = "Remove tag", className: s, children: c, ...l }) {
	return /* @__PURE__ */ o("span", {
		...l,
		"data-tone": e,
		"data-size": t,
		className: B(n_.tag, s),
		children: [
			n,
			/* @__PURE__ */ a("span", { children: c }),
			r && /* @__PURE__ */ a("button", {
				type: "button",
				onClick: r,
				"aria-label": i,
				className: n_.tagRemove,
				children: /* @__PURE__ */ a("svg", {
					viewBox: "0 0 12 12",
					width: "10",
					height: "10",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.8",
					strokeLinecap: "round",
					"aria-hidden": "true",
					children: /* @__PURE__ */ a("path", { d: "M3 3l6 6M9 3l-6 6" })
				})
			})
		]
	});
}
function d_({ size: e = "md", tone: t = "default", label: n = "Loading", className: r, ...i }) {
	return /* @__PURE__ */ a("span", {
		...i,
		role: "status",
		"aria-label": n,
		"data-size": e,
		"data-tone": t,
		className: B(n_.spinner, r)
	});
}
function f_({ value: e, size: t = 44, thickness: n = 4, tone: r = "accent", showValue: i = !1, label: s = "Progress", className: c, ...l }) {
	let u = e === void 0, d = u ? 28 : Math.max(0, Math.min(100, e)), f = (t - n) / 2, p = 2 * Math.PI * f, m = p * (1 - d / 100);
	return /* @__PURE__ */ o("div", {
		...l,
		role: "progressbar",
		"aria-label": s,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": u ? void 0 : Math.round(d),
		"data-tone": r,
		className: B(n_.circular, c),
		style: {
			width: t,
			height: t,
			...l.style
		},
		children: [/* @__PURE__ */ o("svg", {
			width: t,
			height: t,
			viewBox: `0 0 ${t} ${t}`,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ a("circle", {
				cx: t / 2,
				cy: t / 2,
				r: f,
				strokeWidth: n,
				className: n_.circularTrack
			}), /* @__PURE__ */ a("circle", {
				cx: t / 2,
				cy: t / 2,
				r: f,
				strokeWidth: n,
				strokeDasharray: p,
				strokeDashoffset: m,
				transform: `rotate(-90 ${t / 2} ${t / 2})`,
				"data-indeterminate": u ? "" : void 0,
				className: n_.circularBar
			})]
		}), i && !u && /* @__PURE__ */ o("span", {
			className: n_.circularLabel,
			children: [Math.round(d), "%"]
		})]
	});
}
function p_({ max: t, className: n, children: r, ...i }) {
	let a = e.Children.toArray(r), s = t !== void 0 && a.length > t ? a.slice(0, t) : a, c = t !== void 0 && a.length > t ? a.length - t : 0;
	return /* @__PURE__ */ o("div", {
		...i,
		role: "group",
		className: B(n_.avatarGroup, n),
		children: [s, c > 0 && /* @__PURE__ */ o("span", {
			className: n_.avatarOverflow,
			"aria-label": `${c} more`,
			children: ["+", c]
		})]
	});
}
var m_ = {
	mark: "_mark_1g8ja_2",
	animated: "_animated_1g8ja_8",
	dropMain: "_dropMain_1g8ja_12",
	mxMercuryBreath: "_mxMercuryBreath_1g8ja_45",
	dropSatellite: "_dropSatellite_1g8ja_19",
	mxMercuryDrift: "_mxMercuryDrift_1g8ja_45"
}, h_ = "M 15.35 14.45 C 15.24 11.35 16.16 10.66 17.92 10.26 A 3.50 3.50 0 1 0 13.74 6.08 C 13.34 7.84 12.65 8.76 9.55 8.65 A 6.00 6.00 0 1 0 15.35 14.45 Z";
function g_({ size: e = 20, animated: t = !1, label: n, className: r, ...s }) {
	return /* @__PURE__ */ a("svg", {
		...s,
		viewBox: "0 0 24 24",
		width: e,
		height: e,
		fill: "currentColor",
		role: n ? "img" : void 0,
		"aria-label": n,
		"aria-hidden": !n || void 0,
		className: B(m_.mark, t && m_.animated, r),
		children: t ? /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("circle", {
			className: m_.dropMain,
			cx: "9.6",
			cy: "14.4",
			r: "5.6"
		}), /* @__PURE__ */ a("circle", {
			className: m_.dropSatellite,
			cx: "16.6",
			cy: "7.4",
			r: "3.4"
		})] }) : /* @__PURE__ */ a("path", { d: h_ })
	});
}
var __ = {
	surface: "_surface_wde2e_2",
	card: "_card_wde2e_127",
	cardHeader: "_cardHeader_wde2e_133",
	cardTitle: "_cardTitle_wde2e_141",
	cardDescription: "_cardDescription_wde2e_151",
	cardBody: "_cardBody_wde2e_159",
	cardFooter: "_cardFooter_wde2e_166",
	stack: "_stack_wde2e_175",
	grid: "_grid_wde2e_179",
	container: "_container_wde2e_183",
	aspectRatio: "_aspectRatio_wde2e_194"
};
// src/layout/Layout.tsx
function e1({ as: e = "div", tone: t = "surface", elevation: n = 1, radius: r = "lg", padding: i, interactive: o, expression: s, className: c, style: l, ...u }) {
	return /* @__PURE__ */ a(e, {
		...u,
		"data-tone": t,
		"data-elevation": n,
		"data-radius": r,
		"data-interactive": o ? "" : void 0,
		"data-expression": s,
		className: B(__.surface, (t === "ink" || t === "float") && "mx-ink", c),
		style: i === void 0 ? l : {
			padding: i,
			...l
		}
	});
}
function t1({ tone: t = "subtle", elevation: n = 1, radius: r = "xl", silhouette: i = "soft", interactive: o, dismissible: s = !1, onDismiss: c, stackable: l = !1, expression: u, className: d, style: f, onPointerDown: p, onPointerMove: m, onPointerUp: h, onPointerCancel: g, ref: _, ...v }) {
	let y = z(), b = e.useRef(null), x = en(_, b);
	ur(o ? b : { current: null }, {
		maxTilt: 3.5,
		maxShift: 2,
		expression: u
	});
	let [S, C] = e.useState(0), [w, T] = e.useState(!1), [E, D] = e.useState(!1), O = e.useRef({
		active: !1,
		startX: 0,
		velocity: ir(.7)
	}), k = (e) => {
		if (p?.(e), s && e.button === 0) {
			O.current.active = !0, O.current.startX = e.clientX, O.current.velocity.reset(e.clientX, e.timeStamp), T(!0);
			try {
				e.currentTarget.setPointerCapture(e.pointerId);
			} catch {}
		}
	}, A = (e) => {
		if (m?.(e), !O.current.active) return;
		let t = e.clientX - O.current.startX;
		O.current.velocity.push(e.clientX, e.timeStamp), C(_t(t, 260, .72));
	}, j = (e) => {
		if (!O.current.active) return;
		O.current.active = !1, T(!1);
		let t = O.current.velocity.getVelocity();
		e && (Math.abs(S) > 100 || Math.abs(t) > 650) ? (C((S >= 0 ? 1 : -1) * 420), D(!0), window.setTimeout(() => c?.(), y === "reduced" ? 40 : 260)) : C(0);
	}, M = s ? {
		transform: `translate3d(${S.toFixed(1)}px, 0, 0) rotate(${(S * .035).toFixed(2)}deg)`,
		opacity: E ? 0 : Math.max(.35, 1 - Math.abs(S) / 380),
		transition: w ? "none" : "transform 420ms var(--mx-ease-bouncy), opacity 240ms ease-out",
		cursor: w ? "grabbing" : "grab",
		touchAction: "pan-y",
		...f
	} : f;
	return /* @__PURE__ */ a("div", {
		ref: x,
		...v,
		"data-tone": t,
		"data-elevation": n,
		"data-radius": r,
		"data-silhouette": i,
		"data-interactive": o ? "" : void 0,
		"data-stackable": l ? "" : void 0,
		"data-expression": u,
		onPointerDown: k,
		onPointerMove: A,
		onPointerUp: (e) => {
			h?.(e), j(!0);
		},
		onPointerCancel: (e) => {
			g?.(e), j(!1);
		},
		className: B(__.surface, (t === "ink" || t === "float") && "mx-ink", __.card, d),
		style: M
	});
}
var n1 = Object.assign(t1, {
	Root: t1,
	Header: function({ className: e, ...t }) {
		return /* @__PURE__ */ a("div", {
			...t,
			className: B(__.cardHeader, e)
		});
	},
	Title: function({ className: e, ...t }) {
		return /* @__PURE__ */ a("h3", {
			...t,
			className: B(__.cardTitle, e)
		});
	},
	Description: function({ className: e, ...t }) {
		return /* @__PURE__ */ a("p", {
			...t,
			className: B(__.cardDescription, e)
		});
	},
	Body: function({ className: e, ...t }) {
		return /* @__PURE__ */ a("div", {
			...t,
			className: B(__.cardBody, e)
		});
	},
	Footer: function({ className: e, ...t }) {
		return /* @__PURE__ */ a("div", {
			...t,
			className: B(__.cardFooter, e)
		});
	}
});
function r1({ direction: e = "column", gap: t = "var(--mx-space-3)", align: n, justify: r, wrap: i, className: o, style: s, ...c }) {
	return /* @__PURE__ */ a("div", {
		...c,
		className: B(__.stack, o),
		style: {
			flexDirection: e,
			gap: t,
			alignItems: n,
			justifyContent: r,
			flexWrap: i,
			...s
		}
	});
}
function i1({ columns: e, minColumnWidth: t, gap: n = "var(--mx-space-4)", align: r, className: i, style: o, ...s }) {
	let c = t ? `repeat(auto-fit, minmax(min(${t}, 100%), 1fr))` : typeof e == "number" ? `repeat(${e}, minmax(0, 1fr))` : e;
	return /* @__PURE__ */ a("div", {
		...s,
		className: B(__.grid, i),
		style: {
			gridTemplateColumns: c,
			gap: n,
			alignItems: r,
			...o
		}
	});
}
function a1({ size: e = "lg", padding: t = "0 var(--mx-space-4)", className: n, style: r, ...i }) {
	return /* @__PURE__ */ a("div", {
		...i,
		"data-size": e,
		className: B(__.container, n),
		style: {
			padding: t,
			...r
		}
	});
}
function o1({ ratio: e = 16 / 9, radius: t = "md", className: n, style: r, children: i, ...o }) {
	return /* @__PURE__ */ a("div", {
		...o,
		className: B(__.aspectRatio, n),
		style: {
			aspectRatio: String(e),
			borderRadius: `var(--mx-radius-${t})`,
			...r
		},
		children: i
	});
}
var q = {
	formField: "_formField_17ckn_2",
	fieldHeader: "_fieldHeader_17ckn_8",
	fieldLabel: "_fieldLabel_17ckn_15",
	required: "_required_17ckn_21",
	fieldHelper: "_fieldHelper_17ckn_26",
	validation: "_validation_17ckn_32",
	inputShell: "_inputShell_17ckn_46",
	rawInput: "_rawInput_17ckn_91",
	addon: "_addon_17ckn_109",
	clearBtn: "_clearBtn_17ckn_117",
	kbdHint: "_kbdHint_17ckn_143",
	inputGroup: "_inputGroup_17ckn_156",
	inputGroupAddon: "_inputGroupAddon_17ckn_195",
	inputGroupField: "_inputGroupField_17ckn_215",
	pinRow: "_pinRow_17ckn_233",
	pinCell: "_pinCell_17ckn_238",
	checkGroup: "_checkGroup_17ckn_272",
	checkOption: "_checkOption_17ckn_284",
	toggle: "_toggle_17ckn_296",
	toggleGroup: "_toggleGroup_17ckn_347",
	rangeWrap: "_rangeWrap_17ckn_358",
	rangeReadout: "_rangeReadout_17ckn_364",
	editableBtn: "_editableBtn_17ckn_373",
	editableInput: "_editableInput_17ckn_401"
};
// src/forms-advanced/FormFields.tsx
function s1({ tone: e = "danger", className: t, children: n, ...r }) {
	return n ? /* @__PURE__ */ a("p", {
		...r,
		role: e === "danger" ? "alert" : "status",
		"data-tone": e,
		className: B(q.validation, t),
		children: n
	}) : null;
}
function c1({ label: e, htmlFor: t, required: n, helperText: r, error: i, action: s, className: c, children: l, ...u }) {
	return /* @__PURE__ */ o("div", {
		...u,
		className: B(q.formField, c),
		children: [
			(e || s) && /* @__PURE__ */ o("div", {
				className: q.fieldHeader,
				children: [e && /* @__PURE__ */ o("label", {
					htmlFor: t,
					className: q.fieldLabel,
					children: [e, n && /* @__PURE__ */ a("span", {
						className: q.required,
						"aria-hidden": "true",
						children: "*"
					})]
				}), s]
			}),
			l,
			i ? /* @__PURE__ */ a(s1, {
				tone: "danger",
				children: i
			}) : r ? /* @__PURE__ */ a("p", {
				className: q.fieldHelper,
				children: r
			}) : null
		]
	});
}
var l1 = e.forwardRef(function({ id: t, label: n, helperText: r, error: i, prefix: s, suffix: c, clearable: l, onClear: u, size: d = "md", pill: f = !1, disabled: p, required: m, value: h, defaultValue: g, onChange: _, className: v, ...y }, b) {
	let x = e.useId(), S = t ?? x, C = h !== void 0, [w, T] = e.useState(String(g ?? "")), E = C ? String(h ?? "") : w, D = (e) => {
		C || T(e.target.value), _?.(e);
	}, O = () => {
		C || T(""), u?.();
	}, k = /* @__PURE__ */ o("div", {
		className: B(q.inputShell, v),
		"data-invalid": i ? "" : void 0,
		"data-disabled": p ? "" : void 0,
		"data-size": d,
		"data-pill": f ? "" : void 0,
		children: [
			s && /* @__PURE__ */ a("span", {
				className: q.addon,
				children: s
			}),
			/* @__PURE__ */ a("input", {
				ref: b,
				id: S,
				disabled: p,
				required: m,
				"aria-invalid": i ? !0 : void 0,
				value: C ? h : w,
				onChange: D,
				...y,
				className: q.rawInput
			}),
			l && E.length > 0 && !p && /* @__PURE__ */ a("button", {
				type: "button",
				onClick: O,
				"aria-label": "Clear input",
				className: q.clearBtn,
				children: /* @__PURE__ */ a("svg", {
					viewBox: "0 0 12 12",
					width: "10",
					height: "10",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.8",
					strokeLinecap: "round",
					"aria-hidden": "true",
					children: /* @__PURE__ */ a("path", { d: "M3 3l6 6M9 3l-6 6" })
				})
			}),
			c && /* @__PURE__ */ a("span", {
				className: q.addon,
				children: c
			})
		]
	});
	return !n && !r && !i ? k : /* @__PURE__ */ a(c1, {
		label: n,
		htmlFor: S,
		required: m,
		helperText: r,
		error: i,
		children: k
	});
}), u1 = e.forwardRef(function({ shortcut: t, onSearch: n, value: r, defaultValue: i, onChange: s, onClear: c, onKeyDown: l, pill: u = !0, ...d }, f) {
	let p = r !== void 0, [m, h] = e.useState(String(i ?? "")), g = p ? String(r ?? "") : m, _ = () => {
		p || h(""), c?.(), n?.("");
	};
	return /* @__PURE__ */ a(l1, {
		ref: f,
		type: "search",
		pill: u,
		clearable: !0,
		value: p ? r : m,
		onChange: (e) => {
			p || h(e.target.value), s?.(e), n?.(e.target.value);
		},
		onClear: _,
		onKeyDown: (e) => {
			l?.(e), e.key === "Escape" && g && (e.preventDefault(), _());
		},
		prefix: /* @__PURE__ */ o("svg", {
			viewBox: "0 0 20 20",
			width: "16",
			height: "16",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ a("circle", {
				cx: "9",
				cy: "9",
				r: "5.5"
			}), /* @__PURE__ */ a("path", { d: "M13.5 13.5L17 17" })]
		}),
		suffix: t && !g ? /* @__PURE__ */ a("kbd", {
			className: q.kbdHint,
			children: t
		}) : void 0,
		...d
	});
}), d1 = e.forwardRef(function({ leading: e, trailing: t, wrapperClassName: n, className: r, ...i }, s) {
	return /* @__PURE__ */ o("div", {
		className: B(q.inputGroup, n),
		children: [
			e && /* @__PURE__ */ a("span", {
				className: q.inputGroupAddon,
				children: e
			}),
			/* @__PURE__ */ a("input", {
				ref: s,
				...i,
				className: B(q.inputGroupField, r)
			}),
			t && /* @__PURE__ */ a("span", {
				className: q.inputGroupAddon,
				children: t
			})
		]
	});
});
function f1({ length: t = 4, value: n, defaultValue: r = "", onValueChange: i, onComplete: o, mask: s = !0, disabled: c = !1, "aria-label": l = "PIN code", className: u }) {
	let d = n !== void 0, [f, p] = e.useState(r.slice(0, t)), m = (d ? n : f).slice(0, t), h = e.useRef([]), g = (e) => {
		let n = e.replace(/\D/g, "").slice(0, t);
		d || p(n), i?.(n), n.length === t && o?.(n);
	};
	return /* @__PURE__ */ a("div", {
		role: "group",
		"aria-label": l,
		className: B(q.pinRow, u),
		children: Array.from({ length: t }, (e, n) => /* @__PURE__ */ a("input", {
			ref: (e) => {
				h.current[n] = e;
			},
			type: s ? "password" : "text",
			inputMode: "numeric",
			autoComplete: "one-time-code",
			maxLength: 1,
			disabled: c,
			"aria-label": `Digit ${n + 1} of ${t}`,
			value: m[n] ?? "",
			className: q.pinCell,
			onChange: (e) => {
				let r = e.target.value.replace(/\D/g, "").slice(-1), i = Array.from({ length: t }, (e, t) => m[t] ?? "");
				i[n] = r, g(i.join("")), r && n < t - 1 && h.current[n + 1]?.focus();
			},
			onKeyDown: (e) => {
				e.key === "Backspace" && !m[n] && n > 0 || e.key === "ArrowLeft" && n > 0 ? h.current[n - 1]?.focus() : e.key === "ArrowRight" && n < t - 1 && h.current[n + 1]?.focus();
			},
			onPaste: (e) => {
				let n = e.clipboardData.getData("text").replace(/\D/g, "");
				n && (e.preventDefault(), g(n), h.current[Math.min(n.length, t - 1)]?.focus());
			}
		}, n))
	});
}
function p1({ options: t, value: n, defaultValue: r = [], onValueChange: i, orientation: s = "vertical", "aria-label": c, className: l }) {
	let u = n !== void 0, [d, f] = e.useState(r), p = u ? n : d, m = (e, t) => {
		let n = t ? [...p, e] : p.filter((t) => t !== e);
		u || f(n), i?.(n);
	};
	return /* @__PURE__ */ a("div", {
		role: "group",
		"aria-label": c,
		"data-orientation": s,
		className: B(q.checkGroup, l),
		children: t.map((e) => /* @__PURE__ */ o("label", {
			className: q.checkOption,
			children: [/* @__PURE__ */ a(hl, {
				checked: p.includes(e.value),
				disabled: e.disabled,
				onCheckedChange: (t) => m(e.value, !!t)
			}), /* @__PURE__ */ a("span", { children: e.label })]
		}, e.value))
	});
}
var m1 = e.forwardRef(function({ pressed: t, defaultPressed: n = !1, onPressedChange: r, onClick: i, className: o, ...s }, c) {
	let l = t !== void 0, [u, d] = e.useState(n), f = l ? t : u;
	return /* @__PURE__ */ a("button", {
		ref: c,
		type: "button",
		"aria-pressed": f,
		...s,
		className: B(q.toggle, o),
		onClick: (e) => {
			if (i?.(e), e.defaultPrevented) return;
			let t = !f;
			l || d(t), r?.(t);
		}
	});
});
function h1({ items: t, multiple: n = !1, value: r, defaultValue: i = [], onValueChange: o, "aria-label": s, className: c }) {
	let l = r !== void 0, [u, d] = e.useState(i), f = l ? r : u, p = (e) => {
		let t = f.includes(e), r = n ? t ? f.filter((t) => t !== e) : [...f, e] : t ? [] : [e];
		l || d(r), o?.(r);
	};
	return /* @__PURE__ */ a("div", {
		role: "group",
		"aria-label": s,
		className: B(q.toggleGroup, c),
		children: t.map((e) => /* @__PURE__ */ a(m1, {
			pressed: f.includes(e.value),
			disabled: e.disabled,
			"aria-label": e["aria-label"],
			onPressedChange: () => p(e.value),
			children: e.label
		}, e.value))
	});
}
function g1({ value: t, defaultValue: n = [20, 80], onValueChange: r, min: i = 0, max: s = 100, step: c = 1, formatValue: l = (e) => String(e), label: u, className: d }) {
	let f = t !== void 0, [p, m] = e.useState(n), h = f ? t : p;
	return /* @__PURE__ */ o("div", {
		className: B(q.rangeWrap, d),
		children: [/* @__PURE__ */ o("div", {
			className: q.rangeReadout,
			children: [/* @__PURE__ */ a("span", { children: u ?? "Range" }), /* @__PURE__ */ o("span", { children: [
				l(h[0]),
				" – ",
				l(h[1])
			] })]
		}), /* @__PURE__ */ a(tu, {
			min: i,
			max: s,
			step: c,
			value: h,
			onValueChange: (e) => {
				let t = Array.isArray(e) ? [e[0], e[1]] : h;
				f || m(t), r?.(t);
			}
		})]
	});
}
function _1({ value: t, defaultValue: n = "", onValueChange: r, placeholder: i = "Click to edit…", "aria-label": s = "Editable text", className: c }) {
	let l = t !== void 0, [u, d] = e.useState(n), f = l ? t : u, [p, m] = e.useState(!1), [h, g] = e.useState(f), _ = e.useRef(null);
	e.useEffect(() => {
		p && (g(f), requestAnimationFrame(() => _.current?.select()));
	}, [p, f]);
	let v = () => {
		m(!1);
		let e = h.trim();
		l || d(e), r?.(e);
	};
	return p ? /* @__PURE__ */ a("input", {
		ref: _,
		type: "text",
		"aria-label": s,
		value: h,
		onChange: (e) => g(e.target.value),
		onBlur: v,
		onKeyDown: (e) => {
			e.key === "Enter" && v(), e.key === "Escape" && (g(f), m(!1));
		},
		className: B(q.editableInput, c)
	}) : /* @__PURE__ */ o("button", {
		type: "button",
		onClick: () => m(!0),
		className: B(q.editableBtn, c),
		"aria-label": `${s}: ${f || i}. Click to edit.`,
		children: [/* @__PURE__ */ a("span", { children: f || i }), /* @__PURE__ */ a("svg", {
			viewBox: "0 0 16 16",
			width: "13",
			height: "13",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			style: { opacity: .45 },
			"aria-hidden": "true",
			children: /* @__PURE__ */ a("path", { d: "M11.3 2.7a1.5 1.5 0 0 1 2.1 2.1L5.8 12.4 2.5 13.5l1.1-3.3 7.7-7.5z" })
		})]
	});
}
var J = {
	tagBox: "_tagBox_and5q_3",
	tagInlineInput: "_tagInlineInput_and5q_29",
	dropdownList: "_dropdownList_and5q_43",
	dropdownOption: "_dropdownOption_and5q_51",
	rating: "_rating_and5q_81",
	starBtn: "_starBtn_and5q_87",
	colorPicker: "_colorPicker_and5q_132",
	colorPreviewRow: "_colorPreviewRow_and5q_139",
	colorWell: "_colorWell_and5q_145",
	hexInput: "_hexInput_and5q_153",
	hueTrack: "_hueTrack_and5q_174",
	swatchGrid: "_swatchGrid_and5q_194",
	swatchBtn: "_swatchBtn_and5q_200",
	calendar: "_calendar_and5q_219",
	calHeader: "_calHeader_and5q_227",
	calMonth: "_calMonth_and5q_234",
	calNavBtn: "_calNavBtn_and5q_241",
	calGrid: "_calGrid_and5q_259",
	calWeekday: "_calWeekday_and5q_265",
	calDay: "_calDay_and5q_273",
	pickerTrigger: "_pickerTrigger_and5q_336",
	timeGrid: "_timeGrid_and5q_366",
	timeCol: "_timeCol_and5q_373",
	dropzone: "_dropzone_and5q_383",
	fileList: "_fileList_and5q_422",
	fileRow: "_fileRow_and5q_429",
	fileSize: "_fileSize_and5q_441"
};
// src/forms-advanced/Pickers.tsx
function e0({ value: t, defaultValue: n = [], onValueChange: r, placeholder: i = "Add tag and press Enter…", maxTags: s, disabled: c, "aria-label": l = "Tags", className: u }) {
	let d = t !== void 0, [f, p] = e.useState(n), m = d ? t : f, [h, g] = e.useState(""), _ = e.useRef(null), v = (e) => {
		d || p(e), r?.(e);
	}, y = (e) => {
		let t = e.trim();
		t && (m.includes(t) ? g("") : s !== void 0 && m.length >= s || (v([...m, t]), g("")));
	};
	return /* @__PURE__ */ o("div", {
		className: B(J.tagBox, u),
		onClick: () => _.current?.focus(),
		children: [m.map((e) => /* @__PURE__ */ a(u_, {
			tone: "accent",
			onRemove: c ? void 0 : () => v(m.filter((t) => t !== e)),
			removeLabel: `Remove ${e}`,
			children: e
		}, e)), /* @__PURE__ */ a("input", {
			ref: _,
			type: "text",
			disabled: c,
			"aria-label": l,
			value: h,
			placeholder: m.length === 0 ? i : "",
			onChange: (e) => g(e.target.value),
			onKeyDown: (e) => {
				e.key === "Enter" || e.key === "," ? (e.preventDefault(), y(h)) : e.key === "Backspace" && !h && m.length > 0 && v(m.slice(0, -1));
			},
			onBlur: () => y(h),
			className: J.tagInlineInput
		})]
	});
}
function t0({ options: t, value: n, defaultValue: r = [], onValueChange: i, placeholder: s = "Select items…", "aria-label": c = "Multi-select", className: l }) {
	let u = n !== void 0, [d, f] = e.useState(r), p = u ? n : d, [m, h] = e.useState(""), g = t.filter((e) => e.label.toLowerCase().includes(m.toLowerCase())), _ = (e) => {
		let t = p.includes(e) ? p.filter((t) => t !== e) : [...p, e];
		u || f(t), i?.(t);
	};
	return /* @__PURE__ */ o(U.Root, { children: [/* @__PURE__ */ a(U.Trigger, { render: /* @__PURE__ */ o("button", {
		type: "button",
		"aria-label": c,
		className: B(J.pickerTrigger, l),
		style: {
			width: "100%",
			borderRadius: "var(--mx-radius-md)",
			padding: "6px 12px",
			flexWrap: "wrap"
		},
		children: [/* @__PURE__ */ a("span", {
			style: {
				display: "flex",
				flexWrap: "wrap",
				gap: 5,
				alignItems: "center"
			},
			children: p.length === 0 ? /* @__PURE__ */ a("span", {
				style: { color: "var(--mx-color-text-subtle)" },
				children: s
			}) : p.map((e) => {
				let n = t.find((t) => t.value === e);
				return /* @__PURE__ */ a(u_, {
					size: "sm",
					tone: "accent",
					children: n?.label ?? e
				}, e);
			})
		}), /* @__PURE__ */ a("svg", {
			viewBox: "0 0 16 16",
			width: "15",
			height: "15",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": "true",
			children: /* @__PURE__ */ a("path", { d: "M4 6l4 4 4-4" })
		})]
	}) }), /* @__PURE__ */ a(U.Portal, { children: /* @__PURE__ */ a(U.Positioner, {
		sideOffset: 10,
		align: "start",
		children: /* @__PURE__ */ o(U.Popup, {
			style: { width: 260 },
			children: [/* @__PURE__ */ a("input", {
				type: "search",
				value: m,
				onChange: (e) => h(e.target.value),
				placeholder: "Filter options…",
				"aria-label": "Filter options",
				className: J.hexInput,
				style: {
					width: "100%",
					fontFamily: "var(--mx-font-sans)",
					marginBottom: 8
				}
			}), /* @__PURE__ */ o("div", {
				className: J.dropdownList,
				role: "listbox",
				"aria-multiselectable": "true",
				children: [g.map((e) => {
					let t = p.includes(e.value);
					return /* @__PURE__ */ o("button", {
						type: "button",
						role: "option",
						"aria-selected": t,
						"data-selected": t ? "" : void 0,
						onClick: () => _(e.value),
						className: J.dropdownOption,
						children: [/* @__PURE__ */ a("span", { children: e.label }), t && /* @__PURE__ */ a("svg", {
							viewBox: "0 0 16 16",
							width: "15",
							height: "15",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							"aria-hidden": "true",
							children: /* @__PURE__ */ a("path", { d: "M3.5 8.5l3 3 6-6.5" })
						})]
					}, e.value);
				}), g.length === 0 && /* @__PURE__ */ a("span", {
					style: {
						padding: 10,
						fontSize: 13,
						color: "var(--mx-color-text-subtle)"
					},
					children: "No matches"
				})]
			})]
		})
	}) })] });
}
function n0({ options: t, value: n, defaultValue: r = "", onValueChange: i, placeholder: s = "Type to search…", "aria-label": c = "Autocomplete", className: l }) {
	let u = n !== void 0, [d, f] = e.useState(r), p = u ? n : d, [m, h] = e.useState(!1), [g, _] = e.useState(0), v = e.useId(), y = t.filter((e) => e.toLowerCase().includes(p.toLowerCase())).slice(0, 8), b = (e) => {
		u || f(e), i?.(e);
	};
	return /* @__PURE__ */ o("div", {
		style: { position: "relative" },
		className: l,
		children: [/* @__PURE__ */ a("input", {
			type: "text",
			role: "combobox",
			"aria-expanded": m && y.length > 0,
			"aria-controls": v,
			"aria-autocomplete": "list",
			"aria-label": c,
			placeholder: s,
			value: p,
			className: J.hexInput,
			style: {
				width: "100%",
				height: "var(--mx-size-control)",
				borderRadius: "var(--mx-radius-md)",
				fontFamily: "var(--mx-font-sans)",
				padding: "0 14px"
			},
			onFocus: () => h(!0),
			onBlur: () => setTimeout(() => h(!1), 140),
			onChange: (e) => {
				b(e.target.value), h(!0), _(0);
			},
			onKeyDown: (e) => {
				e.key === "ArrowDown" ? (e.preventDefault(), h(!0), _((e) => Math.min(y.length - 1, e + 1))) : e.key === "ArrowUp" ? (e.preventDefault(), _((e) => Math.max(0, e - 1))) : e.key === "Enter" && m && y[g] ? (e.preventDefault(), b(y[g]), h(!1)) : e.key === "Escape" && h(!1);
			}
		}), m && y.length > 0 && /* @__PURE__ */ a("div", {
			id: v,
			role: "listbox",
			style: {
				position: "absolute",
				top: "calc(100% + 6px)",
				left: 0,
				right: 0,
				zIndex: "var(--mx-z-popover)",
				padding: 6,
				borderRadius: "var(--mx-radius-md)",
				background: "var(--mx-color-surface)",
				boxShadow: "var(--mx-elevation-3)"
			},
			children: y.map((e, t) => /* @__PURE__ */ a("button", {
				type: "button",
				role: "option",
				"aria-selected": e === p,
				"data-highlighted": t === g ? "" : void 0,
				"data-selected": e === p ? "" : void 0,
				onMouseDown: (t) => {
					t.preventDefault(), b(e), h(!1);
				},
				className: J.dropdownOption,
				children: e
			}, e))
		})]
	});
}
function r0({ value: t, defaultValue: n = 0, onValueChange: r, max: i = 5, readOnly: o = !1, "aria-label": s = "Rating", className: c }) {
	let l = t !== void 0, [u, d] = e.useState(n), f = l ? t : u, [p, m] = e.useState(null), h = p ?? f, g = (e) => {
		o || (l || d(e), r?.(e));
	};
	return /* @__PURE__ */ a("div", {
		role: "radiogroup",
		"aria-label": s,
		className: B(J.rating, c),
		onPointerLeave: () => m(null),
		children: Array.from({ length: i }, (e, t) => {
			let n = t + 1, r = n <= h;
			return /* @__PURE__ */ a("button", {
				type: "button",
				role: "radio",
				"aria-checked": n === f,
				"aria-label": `${n} out of ${i} stars`,
				disabled: o,
				"data-filled": r ? "" : void 0,
				className: J.starBtn,
				onPointerEnter: () => !o && m(n),
				onClick: () => g(n),
				onKeyDown: (e) => {
					e.key === "ArrowRight" || e.key === "ArrowUp" ? (e.preventDefault(), g(Math.min(i, f + 1))) : (e.key === "ArrowLeft" || e.key === "ArrowDown") && (e.preventDefault(), g(Math.max(1, f - 1)));
				},
				children: /* @__PURE__ */ a("svg", {
					viewBox: "0 0 20 20",
					width: "20",
					height: "20",
					fill: r ? "currentColor" : "none",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinejoin: "round",
					"aria-hidden": "true",
					children: /* @__PURE__ */ a("path", { d: "M10 2.6l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7L10 2.6z" })
				})
			}, n);
		})
	});
}
var i0 = [
	"#73c6f5",
	"#8b95ff",
	"#5dd8a8",
	"#f2be5c",
	"#f4726b",
	"#f582a7",
	"#b794f6"
];
function a0(e, t = 78, n = 66) {
	let r = n / 100, i = t * Math.min(r, 1 - r) / 100, a = (t) => {
		let n = (t + e / 30) % 12, a = r - i * Math.max(Math.min(n - 3, 9 - n, 1), -1);
		return Math.round(255 * a).toString(16).padStart(2, "0");
	};
	return `#${a(0)}${a(8)}${a(4)}`;
}
function o0({ value: t, defaultValue: n = "#73c6f5", onValueChange: r, swatches: i = i0, className: s }) {
	let c = t !== void 0, [l, u] = e.useState(n), d = c ? t : l, [f, p] = e.useState(202), m = (e) => {
		c || u(e), r?.(e);
	};
	return /* @__PURE__ */ o("div", {
		className: B(J.colorPicker, s),
		children: [
			/* @__PURE__ */ o("div", {
				className: J.colorPreviewRow,
				children: [/* @__PURE__ */ a("span", {
					className: J.colorWell,
					style: { backgroundColor: d },
					"aria-hidden": "true"
				}), /* @__PURE__ */ a("input", {
					type: "text",
					"aria-label": "Hex color",
					value: d,
					onChange: (e) => m(e.target.value),
					className: J.hexInput
				})]
			}),
			/* @__PURE__ */ a("input", {
				type: "range",
				min: 0,
				max: 359,
				value: f,
				"aria-label": "Hue",
				onChange: (e) => {
					let t = Number(e.target.value);
					p(t), m(a0(t));
				},
				className: J.hueTrack
			}),
			/* @__PURE__ */ a("div", {
				className: J.swatchGrid,
				role: "group",
				"aria-label": "Color presets",
				children: i.map((e) => /* @__PURE__ */ a("button", {
					type: "button",
					"aria-label": `Select color ${e}`,
					"aria-pressed": d.toLowerCase() === e.toLowerCase(),
					onClick: () => m(e),
					className: J.swatchBtn,
					style: { backgroundColor: e }
				}, e))
			})
		]
	});
}
var s0 = [
	"Su",
	"Mo",
	"Tu",
	"We",
	"Th",
	"Fr",
	"Sa"
], c0 = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function l0(e, t) {
	return !e || !t ? !1 : e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function u0({ value: t, range: n, onSelect: r, className: i }) {
	let s = e.useMemo(() => /* @__PURE__ */ new Date(), []), c = t ?? n?.[0] ?? s, [l, u] = e.useState(c.getFullYear()), [d, f] = e.useState(c.getMonth()), p = new Date(l, d, 1).getDay(), m = new Date(l, d + 1, 0).getDate(), h = new Date(l, d, 0).getDate(), g = [];
	for (let e = p - 1; e >= 0; e--) g.push({
		date: new Date(l, d - 1, h - e),
		outside: !0
	});
	for (let e = 1; e <= m; e++) g.push({
		date: new Date(l, d, e),
		outside: !1
	});
	for (; g.length < 42;) {
		let e = g.length - p - m + 1;
		g.push({
			date: new Date(l, d + 1, e),
			outside: !0
		});
	}
	let _ = (e) => {
		let t = new Date(l, d + e, 1);
		u(t.getFullYear()), f(t.getMonth());
	};
	return /* @__PURE__ */ o("div", {
		className: B(J.calendar, i),
		role: "application",
		"aria-label": "Calendar",
		children: [/* @__PURE__ */ o("div", {
			className: J.calHeader,
			children: [
				/* @__PURE__ */ a("button", {
					type: "button",
					onClick: () => _(-1),
					"aria-label": "Previous month",
					className: J.calNavBtn,
					children: "‹"
				}),
				/* @__PURE__ */ o("span", {
					className: J.calMonth,
					children: [
						c0[d],
						" ",
						l
					]
				}),
				/* @__PURE__ */ a("button", {
					type: "button",
					onClick: () => _(1),
					"aria-label": "Next month",
					className: J.calNavBtn,
					children: "›"
				})
			]
		}), /* @__PURE__ */ o("div", {
			className: J.calGrid,
			children: [s0.map((e) => /* @__PURE__ */ a("span", {
				className: J.calWeekday,
				children: e
			}, e)), g.map(({ date: e, outside: i }) => {
				let o = l0(e, s), c = l0(e, t) || l0(e, n?.[0]) || l0(e, n?.[1]), l = n?.[0] && n?.[1] && e.getTime() > n[0].getTime() && e.getTime() < n[1].getTime();
				return /* @__PURE__ */ a("button", {
					type: "button",
					"aria-pressed": c,
					"data-outside": i ? "" : void 0,
					"data-today": o ? "" : void 0,
					"data-selected": c ? "" : void 0,
					"data-in-range": l ? "" : void 0,
					onClick: () => r?.(e),
					className: J.calDay,
					children: e.getDate()
				}, e.toISOString());
			})]
		})]
	});
}
function d0(e) {
	return e ? e.toLocaleDateString(void 0, {
		month: "short",
		day: "numeric",
		year: "numeric"
	}) : "";
}
function f0({ value: t, defaultValue: n = null, onValueChange: r, placeholder: i = "Pick a date", className: s }) {
	let c = t !== void 0, [l, u] = e.useState(n), d = c ? t : l, [f, p] = e.useState(!1);
	return /* @__PURE__ */ o(U.Root, {
		open: f,
		onOpenChange: p,
		children: [/* @__PURE__ */ a(U.Trigger, { render: /* @__PURE__ */ o("button", {
			type: "button",
			className: B(J.pickerTrigger, s),
			children: [/* @__PURE__ */ a("span", { children: d ? d0(d) : i }), /* @__PURE__ */ o("svg", {
				viewBox: "0 0 18 18",
				width: "15",
				height: "15",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.6",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ a("rect", {
					x: "2.5",
					y: "3.5",
					width: "13",
					height: "12",
					rx: "2.5"
				}), /* @__PURE__ */ a("path", { d: "M6 2v3M12 2v3M2.5 7.5h13" })]
			})]
		}) }), /* @__PURE__ */ a(U.Portal, { children: /* @__PURE__ */ a(U.Positioner, {
			sideOffset: 10,
			children: /* @__PURE__ */ a(U.Popup, { children: /* @__PURE__ */ a(u0, {
				value: d,
				onSelect: (e) => {
					c || u(e), r?.(e), p(!1);
				}
			}) })
		}) })]
	});
}
function p0({ value: t, defaultValue: n = [null, null], onValueChange: r, placeholder: i = "Select date range", className: s }) {
	let c = t !== void 0, [l, u] = e.useState(n), d = c ? t : l, f = (e) => {
		let t;
		t = !d[0] || d[0] && d[1] ? [e, null] : e.getTime() < d[0].getTime() ? [e, d[0]] : [d[0], e], c || u(t), r?.(t);
	}, p = d[0] ? d[1] ? `${d0(d[0])} – ${d0(d[1])}` : `${d0(d[0])} – …` : i;
	return /* @__PURE__ */ o(U.Root, { children: [/* @__PURE__ */ a(U.Trigger, { render: /* @__PURE__ */ o("button", {
		type: "button",
		className: B(J.pickerTrigger, s),
		children: [/* @__PURE__ */ a("span", { children: p }), /* @__PURE__ */ o("svg", {
			viewBox: "0 0 18 18",
			width: "15",
			height: "15",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ a("rect", {
				x: "2.5",
				y: "3.5",
				width: "13",
				height: "12",
				rx: "2.5"
			}), /* @__PURE__ */ a("path", { d: "M6 2v3M12 2v3M2.5 7.5h13" })]
		})]
	}) }), /* @__PURE__ */ a(U.Portal, { children: /* @__PURE__ */ a(U.Positioner, {
		sideOffset: 10,
		children: /* @__PURE__ */ a(U.Popup, { children: /* @__PURE__ */ a(u0, {
			range: d,
			onSelect: f
		}) })
	}) })] });
}
function m0({ value: t, defaultValue: n = "09:30", onValueChange: r, className: i }) {
	let s = t !== void 0, [c, l] = e.useState(n), u = s ? t : c, [d, f] = u.split(":"), p = (e, t) => {
		let n = `${e}:${t}`;
		s || l(n), r?.(n);
	};
	return /* @__PURE__ */ o(U.Root, { children: [/* @__PURE__ */ a(U.Trigger, { render: /* @__PURE__ */ o("button", {
		type: "button",
		className: B(J.pickerTrigger, i),
		style: { minWidth: 132 },
		children: [/* @__PURE__ */ a("span", { children: u }), /* @__PURE__ */ o("svg", {
			viewBox: "0 0 18 18",
			width: "15",
			height: "15",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ a("circle", {
				cx: "9",
				cy: "9",
				r: "6.5"
			}), /* @__PURE__ */ a("path", { d: "M9 5.5V9l2.5 1.5" })]
		})]
	}) }), /* @__PURE__ */ a(U.Portal, { children: /* @__PURE__ */ a(U.Positioner, {
		sideOffset: 10,
		children: /* @__PURE__ */ a(U.Popup, { children: /* @__PURE__ */ o("div", {
			className: J.timeGrid,
			children: [/* @__PURE__ */ a("div", {
				className: J.timeCol,
				role: "listbox",
				"aria-label": "Hours",
				children: Array.from({ length: 24 }, (e, t) => String(t).padStart(2, "0")).map((e) => /* @__PURE__ */ o("button", {
					type: "button",
					role: "option",
					"aria-selected": e === d,
					"data-selected": e === d ? "" : void 0,
					onClick: () => p(e, f ?? "00"),
					className: J.dropdownOption,
					children: [e, "h"]
				}, e))
			}), /* @__PURE__ */ a("div", {
				className: J.timeCol,
				role: "listbox",
				"aria-label": "Minutes",
				children: [
					"00",
					"05",
					"10",
					"15",
					"20",
					"25",
					"30",
					"35",
					"40",
					"45",
					"50",
					"55"
				].map((e) => /* @__PURE__ */ o("button", {
					type: "button",
					role: "option",
					"aria-selected": e === f,
					"data-selected": e === f ? "" : void 0,
					onClick: () => p(d ?? "09", e),
					className: J.dropdownOption,
					children: [":", e]
				}, e))
			})]
		}) })
	}) })] });
}
function h0({ accept: t, multiple: n = !0, onFilesChange: r, title: i = "Drop files here or click to browse", description: s = "PNG, JPG, PDF up to 10 MB", className: c }) {
	let l = e.useRef(null), [u, d] = e.useState(!1), [f, p] = e.useState([]), m = (e) => {
		if (!e?.length) return;
		let t = n ? [...f, ...Array.from(e)] : [e[0]];
		p(t), r?.(t);
	};
	return /* @__PURE__ */ o("div", {
		className: c,
		children: [/* @__PURE__ */ o("div", {
			role: "button",
			tabIndex: 0,
			"data-dragging": u ? "" : void 0,
			className: J.dropzone,
			onClick: () => l.current?.click(),
			onKeyDown: (e) => {
				(e.key === "Enter" || e.key === " ") && (e.preventDefault(), l.current?.click());
			},
			onDragOver: (e) => {
				e.preventDefault(), d(!0);
			},
			onDragLeave: () => d(!1),
			onDrop: (e) => {
				e.preventDefault(), d(!1), m(e.dataTransfer.files);
			},
			children: [
				/* @__PURE__ */ a("input", {
					ref: l,
					type: "file",
					accept: t,
					multiple: n,
					hidden: !0,
					onChange: (e) => m(e.target.files)
				}),
				/* @__PURE__ */ o("svg", {
					viewBox: "0 0 24 24",
					width: "24",
					height: "24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ a("path", { d: "M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" }), /* @__PURE__ */ a("path", { d: "M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" })]
				}),
				/* @__PURE__ */ a("span", {
					style: {
						fontSize: 14,
						fontWeight: 540,
						color: "var(--mx-color-text)"
					},
					children: i
				}),
				/* @__PURE__ */ a("span", {
					style: { fontSize: 12 },
					children: s
				})
			]
		}), f.length > 0 && /* @__PURE__ */ a("div", {
			className: J.fileList,
			children: f.map((e, t) => {
				var n;
				return /* @__PURE__ */ o("div", {
					className: J.fileRow,
					children: [/* @__PURE__ */ a("span", {
						style: {
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap"
						},
						children: e.name
					}), /* @__PURE__ */ o("span", {
						style: {
							display: "inline-flex",
							alignItems: "center",
							gap: 8
						},
						children: [/* @__PURE__ */ a("span", {
							className: J.fileSize,
							children: (n = e.size) < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`
						}), /* @__PURE__ */ a(V, {
							size: "sm",
							variant: "ghost",
							onClick: () => {
								let e = f.filter((e, n) => n !== t);
								p(e), r?.(e);
							},
							children: "Remove"
						})]
					})]
				}, `${e.name}-${t}`);
			})
		})]
	});
}
function g0({ accept: t, multiple: n, label: r = "Upload file", onFilesChange: i, className: s }) {
	let c = e.useRef(null);
	return /* @__PURE__ */ o("span", {
		className: s,
		children: [/* @__PURE__ */ a("input", {
			ref: c,
			type: "file",
			accept: t,
			multiple: n,
			hidden: !0,
			onChange: (e) => {
				e.target.files && i?.(Array.from(e.target.files));
			}
		}), /* @__PURE__ */ a(V, {
			variant: "outline",
			onClick: () => c.current?.click(),
			children: r
		})]
	});
}
var Y = {
	vtabs: "_vtabs_1xpzj_3",
	vtabList: "_vtabList_1xpzj_13",
	vtabBtn: "_vtabBtn_1xpzj_30",
	vtabPanel: "_vtabPanel_1xpzj_61",
	navbar: "_navbar_1xpzj_67",
	navbarSlot: "_navbarSlot_1xpzj_83",
	sidebar: "_sidebar_1xpzj_91",
	sidebarSection: "_sidebarSection_1xpzj_107",
	sidebarLabel: "_sidebarLabel_1xpzj_114",
	sidebarItem: "_sidebarItem_1xpzj_124",
	breadcrumbs: "_breadcrumbs_1xpzj_155",
	crumbLink: "_crumbLink_1xpzj_166",
	crumbCurrent: "_crumbCurrent_1xpzj_178",
	crumbSep: "_crumbSep_1xpzj_183",
	pagination: "_pagination_1xpzj_189",
	pageBtn: "_pageBtn_1xpzj_195",
	stepper: "_stepper_1xpzj_234",
	stepItem: "_stepItem_1xpzj_247",
	stepBtn: "_stepBtn_1xpzj_263",
	stepCircle: "_stepCircle_1xpzj_281",
	stepLine: "_stepLine_1xpzj_309",
	menubar: "_menubar_1xpzj_331",
	menubarTrigger: "_menubarTrigger_1xpzj_341"
};
// src/navigation/Navigation.tsx
function _0({ items: t, value: n, defaultValue: r, onValueChange: i, "aria-label": s = "Sections", className: c }) {
	let l = n !== void 0, [u, d] = e.useState(r ?? t[0]?.value ?? ""), f = l ? n : u, p = t.find((e) => e.value === f) ?? t[0], m = e.useId(), h = (e) => {
		l || d(e), i?.(e);
	};
	return /* @__PURE__ */ o("div", {
		className: B(Y.vtabs, c),
		children: [/* @__PURE__ */ a("div", {
			role: "tablist",
			"aria-label": s,
			"aria-orientation": "vertical",
			className: Y.vtabList,
			children: t.map((e) => {
				let t = e.value === p?.value;
				return /* @__PURE__ */ o("button", {
					id: `${m}-tab-${e.value}`,
					type: "button",
					role: "tab",
					"aria-selected": t,
					"aria-controls": `${m}-panel-${e.value}`,
					disabled: e.disabled,
					onClick: () => h(e.value),
					className: Y.vtabBtn,
					children: [e.icon, /* @__PURE__ */ a("span", { children: e.label })]
				}, e.value);
			})
		}), p && /* @__PURE__ */ a("div", {
			id: `${m}-panel-${p.value}`,
			role: "tabpanel",
			"aria-labelledby": `${m}-tab-${p.value}`,
			className: Y.vtabPanel,
			children: p.content
		})]
	});
}
function ev({ leading: e, center: t, trailing: n, className: r, children: i, ...s }) {
	return /* @__PURE__ */ o("header", {
		...s,
		className: B(Y.navbar, r),
		children: [
			e && /* @__PURE__ */ a("div", {
				className: Y.navbarSlot,
				children: e
			}),
			t && /* @__PURE__ */ a("div", {
				className: Y.navbarSlot,
				children: t
			}),
			i,
			n && /* @__PURE__ */ a("div", {
				className: Y.navbarSlot,
				children: n
			})
		]
	});
}
function tv({ sections: e, activeId: t, onSelect: n, collapsed: r = !1, header: i, footer: s, className: c, ...l }) {
	return /* @__PURE__ */ o("aside", {
		...l,
		"data-collapsed": r ? "" : void 0,
		className: B(Y.sidebar, c),
		children: [
			i,
			/* @__PURE__ */ a("nav", {
				"aria-label": "Sidebar navigation",
				style: {
					flex: 1,
					display: "flex",
					flexDirection: "column",
					gap: 14,
					width: "100%"
				},
				children: e.map((e, i) => /* @__PURE__ */ o("div", {
					className: Y.sidebarSection,
					children: [e.title && !r && /* @__PURE__ */ a("span", {
						className: Y.sidebarLabel,
						children: e.title
					}), e.items.map((e) => /* @__PURE__ */ o("button", {
						type: "button",
						"data-active": t === e.id ? "" : void 0,
						"aria-current": t === e.id ? "page" : void 0,
						title: r ? e.label : void 0,
						onClick: () => n?.(e.id),
						className: Y.sidebarItem,
						style: r ? {
							justifyContent: "center",
							padding: 0
						} : void 0,
						children: [
							e.icon,
							!r && /* @__PURE__ */ a("span", {
								style: {
									flex: 1,
									overflow: "hidden",
									textOverflow: "ellipsis"
								},
								children: e.label
							}),
							!r && e.badge
						]
					}, e.id))]
				}, e.title ?? i))
			}),
			s
		]
	});
}
function nv({ defaultCollapsed: t = !1, ...n }) {
	let [r, i] = e.useState(t);
	return /* @__PURE__ */ a(tv, {
		...n,
		collapsed: r,
		header: /* @__PURE__ */ o("div", {
			style: {
				display: "flex",
				alignItems: "center",
				justifyContent: r ? "center" : "space-between",
				width: "100%"
			},
			children: [!r && n.header, /* @__PURE__ */ a("button", {
				type: "button",
				onClick: () => i((e) => !e),
				"aria-label": r ? "Expand sidebar" : "Collapse sidebar",
				"aria-expanded": !r,
				className: Y.pageBtn,
				children: r ? "»" : "«"
			})]
		})
	});
}
function rv({ items: e, separator: t = "/", className: n }) {
	return /* @__PURE__ */ a("nav", {
		"aria-label": "Breadcrumb",
		className: n,
		children: /* @__PURE__ */ a("ol", {
			className: Y.breadcrumbs,
			children: e.map((n, r) => {
				let i = r === e.length - 1;
				return /* @__PURE__ */ o("li", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: 6
					},
					children: [i ? /* @__PURE__ */ a("span", {
						"aria-current": "page",
						className: Y.crumbCurrent,
						children: n.label
					}) : n.href ? /* @__PURE__ */ a("a", {
						href: n.href,
						onClick: n.onClick,
						className: Y.crumbLink,
						children: n.label
					}) : /* @__PURE__ */ a("button", {
						type: "button",
						onClick: n.onClick,
						className: Y.crumbLink,
						style: {
							border: 0,
							background: "transparent",
							font: "inherit",
							cursor: "pointer"
						},
						children: n.label
					}), !i && /* @__PURE__ */ a("span", {
						className: Y.crumbSep,
						"aria-hidden": "true",
						children: t
					})]
				}, r);
			})
		})
	});
}
function iv({ page: e, totalPages: t, onPageChange: n, className: r }) {
	let i = [];
	for (let n = 1; n <= t; n++) n === 1 || n === t || Math.abs(n - e) <= 1 ? i.push(n) : i[i.length - 1] !== "ellipsis" && i.push("ellipsis");
	return /* @__PURE__ */ o("nav", {
		"aria-label": "Pagination",
		className: B(Y.pagination, r),
		children: [
			/* @__PURE__ */ a("button", {
				type: "button",
				"aria-label": "Previous page",
				disabled: e <= 1,
				onClick: () => n(e - 1),
				className: Y.pageBtn,
				children: "‹"
			}),
			i.map((t, r) => t === "ellipsis" ? /* @__PURE__ */ a("span", {
				className: Y.crumbSep,
				"aria-hidden": "true",
				children: "…"
			}, `e-${r}`) : /* @__PURE__ */ a("button", {
				type: "button",
				"aria-current": t === e ? "page" : void 0,
				onClick: () => n(t),
				className: Y.pageBtn,
				children: t
			}, t)),
			/* @__PURE__ */ a("button", {
				type: "button",
				"aria-label": "Next page",
				disabled: e >= t,
				onClick: () => n(e + 1),
				className: Y.pageBtn,
				children: "›"
			})
		]
	});
}
function av({ steps: e, activeStep: t, onStepClick: n, orientation: r = "horizontal", className: i }) {
	return /* @__PURE__ */ a("ol", {
		"aria-label": "Progress steps",
		"data-orientation": r,
		className: B(Y.stepper, i),
		style: {
			margin: 0,
			padding: 0,
			listStyle: "none"
		},
		children: e.map((r, i) => {
			let s = i < t ? "complete" : i === t ? "active" : "upcoming";
			return /* @__PURE__ */ o("li", {
				className: Y.stepItem,
				children: [/* @__PURE__ */ o("button", {
					type: "button",
					disabled: !n,
					"aria-current": s === "active" ? "step" : void 0,
					onClick: () => n?.(i),
					className: Y.stepBtn,
					children: [/* @__PURE__ */ a("span", {
						"data-state": s,
						className: Y.stepCircle,
						children: s === "complete" ? "✓" : i + 1
					}), /* @__PURE__ */ o("span", {
						style: {
							display: "flex",
							flexDirection: "column",
							gap: 2
						},
						children: [/* @__PURE__ */ a("span", {
							style: {
								fontSize: 13.5,
								fontWeight: 650,
								color: s === "upcoming" ? "var(--mx-color-text-muted)" : "var(--mx-color-text)"
							},
							children: r.title
						}), r.description && /* @__PURE__ */ a("span", {
							style: {
								fontSize: 12,
								fontWeight: 450,
								color: "var(--mx-color-text-subtle)"
							},
							children: r.description
						})]
					})]
				}), i < e.length - 1 && /* @__PURE__ */ a("span", {
					"data-complete": i < t ? "" : void 0,
					className: Y.stepLine,
					"aria-hidden": "true"
				})]
			}, r.title);
		})
	});
}
function ov({ menus: e, className: t }) {
	return /* @__PURE__ */ a("div", {
		role: "menubar",
		className: B(Y.menubar, t),
		children: e.map((e) => /* @__PURE__ */ o(_i.Root, { children: [/* @__PURE__ */ a(_i.Trigger, {
			className: Y.menubarTrigger,
			children: e.label
		}), /* @__PURE__ */ a(_i.Portal, { children: /* @__PURE__ */ a(_i.Positioner, {
			align: "start",
			sideOffset: 8,
			children: /* @__PURE__ */ a(_i.Popup, { children: e.items.map((e, t) => e.type === "separator" ? /* @__PURE__ */ a(_i.Separator, {}, `sep-${t}`) : /* @__PURE__ */ a(_i.Item, {
				tone: e.tone,
				shortcut: e.shortcut,
				onClick: e.onSelect,
				children: e.label
			}, e.label)) })
		}) })] }, e.label))
	});
}
var sv = _i, cv = "a[href],area[href],button:not([disabled]),input:not([disabled]):not([type=\"hidden\"]),select:not([disabled]),textarea:not([disabled]),[contenteditable=\"true\"],[tabindex]:not([tabindex=\"-1\"])", lv = 1, uv = [], dv = /* @__PURE__ */ new WeakMap(), fv = null;
function pv(e) {
	return e.hidden || e.getAttribute("aria-hidden") === "true" || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") ? !1 : e.getClientRects().length > 0;
}
function mv(e) {
	return Array.from(e.querySelectorAll(cv)).filter(pv);
}
function hv(e) {
	let t = e.tagName;
	return t === "SCRIPT" || t === "STYLE" || t === "LINK" || t === "TEMPLATE";
}
function gv() {
	if (typeof document > "u") return;
	let e = uv[uv.length - 1], t = Array.from(document.body.children);
	if (!e) {
		for (let e of t) dv.has(e) && (e.inert = dv.get(e), dv.delete(e));
		return;
	}
	let n = e.layer ?? e.container;
	for (let e of t) {
		if (hv(e)) continue;
		let t = e === n || e.contains(n);
		dv.has(e) || dv.set(e, !!e.inert), e.inert = !t;
	}
}
function _v() {
	if (typeof document > "u" || fv) return;
	let e = document.documentElement, t = Math.max(0, window.innerWidth - e.clientWidth);
	if (fv = {
		overflow: e.style.overflow,
		paddingInlineEnd: e.style.paddingInlineEnd,
		overscrollBehavior: e.style.overscrollBehavior
	}, e.style.overflow = "hidden", e.style.overscrollBehavior = "contain", t > 0) {
		let n = parseFloat(getComputedStyle(e).paddingInlineEnd) || 0;
		e.style.paddingInlineEnd = `${n + t}px`;
	}
}
function ey() {
	if (typeof document > "u" || !fv) return;
	let e = document.documentElement;
	e.style.overflow = fv.overflow, e.style.paddingInlineEnd = fv.paddingInlineEnd, e.style.overscrollBehavior = fv.overscrollBehavior, fv = null;
}
function ty({ open: t, containerRef: n, layerRef: r, initialFocusRef: i, returnFocusRef: a, onClose: o }) {
	let s = e.useRef(o);
	s.current = o, e.useLayoutEffect(() => {
		if (!t || typeof document > "u") return;
		let e = n.current;
		if (!e) return;
		let o = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null, c = a?.current ?? null, l = lv++, u = {
			id: l,
			container: e,
			layer: r?.current ?? e,
			onClose: () => s.current()
		}, d = uv.length === 0;
		uv.push(u), d && _v(), gv();
		let f = () => uv[uv.length - 1]?.id === l;
		(() => {
			if (!f()) return;
			let t = i?.current;
			if (t && e.contains(t) && pv(t)) {
				t.focus({ preventScroll: !0 });
				return;
			}
			if (e.contains(document.activeElement)) return;
			let n = mv(e);
			n.length > 0 ? n[0].focus({ preventScroll: !0 }) : (e.hasAttribute("tabindex") || e.setAttribute("tabindex", "-1"), e.focus({ preventScroll: !0 }));
		})();
		let p = (t) => {
			if (!f()) return;
			if (t.key === "Escape") {
				t.preventDefault(), t.stopPropagation(), s.current();
				return;
			}
			if (t.key !== "Tab") return;
			let n = mv(e);
			if (n.length === 0) {
				t.preventDefault(), e.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1], a = document.activeElement;
			!a || !e.contains(a) || a === e ? (t.preventDefault(), (t.shiftKey ? i : r).focus({ preventScroll: !0 })) : t.shiftKey && a === r ? (t.preventDefault(), i.focus({ preventScroll: !0 })) : !t.shiftKey && a === i && (t.preventDefault(), r.focus({ preventScroll: !0 }));
		}, m = (t) => {
			if (!f()) return;
			let n = t.target;
			n instanceof Node && !e.contains(n) && (mv(e)[0] ?? e).focus({ preventScroll: !0 });
		};
		return document.addEventListener("keydown", p, !0), document.addEventListener("focusin", m, !0), () => {
			document.removeEventListener("keydown", p, !0), document.removeEventListener("focusin", m, !0);
			let e = uv.findIndex((e) => e.id === l);
			e !== -1 && uv.splice(e, 1), gv(), uv.length === 0 && ey();
			let t = o && o.isConnected && !o.closest("[inert]") && o || (c && c.isConnected && !c.closest("[inert]") ? c : null), n = uv[uv.length - 1];
			t && (!n || n.container.contains(t)) && t.focus({ preventScroll: !0 });
		};
	}, [
		t,
		n,
		r,
		i,
		a
	]);
}
var X = {
	tooltipPopup: "_tooltipPopup_x3ri1_3",
	hoverCard: "_hoverCard_x3ri1_24 mx-ink",
	modalLayer: "_modalLayer_x3ri1_43",
	cmdBackdrop: "_cmdBackdrop_x3ri1_51",
	cmdDialog: "_cmdDialog_x3ri1_64 mx-ink",
	mxCmdIn: "_mxCmdIn_x3ri1_387",
	cmdSearchRow: "_cmdSearchRow_x3ri1_84",
	cmdInput: "_cmdInput_x3ri1_93",
	cmdList: "_cmdList_x3ri1_106",
	cmdGroupLabel: "_cmdGroupLabel_x3ri1_116",
	cmdItem: "_cmdItem_x3ri1_125",
	cmdItemLabel: "_cmdItemLabel_x3ri1_148",
	cmdItemDesc: "_cmdItemDesc_x3ri1_149",
	cmdShortcut: "_cmdShortcut_x3ri1_153",
	cmdItemText: "_cmdItemText_x3ri1_161",
	cmdFooter: "_cmdFooter_x3ri1_198",
	drawerBackdrop: "_drawerBackdrop_x3ri1_209",
	mxFadeIn: "_mxFadeIn_x3ri1_387",
	drawerPanel: "_drawerPanel_x3ri1_237 mx-ink",
	mxDrawerRightIn: "_mxDrawerRightIn_x3ri1_387",
	mxDrawerLeftIn: "_mxDrawerLeftIn_x3ri1_387",
	mxDrawerBottomIn: "_mxDrawerBottomIn_x3ri1_387",
	drawerHead: "_drawerHead_x3ri1_286",
	drawerBody: "_drawerBody_x3ri1_294",
	fullscreenPanel: "_fullscreenPanel_x3ri1_302 mx-ink",
	actionSheetList: "_actionSheetList_x3ri1_319",
	actionSheetBtn: "_actionSheetBtn_x3ri1_325",
	speedDial: "_speedDial_x3ri1_349",
	speedDialActions: "_speedDialActions_x3ri1_357",
	speedDialItem: "_speedDialItem_x3ri1_364",
	mxDialIn: "_mxDialIn_x3ri1_387",
	speedDialTag: "_speedDialTag_x3ri1_377"
};
// src/overlays/Overlays.tsx
function ny({ content: e, side: t = "top", delay: n = 300, children: r }) {
	return /* @__PURE__ */ a(h.Provider, {
		delay: n,
		children: /* @__PURE__ */ o(h.Root, { children: [/* @__PURE__ */ a(h.Trigger, { render: r }), /* @__PURE__ */ a(h.Portal, { children: /* @__PURE__ */ a(h.Positioner, {
			side: t,
			sideOffset: 8,
			collisionPadding: 12,
			style: { zIndex: "var(--mx-z-tooltip)" },
			children: /* @__PURE__ */ a(h.Popup, {
				className: X.tooltipPopup,
				children: e
			})
		}) })] })
	});
}
function ry({ trigger: e, children: t, side: n = "bottom" }) {
	return /* @__PURE__ */ o(R.Root, { children: [/* @__PURE__ */ a(R.Trigger, { render: e }), /* @__PURE__ */ a(R.Portal, { children: /* @__PURE__ */ a(R.Positioner, {
		side: n,
		sideOffset: 10,
		collisionPadding: 16,
		style: { zIndex: "var(--mx-z-popover)" },
		children: /* @__PURE__ */ a(R.Popup, {
			className: X.hoverCard,
			children: t
		})
	}) })] });
}
function iy({ open: t, onOpenChange: n, items: r, placeholder: i = "Search commands, components, actions…", emptyText: s = "No matching commands.", title: c = "Command palette" }) {
	let [l, u] = e.useState(""), [d, f] = e.useState(0), p = e.useRef(null), m = e.useRef(null), h = e.useRef(null);
	e.useLayoutEffect(() => {
		t && (u(""), f(0));
	}, [t]), ty({
		open: t,
		containerRef: h,
		layerRef: m,
		initialFocusRef: p,
		onClose: () => n(!1)
	});
	let g = e.useMemo(() => {
		let e = l.trim().toLowerCase();
		if (!e) return r;
		let t = r.filter((t) => t.label.toLowerCase().includes(e) || t.description?.toLowerCase().includes(e) || t.group?.toLowerCase().includes(e) || t.keywords?.some((t) => t.toLowerCase().includes(e))), n = t.find((t) => t.label.toLowerCase() === e);
		return n ? [n, ...t.filter((e) => e !== n)] : t;
	}, [r, l]), _ = e.useMemo(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of g) {
			let n = t.group ?? "Actions", r = e.get(n) ?? [];
			r.push(t), e.set(n, r);
		}
		return Array.from(e.entries());
	}, [g]);
	if (!t || typeof document > "u") return null;
	let v = _.flatMap(([, e]) => e), y = Math.min(d, Math.max(0, v.length - 1));
	return L(/* @__PURE__ */ a("div", {
		ref: m,
		className: X.cmdBackdrop,
		onClick: (e) => {
			e.target === e.currentTarget && n(!1);
		},
		children: /* @__PURE__ */ o("div", {
			ref: h,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": c,
			className: X.cmdDialog,
			onKeyDown: (e) => {
				e.key === "ArrowDown" ? (e.preventDefault(), f((e) => v.length ? (e + 1) % v.length : 0)) : e.key === "ArrowUp" ? (e.preventDefault(), f((e) => v.length ? (e - 1 + v.length) % v.length : 0)) : e.key === "Enter" && v[y] && (e.preventDefault(), v[y].onSelect(), n(!1));
			},
			children: [
				/* @__PURE__ */ o("div", {
					className: X.cmdSearchRow,
					children: [
						/* @__PURE__ */ o("svg", {
							viewBox: "0 0 20 20",
							width: "18",
							height: "18",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.75",
							strokeLinecap: "round",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ a("circle", {
								cx: "9",
								cy: "9",
								r: "5.5"
							}), /* @__PURE__ */ a("path", { d: "M13.5 13.5L17 17" })]
						}),
						/* @__PURE__ */ a("input", {
							ref: p,
							type: "text",
							value: l,
							onChange: (e) => {
								u(e.target.value), f(0);
							},
							placeholder: i,
							"aria-label": i,
							className: X.cmdInput
						}),
						/* @__PURE__ */ a("kbd", {
							className: X.cmdShortcut,
							children: "Esc"
						})
					]
				}),
				/* @__PURE__ */ a("div", {
					className: X.cmdList,
					role: "listbox",
					children: v.length === 0 ? /* @__PURE__ */ a("div", {
						style: {
							padding: "28px 16px",
							textAlign: "center",
							fontSize: 13,
							color: "var(--mx-color-text-subtle)"
						},
						children: s
					}) : _.map(([e, t]) => /* @__PURE__ */ o("div", { children: [/* @__PURE__ */ a("div", {
						className: X.cmdGroupLabel,
						children: e
					}), t.map((e) => {
						let t = v.indexOf(e);
						return /* @__PURE__ */ o("button", {
							type: "button",
							role: "option",
							"aria-selected": t === y,
							"data-active": t === y ? "" : void 0,
							onMouseEnter: () => f(t),
							onClick: () => {
								e.onSelect(), n(!1);
							},
							className: X.cmdItem,
							children: [
								e.icon,
								/* @__PURE__ */ o("span", {
									className: X.cmdItemText,
									children: [/* @__PURE__ */ a("span", {
										className: X.cmdItemLabel,
										children: e.label
									}), e.description && /* @__PURE__ */ a("span", {
										className: X.cmdItemDesc,
										children: e.description
									})]
								}),
								e.shortcut && /* @__PURE__ */ a("kbd", {
									className: X.cmdShortcut,
									children: e.shortcut
								})
							]
						}, e.id);
					})] }, e))
				}),
				/* @__PURE__ */ o("div", {
					className: X.cmdFooter,
					children: [/* @__PURE__ */ a("span", { children: "↑↓ Navigate · ↵ Run · Esc Close" }), /* @__PURE__ */ o("span", { children: [v.length, " results"] })]
				})
			]
		})
	}), document.body);
}
var ay = iy;
function oy({ open: t, onOpenChange: n, side: r = "right", title: i, children: s, className: c }) {
	let l = e.useId(), u = e.useRef(null), d = e.useRef(null);
	return ty({
		open: t,
		containerRef: d,
		layerRef: u,
		onClose: () => n(!1)
	}), !t || typeof document > "u" ? null : L(/* @__PURE__ */ o("div", {
		ref: u,
		className: X.modalLayer,
		children: [/* @__PURE__ */ a("div", {
			className: X.drawerBackdrop,
			onClick: () => n(!1),
			"aria-hidden": "true"
		}), /* @__PURE__ */ o("div", {
			ref: d,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": i ? l : void 0,
			"aria-label": i ? void 0 : "Drawer",
			"data-side": r,
			className: B(X.drawerPanel, c),
			children: [/* @__PURE__ */ o("div", {
				className: X.drawerHead,
				children: [/* @__PURE__ */ a("span", {
					id: l,
					style: {
						fontFamily: "var(--mx-font-display)",
						fontWeight: 560,
						fontSize: 16,
						letterSpacing: "var(--mx-tracking-tight)"
					},
					children: i
				}), /* @__PURE__ */ a(V, {
					size: "sm",
					variant: "ghost",
					onClick: () => n(!1),
					"aria-label": "Close drawer",
					children: /* @__PURE__ */ a("svg", {
						viewBox: "0 0 16 16",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "1.6",
						strokeLinecap: "round",
						"aria-hidden": "true",
						children: /* @__PURE__ */ a("path", { d: "M4 4l8 8M12 4l-8 8" })
					})
				})]
			}), /* @__PURE__ */ a("div", {
				className: X.drawerBody,
				children: s
			})]
		})]
	}), document.body);
}
function sy({ open: e, onOpenChange: t, title: n, description: r, snapPoints: i, initialSnap: s = 0, children: c }) {
	return i && i.length > 0 ? /* @__PURE__ */ a(uy, {
		open: e,
		onOpenChange: t,
		title: n,
		description: r,
		snapPoints: i,
		initialSnap: s,
		children: c
	}) : /* @__PURE__ */ a(pa.Root, {
		open: e,
		onOpenChange: t,
		variant: "sheet",
		children: /* @__PURE__ */ o(pa.Portal, { children: [/* @__PURE__ */ a(pa.Backdrop, {}), /* @__PURE__ */ o(pa.Popup, { children: [
			n && /* @__PURE__ */ a(pa.Title, { children: n }),
			r && /* @__PURE__ */ a(pa.Description, { children: r }),
			/* @__PURE__ */ a("div", {
				style: { marginTop: 14 },
				children: c
			})
		] })] })
	});
}
var cy = "button, a, input, textarea, select, label, [role=\"button\"], [role=\"slider\"], [role=\"switch\"], [role=\"checkbox\"], [role=\"radio\"], [contenteditable=\"true\"], [data-no-sheet-drag]";
function ly(e, t) {
	let n = e;
	for (; n && n !== t;) {
		let e = getComputedStyle(n).overflowY;
		if ((e === "auto" || e === "scroll") && n.scrollHeight > n.clientHeight + 1) return n;
		n = n.parentElement;
	}
	return null;
}
function uy({ open: t, onOpenChange: n, title: r, description: i, snapPoints: s, initialSnap: c, children: l }) {
	let u = e.useId(), d = e.useRef(null), f = e.useRef(null), p = e.useRef(null), [m, h] = e.useState(c), [g, _] = e.useState(0), [v, y] = e.useState(!1), b = e.useRef(null);
	if (e.useEffect(() => {
		t && (h(Math.min(c, s.length - 1)), _(0), y(!1));
	}, [
		t,
		c,
		s.length
	]), ty({
		open: t,
		containerRef: f,
		layerRef: d,
		onClose: () => n(!1)
	}), !t || typeof document > "u") return null;
	let x = s[Math.min(m, s.length - 1)] ?? .5, S = Math.round(x * 100), C = Math.max(.18, 1 - Math.max(0, g) / 380), w = (e = !1) => {
		let t = b.current;
		b.current = null, !t || !t.active ? y(!1) : (y(!1), e ? _(0) : g > 110 || t.vy > 750 ? m > 0 && g < 220 && t.vy < 1300 ? (h((e) => Math.max(0, e - 1)), _(0)) : n(!1) : ((g < -24 || t.vy < -550) && m < s.length - 1 && h((e) => Math.min(s.length - 1, e + 1)), _(0)));
	};
	return L(/* @__PURE__ */ o("div", {
		ref: d,
		className: X.modalLayer,
		children: [/* @__PURE__ */ a("div", {
			className: X.drawerBackdrop,
			style: {
				opacity: C,
				transition: v ? "none" : "opacity 220ms ease-out"
			},
			onClick: () => n(!1),
			"aria-hidden": "true"
		}), /* @__PURE__ */ o("div", {
			ref: f,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": r ? u : void 0,
			"aria-label": r ? void 0 : "Bottom sheet",
			className: X.drawerPanel,
			"data-side": "bottom",
			style: {
				height: `${S}dvh`,
				maxHeight: "94dvh",
				borderRadius: "var(--mx-radius-sheet) var(--mx-radius-sheet) 0 0",
				transform: `translate3d(0, ${g.toFixed(1)}px, 0)`,
				userSelect: v ? "none" : void 0,
				transition: v ? "none" : "height 380ms var(--mx-ease-bouncy), transform 420ms var(--mx-ease-bouncy)"
			},
			onPointerDown: (e) => {
				if (!e.isPrimary || e.button !== 0) return;
				let t = e.target instanceof HTMLElement ? e.target : null, n = !!(p.current && t && p.current.contains(t));
				if (!n && t?.closest(cy)) return;
				let r = n ? null : ly(t, f.current);
				if (r) {
					let t = r.getBoundingClientRect();
					if (e.clientX >= t.left + r.clientWidth) return;
				}
				n ? (e.preventDefault(), f.current?.setPointerCapture(e.pointerId), y(!0), b.current = {
					id: e.pointerId,
					startX: e.clientX,
					startY: e.clientY,
					lastY: e.clientY,
					lastT: e.timeStamp,
					vy: 0,
					active: !0,
					scrollEl: null
				}) : (e.pointerType === "mouse" && (!r || r.scrollTop <= 0) && e.preventDefault(), b.current = {
					id: e.pointerId,
					startX: e.clientX,
					startY: e.clientY,
					lastY: e.clientY,
					lastT: e.timeStamp,
					vy: 0,
					active: !1,
					scrollEl: r
				});
			},
			onPointerMove: (e) => {
				let t = b.current;
				if (!t || t.id !== e.pointerId) return;
				if (!t.active) {
					let n = e.clientX - t.startX, r = e.clientY - t.startY;
					if (Math.abs(n) < 5 && Math.abs(r) < 5) return;
					if (Math.abs(n) > Math.abs(r) || t.scrollEl && (r > 0 && t.scrollEl.scrollTop > 0 || r < 0 && m >= s.length - 1)) {
						b.current = null;
						return;
					}
					t.active = !0, t.startY = e.clientY, t.lastY = e.clientY, t.lastT = e.timeStamp, window.getSelection()?.removeAllRanges(), y(!0);
					try {
						f.current?.setPointerCapture(e.pointerId);
					} catch {}
				}
				let n = Math.max(.001, (e.timeStamp - t.lastT) / 1e3);
				t.vy = (e.clientY - t.lastY) / n, t.lastY = e.clientY, t.lastT = e.timeStamp;
				let r = e.clientY - t.startY, i = r < 0 ? -Math.min(54, Math.abs(r) * .28) : r;
				_(i);
			},
			onPointerUp: () => w(!1),
			onPointerCancel: () => w(!0),
			onLostPointerCapture: () => w(!0),
			children: [
				/* @__PURE__ */ a("div", {
					ref: p,
					style: {
						padding: "12px 0 8px",
						display: "flex",
						justifyContent: "center",
						cursor: v ? "grabbing" : "grab",
						touchAction: "none"
					},
					children: /* @__PURE__ */ a("span", { style: {
						width: v ? 72 : 52,
						height: 6,
						borderRadius: 999,
						background: v ? "var(--mx-color-accent)" : "var(--mx-color-handle)",
						transition: "width 260ms var(--mx-ease-bouncy), background-color 180ms ease-out"
					} })
				}),
				/* @__PURE__ */ o("div", {
					className: X.drawerHead,
					style: {
						touchAction: "none",
						userSelect: "none",
						cursor: v ? "grabbing" : "grab"
					},
					children: [/* @__PURE__ */ o("div", { children: [r && /* @__PURE__ */ a("span", {
						id: u,
						style: {
							fontFamily: "var(--mx-font-display)",
							fontWeight: 750,
							fontSize: 20,
							letterSpacing: "var(--mx-tracking-tight)",
							display: "block"
						},
						children: r
					}), i && /* @__PURE__ */ a("span", {
						style: {
							fontSize: 13.5,
							color: "var(--mx-color-text-muted)",
							display: "block",
							marginTop: 2
						},
						children: i
					})] }), /* @__PURE__ */ a(V, {
						size: "sm",
						variant: "neutral",
						shape: "circle",
						onClick: () => n(!1),
						"aria-label": "Close sheet",
						children: /* @__PURE__ */ a("svg", {
							viewBox: "0 0 16 16",
							width: "14",
							height: "14",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.1",
							strokeLinecap: "round",
							"aria-hidden": "true",
							children: /* @__PURE__ */ a("path", { d: "M4 4l8 8M12 4l-8 8" })
						})
					})]
				}),
				/* @__PURE__ */ a("div", {
					className: X.drawerBody,
					children: l
				})
			]
		})]
	}), document.body);
}
var dy = sy;
function fy({ open: e, onOpenChange: t, title: n, actions: r }) {
	return /* @__PURE__ */ a(sy, {
		open: e,
		onOpenChange: t,
		title: n,
		children: /* @__PURE__ */ o("div", {
			className: X.actionSheetList,
			children: [r.map((e) => /* @__PURE__ */ o("button", {
				type: "button",
				"data-tone": e.tone,
				onClick: () => {
					e.onSelect(), t(!1);
				},
				className: X.actionSheetBtn,
				children: [e.icon, e.label]
			}, e.id)), /* @__PURE__ */ a(V, {
				variant: "ghost",
				fullWidth: !0,
				onClick: () => t(!1),
				children: "Cancel"
			})]
		})
	});
}
function py({ open: t, onOpenChange: n, title: r, actions: i, children: s }) {
	let c = e.useId(), l = e.useRef(null);
	return ty({
		open: t,
		containerRef: l,
		onClose: () => n(!1)
	}), !t || typeof document > "u" ? null : L(/* @__PURE__ */ o("div", {
		ref: l,
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": c,
		className: X.fullscreenPanel,
		children: [/* @__PURE__ */ o("div", {
			className: X.drawerHead,
			children: [/* @__PURE__ */ a("span", {
				id: c,
				style: {
					fontFamily: "var(--mx-font-display)",
					fontWeight: 560,
					fontSize: 17,
					letterSpacing: "var(--mx-tracking-tight)"
				},
				children: r
			}), /* @__PURE__ */ o("div", {
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: 8
				},
				children: [i, /* @__PURE__ */ a(V, {
					size: "sm",
					variant: "neutral",
					onClick: () => n(!1),
					children: "Close"
				})]
			})]
		}), /* @__PURE__ */ a("div", {
			className: X.drawerBody,
			children: s
		})]
	}), document.body);
}
function my({ actions: t, ariaLabel: n = "Quick actions", className: r }) {
	let [i, s] = e.useState(!1);
	return /* @__PURE__ */ o("div", {
		className: B(X.speedDial, r),
		children: [/* @__PURE__ */ a(V, {
			variant: "primary",
			shape: "circle",
			size: "lg",
			"aria-label": n,
			"aria-expanded": i,
			onClick: () => s((e) => !e),
			style: {
				transform: i ? "rotate(45deg)" : void 0,
				transition: "transform 220ms var(--mx-ease-out)",
				boxShadow: "var(--mx-elevation-3)"
			},
			children: /* @__PURE__ */ a("svg", {
				viewBox: "0 0 20 20",
				width: "20",
				height: "20",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ a("path", { d: "M10 4v12M4 10h12" })
			})
		}), i && /* @__PURE__ */ a("div", {
			className: X.speedDialActions,
			role: "menu",
			children: t.map((e, t) => /* @__PURE__ */ o("div", {
				className: X.speedDialItem,
				style: { animationDelay: `${t * 35}ms` },
				children: [/* @__PURE__ */ a("span", {
					className: X.speedDialTag,
					children: e.label
				}), /* @__PURE__ */ a(V, {
					shape: "circle",
					size: "sm",
					"aria-label": e.label,
					onClick: () => {
						e.onClick(), s(!1);
					},
					children: e.icon
				})]
			}, e.id))
		})]
	});
}
var hy = {
	alert: "_alert_3ylfj_3",
	alertIcon: "_alertIcon_3ylfj_16",
	alertDesc: "_alertDesc_3ylfj_17",
	alertBody: "_alertBody_3ylfj_49",
	alertTitle: "_alertTitle_3ylfj_54",
	banner: "_banner_3ylfj_68",
	inlineMsg: "_inlineMsg_3ylfj_92",
	snackbar: "_snackbar_3ylfj_107",
	loadingHost: "_loadingHost_3ylfj_124",
	loadingMask: "_loadingMask_3ylfj_128",
	stateCard: "_stateCard_3ylfj_143",
	stateBadge: "_stateBadge_3ylfj_156",
	connPill: "_connPill_3ylfj_170",
	notifPanel: "_notifPanel_3ylfj_184",
	notifItem: "_notifItem_3ylfj_192",
	ptrWrap: "_ptrWrap_3ylfj_220",
	ptrIndicator: "_ptrIndicator_3ylfj_226"
};
// src/feedback/Feedback.tsx
function gy({ tone: e }) {
	return e === "success" ? /* @__PURE__ */ a("svg", {
		viewBox: "0 0 18 18",
		width: "16",
		height: "16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.9",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M4 9.5l3.2 3.2L14 5.5" })
	}) : e === "danger" ? /* @__PURE__ */ o("svg", {
		viewBox: "0 0 18 18",
		width: "16",
		height: "16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ a("circle", {
			cx: "9",
			cy: "9",
			r: "6.5"
		}), /* @__PURE__ */ a("path", { d: "M9 6v3.5M9 12.2h.01" })]
	}) : e === "warning" ? /* @__PURE__ */ o("svg", {
		viewBox: "0 0 18 18",
		width: "16",
		height: "16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ a("path", { d: "M9 3.2L15.4 14.5H2.6L9 3.2z" }), /* @__PURE__ */ a("path", { d: "M9 7.5v3M9 12.6h.01" })]
	}) : /* @__PURE__ */ o("svg", {
		viewBox: "0 0 18 18",
		width: "16",
		height: "16",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ a("circle", {
			cx: "9",
			cy: "9",
			r: "6.5"
		}), /* @__PURE__ */ a("path", { d: "M9 8.5v3.5M9 6h.01" })]
	});
}
function _y() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 16 16",
		width: "14",
		height: "14",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("path", { d: "M4 4l8 8M12 4l-8 8" })
	});
}
function e2({ tone: e = "info", title: t, description: n, action: r, onDismiss: i, className: s, children: c, ...l }) {
	return /* @__PURE__ */ o("div", {
		...l,
		role: e === "danger" || e === "warning" ? "alert" : "status",
		"data-tone": e,
		className: B(hy.alert, s),
		children: [
			/* @__PURE__ */ a("span", {
				className: hy.alertIcon,
				"aria-hidden": "true",
				children: /* @__PURE__ */ a(gy, { tone: e })
			}),
			/* @__PURE__ */ o("div", {
				className: hy.alertBody,
				children: [
					t && /* @__PURE__ */ a("p", {
						className: hy.alertTitle,
						children: t
					}),
					n && /* @__PURE__ */ a("p", {
						className: hy.alertDesc,
						children: n
					}),
					c
				]
			}),
			r,
			i && /* @__PURE__ */ a(V, {
				size: "sm",
				variant: "ghost",
				onClick: i,
				"aria-label": "Dismiss alert",
				children: /* @__PURE__ */ a(_y, {})
			})
		]
	});
}
function t2({ tone: e = "accent", action: t, onDismiss: n, className: r, children: i, ...s }) {
	return /* @__PURE__ */ o("div", {
		...s,
		role: "status",
		"data-tone": e,
		className: B(hy.banner, r),
		children: [/* @__PURE__ */ a("div", {
			style: {
				flex: 1,
				minWidth: 0
			},
			children: i
		}), /* @__PURE__ */ o("div", {
			style: {
				display: "inline-flex",
				alignItems: "center",
				gap: 8
			},
			children: [t, n && /* @__PURE__ */ a(V, {
				size: "sm",
				variant: "ghost",
				onClick: n,
				"aria-label": "Dismiss banner",
				children: /* @__PURE__ */ a(_y, {})
			})]
		})]
	});
}
function n2({ tone: e = "info", className: t, children: n, ...r }) {
	return /* @__PURE__ */ o("span", {
		...r,
		"data-tone": e,
		className: B(hy.inlineMsg, t),
		children: [/* @__PURE__ */ a(l_, { tone: e }), /* @__PURE__ */ a("span", { children: n })]
	});
}
function r2({ open: e, message: t, actionLabel: n, onAction: r, onClose: i, className: s }) {
	return e ? /* @__PURE__ */ o("div", {
		role: "status",
		"aria-live": "polite",
		className: B(hy.snackbar, s),
		children: [
			/* @__PURE__ */ a("span", { children: t }),
			n && r && /* @__PURE__ */ a("button", {
				type: "button",
				onClick: r,
				style: {
					border: 0,
					borderRadius: 999,
					background: "var(--mx-color-accent)",
					color: "var(--mx-color-accent-contrast)",
					font: "inherit",
					fontWeight: 700,
					cursor: "pointer",
					padding: "4px 12px"
				},
				children: n
			}),
			i && /* @__PURE__ */ a("button", {
				type: "button",
				onClick: i,
				"aria-label": "Dismiss",
				style: {
					border: 0,
					background: "transparent",
					color: "inherit",
					opacity: .78,
					cursor: "pointer",
					display: "inline-flex",
					alignItems: "center",
					padding: 2
				},
				children: /* @__PURE__ */ a(_y, {})
			})
		]
	}) : null;
}
function i2(e) {
	let { onUndo: t, ...n } = e;
	return /* @__PURE__ */ a(r2, {
		...n,
		actionLabel: "Undo",
		onAction: t
	});
}
function a2({ loading: e, label: t = "Loading…", children: n, className: r }) {
	return /* @__PURE__ */ o("div", {
		className: B(hy.loadingHost, r),
		"aria-busy": e || void 0,
		children: [n, e && /* @__PURE__ */ o("div", {
			className: hy.loadingMask,
			role: "status",
			"aria-live": "polite",
			children: [/* @__PURE__ */ a(g_, {
				size: 28,
				animated: !0,
				style: { color: "var(--mx-color-accent)" }
			}), /* @__PURE__ */ a("span", {
				style: {
					fontSize: 13,
					color: "var(--mx-color-text-muted)"
				},
				children: t
			})]
		})]
	});
}
function o2({ title: e, description: t, action: n, className: r }) {
	return /* @__PURE__ */ o("div", {
		role: "alert",
		className: B(hy.stateCard, r),
		children: [
			/* @__PURE__ */ a("span", {
				"data-tone": "danger",
				className: hy.stateBadge,
				"aria-hidden": "true",
				children: /* @__PURE__ */ a(gy, { tone: "danger" })
			}),
			/* @__PURE__ */ a("h3", {
				style: {
					margin: 0,
					fontFamily: "var(--mx-font-display)",
					fontSize: 16
				},
				children: e
			}),
			t && /* @__PURE__ */ a("p", {
				style: {
					margin: 0,
					fontSize: 13,
					color: "var(--mx-color-text-muted)",
					maxWidth: 340
				},
				children: t
			}),
			n && /* @__PURE__ */ a("div", {
				style: { marginTop: 8 },
				children: n
			})
		]
	});
}
function s2({ title: e, description: t, action: n, className: r }) {
	return /* @__PURE__ */ o("div", {
		role: "status",
		className: B(hy.stateCard, r),
		children: [
			/* @__PURE__ */ a("span", {
				"data-tone": "success",
				className: hy.stateBadge,
				"aria-hidden": "true",
				children: /* @__PURE__ */ a(gy, { tone: "success" })
			}),
			/* @__PURE__ */ a("h3", {
				style: {
					margin: 0,
					fontFamily: "var(--mx-font-display)",
					fontSize: 16
				},
				children: e
			}),
			t && /* @__PURE__ */ a("p", {
				style: {
					margin: 0,
					fontSize: 13,
					color: "var(--mx-color-text-muted)",
					maxWidth: 340
				},
				children: t
			}),
			n && /* @__PURE__ */ a("div", {
				style: { marginTop: 8 },
				children: n
			})
		]
	});
}
function c2({ trigger: t, title: n, description: r, confirmLabel: i = "Confirm", cancelLabel: s = "Cancel", tone: c = "danger", onConfirm: l }) {
	let [u, d] = e.useState(!1);
	return /* @__PURE__ */ o(U.Root, {
		open: u,
		onOpenChange: d,
		children: [/* @__PURE__ */ a(U.Trigger, { render: t }), /* @__PURE__ */ a(U.Portal, { children: /* @__PURE__ */ a(U.Positioner, {
			sideOffset: 10,
			children: /* @__PURE__ */ o(U.Popup, {
				style: { width: 256 },
				children: [
					/* @__PURE__ */ a(U.Title, { children: n }),
					r && /* @__PURE__ */ a(U.Description, { children: r }),
					/* @__PURE__ */ o("div", {
						style: {
							display: "flex",
							justifyContent: "flex-end",
							gap: 8,
							marginTop: 12
						},
						children: [/* @__PURE__ */ a(V, {
							size: "sm",
							variant: "ghost",
							onClick: () => d(!1),
							children: s
						}), /* @__PURE__ */ a(V, {
							size: "sm",
							variant: c === "danger" ? "destructive" : "primary",
							onClick: () => {
								l(), d(!1);
							},
							children: i
						})]
					})
				]
			})
		}) })]
	});
}
function l2({ value: t, label: n = "Copy", copiedLabel: r = "Copied", size: i = "sm", variant: o = "outline", className: s }) {
	let [c, l] = e.useState(!1);
	return /* @__PURE__ */ a(V, {
		size: i,
		variant: o,
		onClick: async () => {
			try {
				await navigator.clipboard.writeText(t), l(!0), window.setTimeout(() => l(!1), 1800);
			} catch {}
		},
		className: s,
		"aria-live": "polite",
		children: c ? "✓ " + r : n
	});
}
function u2() {
	let [t, n] = e.useState(typeof navigator > "u" || navigator.onLine);
	return e.useEffect(() => {
		let e = () => n(!0), t = () => n(!1);
		return window.addEventListener("online", e), window.addEventListener("offline", t), () => {
			window.removeEventListener("online", e), window.removeEventListener("offline", t);
		};
	}, []), t;
}
function d2({ status: e, className: t }) {
	let n = u2(), r = e ?? (n ? "online" : "offline"), i = r === "online" ? "success" : r === "reconnecting" ? "warning" : "danger", s = r === "online" ? "Connected" : r === "reconnecting" ? "Reconnecting…" : "Offline";
	return /* @__PURE__ */ o("span", {
		role: "status",
		className: B(hy.connPill, t),
		children: [/* @__PURE__ */ a(l_, { tone: i }), /* @__PURE__ */ a("span", { children: s })]
	});
}
function f2({ forceShow: e = !1, className: t }) {
	return u2() && !e ? null : /* @__PURE__ */ a(d2, {
		status: "offline",
		className: t
	});
}
function p2({ items: e, onMarkAllRead: t, onItemClick: n, className: r }) {
	let i = e.filter((e) => !e.read).length;
	return /* @__PURE__ */ o("div", {
		className: B(hy.notifPanel, r),
		children: [/* @__PURE__ */ o("div", {
			style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				padding: "0 2px"
			},
			children: [/* @__PURE__ */ o("span", {
				style: {
					fontFamily: "var(--mx-font-display)",
					fontWeight: 600,
					fontSize: 15
				},
				children: ["Notifications ", i > 0 ? `(${i})` : ""]
			}), i > 0 && t && /* @__PURE__ */ a(V, {
				size: "sm",
				variant: "quiet",
				onClick: t,
				children: "Mark all read"
			})]
		}), e.length === 0 ? /* @__PURE__ */ a("p", {
			style: {
				margin: "12px 0",
				fontSize: 13,
				color: "var(--mx-color-text-subtle)",
				textAlign: "center"
			},
			children: "You’re all caught up."
		}) : e.map((e) => /* @__PURE__ */ o("div", {
			"data-unread": e.read ? void 0 : "",
			className: hy.notifItem,
			onClick: () => n?.(e.id),
			style: n ? { cursor: "pointer" } : void 0,
			children: [/* @__PURE__ */ a(l_, {
				tone: e.read ? "neutral" : e.tone ?? "accent",
				style: { marginTop: 5 }
			}), /* @__PURE__ */ o("div", {
				style: {
					flex: 1,
					minWidth: 0
				},
				children: [/* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						justifyContent: "space-between",
						gap: 8
					},
					children: [/* @__PURE__ */ a("span", {
						style: {
							fontSize: 13,
							fontWeight: 540
						},
						children: e.title
					}), /* @__PURE__ */ a("span", {
						style: {
							fontSize: 11,
							color: "var(--mx-color-text-subtle)",
							whiteSpace: "nowrap"
						},
						children: e.time
					})]
				}), e.description && /* @__PURE__ */ a("p", {
					style: {
						margin: "2px 0 0",
						fontSize: 12,
						color: "var(--mx-color-text-muted)"
					},
					children: e.description
				})]
			})]
		}, e.id))]
	});
}
function m2({ onRefresh: t, children: n, className: r }) {
	let [i, s] = e.useState(0), [c, l] = e.useState(!1), u = e.useRef(null), d = async () => {
		l(!0), s(48);
		try {
			await t();
		} finally {
			l(!1), s(0);
		}
	};
	return /* @__PURE__ */ o("div", {
		className: B(hy.ptrWrap, r),
		onPointerDown: (e) => {
			c || (u.current = e.clientY);
		},
		onPointerMove: (e) => {
			if (u.current === null || c || e.buttons === 0) return;
			let t = e.clientY - u.current;
			t > 0 && s(_t(t, 120, .6));
		},
		onPointerUp: () => {
			u.current !== null && (u.current = null, i >= 44 && !c ? d() : s(0));
		},
		onPointerCancel: () => {
			u.current = null, s(0);
		},
		children: [/* @__PURE__ */ a("div", {
			className: hy.ptrIndicator,
			style: { height: i },
			children: c ? /* @__PURE__ */ a(d_, {
				size: "xs",
				tone: "accent"
			}) : i >= 44 ? "Release to refresh" : "Pull to refresh"
		}), n]
	});
}
var h2 = {
	tableWrap: "_tableWrap_18haf_3",
	table: "_table_18haf_3",
	th: "_th_18haf_18",
	sortBtn: "_sortBtn_18haf_32",
	td: "_td_18haf_53",
	tr: "_tr_18haf_59",
	virtContainer: "_virtContainer_18haf_78",
	swipeHost: "_swipeHost_18haf_87",
	swipeActions: "_swipeActions_18haf_94",
	swipeActionBtn: "_swipeActionBtn_18haf_102",
	swipeFace: "_swipeFace_18haf_119",
	timeline: "_timeline_18haf_137",
	timelineItem: "_timelineItem_18haf_145",
	timelineDot: "_timelineDot_18haf_164",
	treeList: "_treeList_18haf_190",
	treeRow: "_treeRow_18haf_199",
	dl: "_dl_18haf_222",
	dt: "_dt_18haf_229",
	dd: "_dd_18haf_235",
	statCard: "_statCard_18haf_244",
	statValue: "_statValue_18haf_253",
	heatmapGrid: "_heatmapGrid_18haf_264",
	heatCell: "_heatCell_18haf_270",
	chartLegend: "_chartLegend_18haf_281",
	chartTooltipCard: "_chartTooltipCard_18haf_289"
};
// src/data-display/DataDisplay.tsx
function g2({ data: t, columns: n, emptyText: r = "No records to display.", selectedId: i, onRowClick: s, className: c }) {
	let [l, u] = e.useState(null), d = e.useMemo(() => l ? [...t].sort((e, t) => {
		let n = e[l.key], r = t[l.key];
		if (n === r) return 0;
		let i = typeof n == "number" && typeof r == "number" ? n - r : String(n ?? "").localeCompare(String(r ?? ""));
		return l.dir === "asc" ? i : -i;
	}) : t, [t, l]), f = (e) => {
		u((t) => t?.key === e ? t.dir === "asc" ? {
			key: e,
			dir: "desc"
		} : null : {
			key: e,
			dir: "asc"
		});
	};
	return /* @__PURE__ */ a("div", {
		className: B(h2.tableWrap, c),
		children: /* @__PURE__ */ o("table", {
			className: h2.table,
			children: [/* @__PURE__ */ a("thead", { children: /* @__PURE__ */ a("tr", { children: n.map((e) => {
				let t = l?.key === e.key ? l.dir : void 0;
				return /* @__PURE__ */ a("th", {
					className: h2.th,
					style: { textAlign: e.align ?? "start" },
					"aria-sort": t === "asc" ? "ascending" : t === "desc" ? "descending" : e.sortable ? "none" : void 0,
					children: e.sortable ? /* @__PURE__ */ o("button", {
						type: "button",
						onClick: () => f(e.key),
						className: h2.sortBtn,
						children: [/* @__PURE__ */ a("span", { children: e.header }), /* @__PURE__ */ a("span", {
							"aria-hidden": "true",
							children: t === "asc" ? "↑" : t === "desc" ? "↓" : "↕"
						})]
					}) : e.header
				}, e.key);
			}) }) }), /* @__PURE__ */ a("tbody", { children: d.length === 0 ? /* @__PURE__ */ a("tr", { children: /* @__PURE__ */ a("td", {
				colSpan: n.length,
				className: h2.td,
				style: {
					textAlign: "center",
					color: "var(--mx-color-text-subtle)",
					padding: 24
				},
				children: r
			}) }) : d.map((e) => /* @__PURE__ */ a("tr", {
				"data-selected": i === e.id ? "" : void 0,
				onClick: s ? () => s(e) : void 0,
				style: s ? { cursor: "pointer" } : void 0,
				className: h2.tr,
				children: n.map((t) => /* @__PURE__ */ a("td", {
					className: h2.td,
					style: { textAlign: t.align ?? "start" },
					children: t.render ? t.render(e) : String(e[t.key] ?? "")
				}, t.key))
			}, e.id)) })]
		})
	});
}
var _2 = g2;
function e4({ items: t, itemHeight: n, height: r, overscan: i = 4, renderItem: o, className: s }) {
	let [c, l] = e.useState(0), u = t.length * n, d = Math.max(0, Math.floor(c / n) - i), f = Math.min(t.length, Math.ceil((c + r) / n) + i);
	return /* @__PURE__ */ a("div", {
		className: B(h2.virtContainer, s),
		style: { height: r },
		onScroll: (e) => l(e.currentTarget.scrollTop),
		role: "list",
		children: /* @__PURE__ */ a("div", {
			style: {
				height: u,
				position: "relative"
			},
			children: t.slice(d, f).map((e, t) => {
				let r = d + t;
				return /* @__PURE__ */ a("div", {
					role: "listitem",
					style: {
						position: "absolute",
						top: r * n,
						left: 0,
						right: 0,
						height: n
					},
					children: o(e, r)
				}, r);
			})
		})
	});
}
var t4 = id;
function n4({ title: t, subtitle: n, actionLabel: r = "Archive", actionTone: i = "danger", onAction: s, className: c }) {
	let [l, u] = e.useState(0), [d, f] = e.useState(!1), p = e.useRef(null);
	return /* @__PURE__ */ o("div", {
		className: B(h2.swipeHost, c),
		children: [/* @__PURE__ */ a("div", {
			className: h2.swipeActions,
			children: /* @__PURE__ */ a("button", {
				type: "button",
				"data-tone": i,
				onClick: () => {
					u(0), s();
				},
				className: h2.swipeActionBtn,
				children: r
			})
		}), /* @__PURE__ */ o("div", {
			"data-dragging": d ? "" : void 0,
			className: h2.swipeFace,
			style: { transform: `translate3d(${l}px, 0, 0)` },
			onPointerDown: (e) => {
				p.current = e.clientX - l, f(!0);
			},
			onPointerMove: (e) => {
				if (p.current === null || e.buttons === 0) return;
				let t = e.clientX - p.current;
				u(t < -88 ? -88 + _t(t + 88, 60) : Math.min(0, t));
			},
			onPointerUp: () => {
				p.current = null, f(!1), u((e) => e < -44 ? -84 : 0);
			},
			onPointerCancel: () => {
				p.current = null, f(!1), u(0);
			},
			children: [/* @__PURE__ */ o("div", {
				style: { minWidth: 0 },
				children: [/* @__PURE__ */ a("div", {
					style: {
						fontSize: 14,
						fontWeight: 540
					},
					children: t
				}), n && /* @__PURE__ */ a("div", {
					style: {
						fontSize: 12,
						color: "var(--mx-color-text-muted)"
					},
					children: n
				})]
			}), /* @__PURE__ */ a(V, {
				size: "sm",
				variant: "quiet",
				onClick: s,
				children: r
			})]
		})]
	});
}
function r4({ items: e, lineWidth: t = 1, className: n }) {
	return /* @__PURE__ */ a("ol", {
		className: B(h2.timeline, n),
		style: { "--mx-timeline-line-width": `${t}px` },
		children: e.map((e) => /* @__PURE__ */ o("li", {
			className: h2.timelineItem,
			children: [/* @__PURE__ */ a("span", {
				"data-tone": e.tone ?? "accent",
				className: h2.timelineDot,
				"aria-hidden": "true"
			}), /* @__PURE__ */ o("div", {
				style: {
					flex: 1,
					minWidth: 0
				},
				children: [/* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						justifyContent: "space-between",
						gap: 8
					},
					children: [/* @__PURE__ */ a("span", {
						style: {
							fontSize: 14,
							fontWeight: 540
						},
						children: e.title
					}), /* @__PURE__ */ a("span", {
						style: {
							fontSize: 11,
							color: "var(--mx-color-text-subtle)",
							whiteSpace: "nowrap"
						},
						children: e.time
					})]
				}), e.description && /* @__PURE__ */ a("p", {
					style: {
						margin: "3px 0 0",
						fontSize: 13,
						color: "var(--mx-color-text-muted)"
					},
					children: e.description
				})]
			})]
		}, e.id))
	});
}
var i4 = r4;
function a4({ nodes: t, selectedId: n, onSelect: r, defaultExpanded: i = [], className: s }) {
	let [c, l] = e.useState(() => new Set(i)), u = (e) => {
		l((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, d = (e, t) => /* @__PURE__ */ a("ul", {
		role: t === 0 ? "tree" : "group",
		className: h2.treeList,
		children: e.map((e) => {
			let i = !!e.children?.length, s = c.has(e.id);
			return /* @__PURE__ */ o("li", {
				role: "treeitem",
				"aria-expanded": i ? s : void 0,
				"aria-selected": n === e.id,
				children: [/* @__PURE__ */ o("button", {
					type: "button",
					"data-selected": n === e.id ? "" : void 0,
					className: h2.treeRow,
					style: { paddingInlineStart: 10 + t * 16 },
					onClick: () => {
						i && u(e.id), r?.(e);
					},
					children: [
						/* @__PURE__ */ a("span", {
							style: {
								width: 14,
								textAlign: "center",
								opacity: .6
							},
							"aria-hidden": "true",
							children: i ? s ? "▾" : "▸" : "·"
						}),
						e.icon,
						/* @__PURE__ */ a("span", { children: e.label })
					]
				}), i && s && d(e.children, t + 1)]
			}, e.id);
		})
	});
	return /* @__PURE__ */ a("div", {
		className: s,
		children: d(t, 0)
	});
}
function o4({ items: e, className: t }) {
	return /* @__PURE__ */ a("dl", {
		className: B(h2.dl, t),
		children: e.map((e, t) => /* @__PURE__ */ o("div", { children: [/* @__PURE__ */ a("dt", {
			className: h2.dt,
			children: e.term
		}), /* @__PURE__ */ a("dd", {
			className: h2.dd,
			children: e.detail
		})] }, t))
	});
}
function s4({ label: e, value: t, delta: n, deltaTone: r = "success", sparkline: i, className: s }) {
	return /* @__PURE__ */ o("div", {
		className: B(h2.statCard, s),
		children: [/* @__PURE__ */ o("div", {
			style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: 8
			},
			children: [/* @__PURE__ */ a("span", {
				style: {
					fontSize: 13,
					color: "var(--mx-color-text-muted)"
				},
				children: e
			}), n && /* @__PURE__ */ a(_u, {
				size: "sm",
				tone: r,
				children: n
			})]
		}), /* @__PURE__ */ o("div", {
			style: {
				display: "flex",
				alignItems: "flex-end",
				justifyContent: "space-between",
				gap: 12
			},
			children: [/* @__PURE__ */ a("span", {
				className: h2.statValue,
				children: t
			}), i && /* @__PURE__ */ a(_m, { data: i })]
		})]
	});
}
function c4(e) {
	return /* @__PURE__ */ a(mm, {
		...e,
		variant: "area"
	});
}
var l4 = f_;
function u4({ value: e, min: t = 0, max: n = 100, label: r, unit: i = "%", size: s = 152, className: c }) {
	let l = Math.max(0, Math.min(1, (e - t) / Math.max(1, n - t))), u = s * .38, d = s / 2, f = s * .58, p = Math.PI * u;
	return /* @__PURE__ */ a("div", {
		role: "meter",
		"aria-label": r ?? "Gauge",
		"aria-valuemin": t,
		"aria-valuemax": n,
		"aria-valuenow": e,
		className: c,
		style: {
			display: "inline-flex",
			flexDirection: "column",
			alignItems: "center"
		},
		children: /* @__PURE__ */ o("svg", {
			width: s,
			height: s * .68,
			viewBox: `0 0 ${s} ${s * .68}`,
			children: [
				/* @__PURE__ */ a("path", {
					d: `M ${d - u} ${f} A ${u} ${u} 0 0 1 ${d + u} ${f}`,
					fill: "none",
					stroke: "var(--mx-color-surface-highlight)",
					strokeWidth: 12,
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ a("path", {
					d: `M ${d - u} ${f} A ${u} ${u} 0 0 1 ${d + u} ${f}`,
					fill: "none",
					stroke: "var(--mx-color-accent)",
					strokeWidth: 12,
					strokeLinecap: "round",
					strokeDasharray: `${p * l} ${p}`,
					style: { transition: "stroke-dasharray 360ms var(--mx-ease-out)" }
				}),
				/* @__PURE__ */ o("text", {
					x: d,
					y: f - 6,
					textAnchor: "middle",
					fill: "var(--mx-color-text)",
					style: {
						fontFamily: "var(--mx-font-display)",
						fontSize: 22,
						fontWeight: 600,
						fontVariantNumeric: "tabular-nums"
					},
					children: [Math.round(e), i]
				}),
				r && /* @__PURE__ */ a("text", {
					x: d,
					y: f + 14,
					textAnchor: "middle",
					fill: "var(--mx-color-text-muted)",
					style: { fontSize: 11 },
					children: r
				})
			]
		})
	});
}
function d4({ values: e, columns: t = 7, ariaLabel: n = "Activity heatmap", className: r }) {
	let i = Math.max(1, ...e);
	return /* @__PURE__ */ a("div", {
		role: "img",
		"aria-label": n,
		className: B(h2.heatmapGrid, r),
		style: { gridTemplateColumns: `repeat(${t}, minmax(0, 1fr))` },
		children: e.map((e, t) => {
			let n = Math.max(0, Math.min(1, e / i)), r = n === 0 ? "var(--mx-color-surface-interactive)" : `color-mix(in oklch, var(--mx-color-accent) ${Math.round(18 + n * 82)}%, var(--mx-color-surface-interactive))`;
			return /* @__PURE__ */ a("div", {
				title: `${e}`,
				className: h2.heatCell,
				style: { background: r }
			}, t);
		})
	});
}
function f4(e) {
	return /* @__PURE__ */ a(d4, {
		...e,
		columns: 14
	});
}
function p4({ items: e, className: t }) {
	return /* @__PURE__ */ a("div", {
		className: B(h2.chartLegend, t),
		children: e.map((e) => /* @__PURE__ */ o("span", {
			style: {
				display: "inline-flex",
				alignItems: "center",
				gap: 6
			},
			children: [
				/* @__PURE__ */ a("span", {
					style: {
						width: 8,
						height: 8,
						borderRadius: "50%",
						background: e.color
					},
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ a("span", { children: e.label }),
				e.value && /* @__PURE__ */ a("strong", {
					style: { color: "var(--mx-color-text)" },
					children: e.value
				})
			]
		}, e.label))
	});
}
function m4({ title: e, items: t, className: n }) {
	return /* @__PURE__ */ o("div", {
		className: B(h2.chartTooltipCard, n),
		children: [/* @__PURE__ */ a("span", {
			style: {
				color: "var(--mx-color-text-subtle)",
				fontWeight: 540
			},
			children: e
		}), t.map((e) => /* @__PURE__ */ o("span", {
			style: {
				display: "inline-flex",
				alignItems: "center",
				gap: 6
			},
			children: [
				e.color && /* @__PURE__ */ a("span", { style: {
					width: 8,
					height: 8,
					borderRadius: "50%",
					background: e.color
				} }),
				/* @__PURE__ */ o("span", { children: [e.label, ":"] }),
				/* @__PURE__ */ a("strong", {
					style: { color: "var(--mx-color-text)" },
					children: e.value
				})
			]
		}, e.label))]
	});
}
var Z = {
	zoomStage: "_zoomStage_1yr8n_3",
	zoomImg: "_zoomImg_1yr8n_14",
	compareWrap: "_compareWrap_1yr8n_22",
	compareLayer: "_compareLayer_1yr8n_31",
	compareOverlay: "_compareOverlay_1yr8n_38",
	compareHandle: "_compareHandle_1yr8n_44",
	resizable: "_resizable_1yr8n_75",
	resizeHandle: "_resizeHandle_1yr8n_84",
	scrollProgressTrack: "_scrollProgressTrack_1yr8n_113",
	scrollProgressBar: "_scrollProgressBar_1yr8n_122",
	scrollShadow: "_scrollShadow_1yr8n_129",
	dragItem: "_dragItem_1yr8n_136",
	dragMain: "_dragMain_1yr8n_157",
	dragLabelGroup: "_dragLabelGroup_1yr8n_165",
	dragGrip: "_dragGrip_1yr8n_173",
	dragCopy: "_dragCopy_1yr8n_179",
	dragLabel: "_dragLabel_1yr8n_165",
	dragActions: "_dragActions_1yr8n_198",
	dragMeta: "_dragMeta_1yr8n_205",
	kanban: "_kanban_1yr8n_216",
	kanbanCol: "_kanbanCol_1yr8n_222",
	kanbanCard: "_kanbanCard_1yr8n_232",
	floatingToolbar: "_floatingToolbar_1yr8n_244 mx-ink",
	emojiGrid: "_emojiGrid_1yr8n_258",
	emojiBtn: "_emojiBtn_1yr8n_270",
	reactionGlyph: "_reactionGlyph_1yr8n_307"
}, h4 = lh, g4 = ph, _4 = ph, e3 = hh;
function t3({ src: t, alt: n, scale: r = 2.1, className: i }) {
	let [o, s] = e.useState(!1), [c, l] = e.useState("50% 50%"), u = (e) => {
		let t = e.currentTarget.getBoundingClientRect(), n = (e.clientX - t.left) / t.width * 100, r = (e.clientY - t.top) / t.height * 100;
		l(`${n.toFixed(1)}% ${r.toFixed(1)}%`);
	};
	return /* @__PURE__ */ a("div", {
		role: "button",
		tabIndex: 0,
		"aria-label": o ? `Zoom out ${n}` : `Zoom in ${n}`,
		"aria-pressed": o,
		"data-zoomed": o ? "" : void 0,
		className: B(Z.zoomStage, i),
		onClick: (e) => {
			u(e), s((e) => !e);
		},
		onPointerMove: (e) => {
			o && u(e);
		},
		onKeyDown: (e) => {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), s((e) => !e)), e.key === "Escape" && s(!1);
		},
		children: /* @__PURE__ */ a("img", {
			src: t,
			alt: n,
			className: Z.zoomImg,
			style: {
				transformOrigin: c,
				transform: o ? `scale(${r})` : "scale(1)"
			}
		})
	});
}
function n3({ beforeSrc: t, afterSrc: n, beforeAlt: r = "Before", afterAlt: i = "After", initialPosition: s = 50, height: c = 240, className: l }) {
	let [u, d] = e.useState(s), f = e.useRef(null), p = (e) => {
		let t = f.current?.getBoundingClientRect();
		t && d(Math.max(4, Math.min(96, (e - t.left) / t.width * 100)));
	};
	return /* @__PURE__ */ o("div", {
		ref: f,
		className: B(Z.compareWrap, l),
		style: { height: c },
		onPointerDown: (e) => {
			e.currentTarget.setPointerCapture(e.pointerId), p(e.clientX);
		},
		onPointerMove: (e) => {
			e.buttons > 0 && p(e.clientX);
		},
		children: [
			/* @__PURE__ */ a("img", {
				src: n,
				alt: i,
				className: Z.compareLayer,
				draggable: !1
			}),
			/* @__PURE__ */ a("div", {
				className: Z.compareOverlay,
				style: { clipPath: `inset(0 ${100 - u}% 0 0)` },
				children: /* @__PURE__ */ a("img", {
					src: t,
					alt: r,
					className: Z.compareLayer,
					draggable: !1
				})
			}),
			/* @__PURE__ */ a("div", {
				role: "slider",
				tabIndex: 0,
				"aria-label": "Comparison position",
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": Math.round(u),
				className: Z.compareHandle,
				style: { left: `${u}%` },
				onKeyDown: (e) => {
					e.key === "ArrowLeft" && d((e) => Math.max(4, e - 4)), e.key === "ArrowRight" && d((e) => Math.min(96, e + 4));
				}
			})
		]
	});
}
function r3({ left: t, right: n, defaultRatio: r = 42, minRatio: i = 20, maxRatio: s = 80, height: c = 220, className: l }) {
	let [u, d] = e.useState(r), f = e.useRef(null), p = (e) => {
		let t = f.current?.getBoundingClientRect();
		if (!t) return;
		let n = (e - t.left) / t.width * 100;
		d(Math.max(i, Math.min(s, n)));
	};
	return /* @__PURE__ */ o("div", {
		ref: f,
		className: B(Z.resizable, l),
		style: { height: c },
		children: [
			/* @__PURE__ */ a("div", {
				style: {
					width: `${u}%`,
					minWidth: 0,
					overflow: "auto",
					padding: 14
				},
				children: t
			}),
			/* @__PURE__ */ a("button", {
				type: "button",
				role: "separator",
				"aria-orientation": "vertical",
				"aria-label": "Resize panels",
				"aria-valuemin": i,
				"aria-valuemax": s,
				"aria-valuenow": Math.round(u),
				className: Z.resizeHandle,
				onPointerDown: (e) => {
					e.currentTarget.setPointerCapture(e.pointerId), p(e.clientX);
				},
				onPointerMove: (e) => {
					e.buttons > 0 && p(e.clientX);
				},
				onKeyDown: (e) => {
					e.key === "ArrowLeft" && d((e) => Math.max(i, e - 4)), e.key === "ArrowRight" && d((e) => Math.min(s, e + 4));
				}
			}),
			/* @__PURE__ */ a("div", {
				style: {
					flex: 1,
					minWidth: 0,
					overflow: "auto",
					padding: 14
				},
				children: n
			})
		]
	});
}
function i3({ progress: t, className: n }) {
	let [r, i] = e.useState(0);
	e.useEffect(() => {
		if (t !== void 0) return;
		let e = () => {
			let e = document.documentElement.scrollHeight - window.innerHeight;
			i(e > 0 ? Math.min(1, Math.max(0, window.scrollY / e)) : 0);
		};
		return e(), window.addEventListener("scroll", e, { passive: !0 }), () => window.removeEventListener("scroll", e);
	}, [t]);
	let o = t ?? r;
	return /* @__PURE__ */ a("div", {
		role: "progressbar",
		"aria-label": "Reading progress",
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": Math.round(o * 100),
		className: B(Z.scrollProgressTrack, n),
		children: /* @__PURE__ */ a("div", {
			className: Z.scrollProgressBar,
			style: { transform: `scaleX(${o})` }
		})
	});
}
function a3({ maxHeight: e = 220, className: t, children: n, ...r }) {
	return /* @__PURE__ */ a("div", {
		...r,
		className: B(Z.scrollShadow, t),
		style: {
			maxHeight: e,
			...r.style
		},
		children: n
	});
}
function o3({ items: t, onReorder: n, layout: r = "list", className: i }) {
	let [s, c] = e.useState(null), l = (e, r) => {
		if (r < 0 || r >= t.length || e === r) return;
		let i = [...t], [a] = i.splice(e, 1);
		i.splice(r, 0, a), n(i);
	};
	return /* @__PURE__ */ a("div", {
		role: "list",
		className: i,
		style: r === "grid" ? {
			display: "grid",
			gridTemplateColumns: "repeat(auto-fill, minmax(min(210px, 100%), 1fr))",
			gap: 10,
			width: "100%"
		} : {
			display: "flex",
			flexDirection: "column",
			gap: 8,
			width: "100%"
		},
		children: t.map((e, n) => /* @__PURE__ */ a("div", {
			role: "listitem",
			draggable: !0,
			"data-layout": r,
			"data-dragging": s === n ? "" : void 0,
			onDragStart: () => c(n),
			onDragOver: (e) => e.preventDefault(),
			onDrop: () => {
				s !== null && l(s, n), c(null);
			},
			onDragEnd: () => c(null),
			className: Z.dragItem,
			children: /* @__PURE__ */ o("div", {
				className: Z.dragMain,
				children: [/* @__PURE__ */ o("span", {
					className: Z.dragLabelGroup,
					children: [/* @__PURE__ */ a("span", {
						className: Z.dragGrip,
						"aria-hidden": "true",
						children: "⋮⋮"
					}), /* @__PURE__ */ o("span", {
						className: Z.dragCopy,
						children: [/* @__PURE__ */ a("span", {
							className: Z.dragLabel,
							children: e.label
						}), r === "grid" && e.meta != null && /* @__PURE__ */ a("span", {
							className: Z.dragMeta,
							children: e.meta
						})]
					})]
				}), /* @__PURE__ */ o("span", {
					className: Z.dragActions,
					children: [
						r === "list" && e.meta != null && /* @__PURE__ */ a("span", {
							className: Z.dragMeta,
							children: e.meta
						}),
						/* @__PURE__ */ a(V, {
							size: "sm",
							variant: "quiet",
							disabled: n === 0,
							"aria-label": "Move up",
							onClick: () => l(n, n - 1),
							children: "↑"
						}),
						/* @__PURE__ */ a(V, {
							size: "sm",
							variant: "quiet",
							disabled: n === t.length - 1,
							"aria-label": "Move down",
							onClick: () => l(n, n + 1),
							children: "↓"
						})
					]
				})]
			})
		}, e.id))
	});
}
function s3(e) {
	return /* @__PURE__ */ a(o3, {
		...e,
		layout: "grid"
	});
}
function c3({ columns: t, onMoveCard: n, className: r }) {
	let i = e.useRef(null);
	return /* @__PURE__ */ a("div", {
		className: B(Z.kanban, r),
		children: t.map((e, r) => /* @__PURE__ */ o("div", {
			className: Z.kanbanCol,
			onDragOver: (e) => e.preventDefault(),
			onDrop: () => {
				i.current && i.current.fromColId !== e.id && n(i.current.cardId, i.current.fromColId, e.id), i.current = null;
			},
			children: [/* @__PURE__ */ o("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					padding: "0 2px"
				},
				children: [/* @__PURE__ */ a("span", {
					style: {
						fontSize: 13,
						fontWeight: 600
					},
					children: e.title
				}), /* @__PURE__ */ a("span", {
					style: {
						fontSize: 11,
						color: "var(--mx-color-text-subtle)",
						fontVariantNumeric: "tabular-nums"
					},
					children: e.cards.length
				})]
			}), e.cards.map((s) => /* @__PURE__ */ o("div", {
				draggable: !0,
				onDragStart: () => {
					i.current = {
						cardId: s.id,
						fromColId: e.id
					};
				},
				className: Z.kanbanCard,
				children: [/* @__PURE__ */ a("span", {
					style: { fontWeight: 540 },
					children: s.title
				}), /* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 6
					},
					children: [/* @__PURE__ */ a("span", {
						style: {
							fontSize: 11,
							color: "var(--mx-color-text-subtle)"
						},
						children: s.tag ?? ""
					}), /* @__PURE__ */ o("span", {
						style: {
							display: "inline-flex",
							gap: 2
						},
						children: [r > 0 && /* @__PURE__ */ a(V, {
							size: "sm",
							variant: "quiet",
							"aria-label": `Move ${s.title} left`,
							onClick: () => n(s.id, e.id, t[r - 1].id),
							children: "←"
						}), r < t.length - 1 && /* @__PURE__ */ a(V, {
							size: "sm",
							variant: "quiet",
							"aria-label": `Move ${s.title} right`,
							onClick: () => n(s.id, e.id, t[r + 1].id),
							children: "→"
						})]
					})]
				})]
			}, s.id))]
		}, e.id))
	});
}
function l3({ actions: e, ariaLabel: t = "Toolbar", className: n }) {
	return /* @__PURE__ */ a("div", {
		role: "toolbar",
		"aria-label": t,
		className: B(Z.floatingToolbar, n),
		children: e.map((e) => /* @__PURE__ */ o(V, {
			size: "sm",
			variant: e.active ? "primary" : "ghost",
			onClick: e.onClick,
			"aria-pressed": e.active,
			children: [e.icon, e.label]
		}, e.id))
	});
}
var u3 = l3, d3 = sc.map((e) => ({
	id: e.id,
	label: e.label,
	icon: /* @__PURE__ */ a(lc, {
		def: e,
		size: 18
	})
}));
function f3({ onSelect: e, value: t, items: n = d3, className: r }) {
	return /* @__PURE__ */ a("div", {
		className: B(Z.emojiGrid, r),
		role: "grid",
		"aria-label": "Reaction picker",
		children: n.map((n) => {
			let r = t === n.id;
			return /* @__PURE__ */ a("button", {
				type: "button",
				title: n.label,
				"aria-label": n.label,
				"aria-pressed": t === void 0 ? void 0 : r,
				"data-selected": r ? "" : void 0,
				onClick: () => e(n.id),
				className: Z.emojiBtn,
				children: n.icon
			}, n.id);
		})
	});
}
function p3({ items: e, onToggle: t, className: n }) {
	return /* @__PURE__ */ a("div", {
		role: "group",
		"aria-label": "Reactions",
		className: n,
		style: {
			display: "inline-flex",
			flexWrap: "wrap",
			gap: 6
		},
		children: e.map((e) => {
			let n = cc.get(e.emoji), r = e.icon ?? (n ? /* @__PURE__ */ a(lc, {
				def: n,
				size: 15
			}) : e.emoji);
			return /* @__PURE__ */ o(V, {
				size: "sm",
				variant: e.reacted ? "primary" : "neutral",
				"aria-label": e.label ? `${e.label}, ${e.count}` : n ? `${n.label}, ${e.count}` : void 0,
				"aria-pressed": e.reacted,
				onClick: () => t(e.emoji),
				children: [/* @__PURE__ */ a("span", {
					className: Z.reactionGlyph,
					"aria-hidden": "true",
					children: r
				}), /* @__PURE__ */ a("span", {
					style: { fontVariantNumeric: "tabular-nums" },
					children: e.count
				})]
			}, e.emoji);
		})
	});
}
function m3({ url: t, title: n = "Share", trigger: r, onShare: i }) {
	let [s, c] = e.useState(!1);
	return /* @__PURE__ */ o(U.Root, { children: [/* @__PURE__ */ a(U.Trigger, { render: r }), /* @__PURE__ */ a(U.Portal, { children: /* @__PURE__ */ a(U.Positioner, {
		sideOffset: 12,
		children: /* @__PURE__ */ o(U.Popup, {
			style: { width: 280 },
			children: [
				/* @__PURE__ */ a(U.Title, { children: n }),
				/* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						gap: 8,
						marginTop: 10
					},
					children: [/* @__PURE__ */ a("input", {
						type: "text",
						readOnly: !0,
						value: t,
						"aria-label": "Share URL",
						style: {
							flex: 1,
							minWidth: 0,
							height: 36,
							padding: "0 10px",
							border: 0,
							borderRadius: "var(--mx-radius-sm)",
							background: "var(--mx-color-surface-inset)",
							color: "var(--mx-color-text-muted)",
							fontSize: 12
						}
					}), /* @__PURE__ */ a(V, {
						size: "sm",
						variant: "primary",
						onClick: async () => {
							try {
								await navigator.clipboard.writeText(t), c(!0), i?.("copy"), setTimeout(() => c(!1), 1800);
							} catch {}
						},
						children: s ? "Copied" : "Copy"
					})]
				}),
				/* @__PURE__ */ a("div", {
					style: {
						display: "flex",
						gap: 6,
						marginTop: 10
					},
					children: [
						"Messages",
						"Email",
						"X"
					].map((e) => /* @__PURE__ */ a(V, {
						size: "sm",
						variant: "outline",
						onClick: () => i?.(e),
						children: e
					}, e))
				})
			]
		})
	}) })] });
}
var h3 = {
	host: "_host_hptfa_2 mx-ink",
	body: "_body_hptfa_11",
	skin: "_skin_hptfa_12",
	clip: "_clip_hptfa_20",
	trigger: "_trigger_hptfa_21",
	activity: "_activity_hptfa_22",
	copy: "_copy_hptfa_48",
	title: "_title_hptfa_58",
	sub: "_sub_hptfa_66",
	departing: "_departing_hptfa_76",
	mark: "_mark_hptfa_84",
	turn: "_turn_hptfa_124",
	detail: "_detail_hptfa_105"
}, g3 = (e) => Math.min(1, Math.max(0, e));
function _3(t, n = .46) {
	let [r, i] = e.useState(t), a = os(i, {
		response: n,
		dampingRatio: .86
	}), o = e.useRef(!0), s = z() === "reduced";
	return e.useLayoutEffect(() => {
		o.current || s ? (o.current = !1, a.setImmediate(t)) : a.stateRef.current.target !== t && a.animateTo(t);
	}, [
		t,
		s,
		a.animateTo,
		a.setImmediate,
		a.stateRef
	]), {
		value: r,
		...a
	};
}
function e6(e, t, n) {
	let r = g3(1 - t / 10), i = 1.12 * r, a = 22 * (1 - Math.cos(i)), o = 22 * Math.sin(i), s = e - a, c = e + t + a, l = e + t / 2, u = (14 + Math.max(0, -t) * .24) * r * r, d = (c - s) * .24, f = Math.min(o - u, d * Math.cos(i) / Math.sin(i));
	return [1, -1].map((e, t) => (t ? "L" : "M") + s + " " + (n + e * o) + " C" + (s + d) + " " + (n + e * (o - f)) + " " + (l - d) + " " + (n + e * u) + " " + l + " " + (n + e * u) + " S" + (c - d) + " " + (n + e * (o - f)) + " " + c + " " + (n + e * o) + " L" + (c + 3) + " " + (n + e * o) + " V" + n + " H" + (s - 3) + " Z").join(" ");
}
function t6({ state: t, title: n, subtitle: r, progress: s }) {
	let c = e.useRef({
		state: t,
		title: n,
		subtitle: r
	}), [l, u] = e.useState(), d = _3(1, .34), f = z() === "reduced";
	e.useLayoutEffect(() => {
		let e = c.current;
		e.state === t || f || e.title === n && e.subtitle === r || (u(e), d.setImmediate(0), d.animateTo(1, { onComplete: () => u(void 0) })), c.current = {
			state: t,
			title: n,
			subtitle: r
		};
	}, [
		t,
		n,
		r,
		f,
		d.setImmediate,
		d.animateTo
	]);
	let p = g3(d.value);
	return /* @__PURE__ */ o(i, { children: [
		l && p < 1 && /* @__PURE__ */ o("span", {
			"aria-hidden": "true",
			className: h3.departing,
			style: {
				opacity: 1 - p,
				transform: "scale(" + (1 - .12 * p) + ")"
			},
			children: [l.title, /* @__PURE__ */ a("span", {
				className: h3.sub,
				children: l.subtitle
			})]
		}),
		/* @__PURE__ */ a("span", {
			className: h3.title,
			"aria-live": "polite",
			style: {
				opacity: p,
				transform: "scale(" + (.9 + p * .1 + s * .095) + ")"
			},
			children: n
		}),
		r != null && /* @__PURE__ */ a("span", {
			className: h3.sub,
			style: { opacity: p },
			children: r
		})
	] });
}
function n6({ state: t, title: n, subtitle: r, actions: s, secondary: c, onClick: l, className: u, onExpandedChange: d }) {
	let f = z(), p = t === "expanded", [m, h] = e.useState(), g = !!d, _ = g || l ? p : m ?? p;
	e.useLayoutEffect(() => h(void 0), [t]);
	let v = (e) => {
		g ? d(e) : l ? e !== _ && l() : h(e);
	}, y = e.useRef(null), b = e.useRef(null), x = e.useRef(null), S = e.useRef(null), [C, w] = e.useState({
		room: 350,
		compact: 200,
		extra: 0
	});
	e.useLayoutEffect(() => {
		let e = () => {
			if (!y.current || !S.current || !x.current) return;
			let e = y.current.clientWidth, t = Array.from(S.current.children).filter((e) => !e.hasAttribute("aria-hidden")), n = Math.max(144, t.reduce((e, t) => e + t.scrollWidth, 71 + (t.length - 1) * 18)), r = x.current.offsetHeight;
			w((t) => {
				let i = e > 0 ? e : t.room;
				return t.room === i && t.compact === n && t.extra === r ? t : {
					room: i,
					compact: n,
					extra: r
				};
			});
		}, t = typeof ResizeObserver < "u" ? new ResizeObserver(e) : null;
		for (let e of [
			y,
			x,
			S
		]) e.current && t?.observe(e.current);
		let n = new MutationObserver(e);
		return S.current && n.observe(S.current, {
			childList: !0,
			characterData: !0,
			subtree: !0
		}), e(), () => {
			t?.disconnect(), n.disconnect();
		};
	}, []);
	let T = e.useRef(c);
	e.useLayoutEffect(() => {
		c && (T.current = c);
	}, [c]);
	let E = _3(+_), D = g3(E.value), O = g3(_3(+!!c).value), k = c ?? (O > 0 ? T.current : void 0), A = O * (1 - D), [j, M] = e.useState(!1), N = _3(+j, .18).value, P = _3(Math.max(0, Math.min(C.compact, C.room - 56 * O))).value, F = _3(C.extra).value, I = Math.min(350, C.room), L = Math.max(0, Math.min(C.room - 56 * A, P + (I - P) * E.value)), ee = Math.max(42, 48 + (20 + F) * E.value), te = 24 + 11 * D, ne = 62 * A - 50, re = L + ne + 22, ie = 24 + 10 * D, ae = g3((D - .23) / .77), R = e.useRef(null), oe = e.useRef(!1);
	function se(e, t = !1) {
		let n = R.current;
		if (!n || n.id !== e.pointerId || (R.current = null, M(!1), !n.moved)) return;
		oe.current = !0;
		let r = e.timeStamp - n.at < 85 && !t ? n.speed : 0, i = t ? _ : n.last + r * .12 > .5;
		i !== _ && v(i), E.animateTo(+(g || l ? _ : i), { velocity: r });
	}
	return /* @__PURE__ */ a("div", {
		ref: y,
		className: [h3.host, u].filter(Boolean).join(" "),
		"data-motion": f,
		onKeyDown: (e) => {
			e.key === "Escape" && _ && (e.stopPropagation(), b.current?.focus(), v(!1));
		},
		children: /* @__PURE__ */ o("div", {
			className: h3.body,
			style: {
				width: L,
				height: ee,
				marginRight: 56 * A,
				transform: "scale(" + (1 - N * .032) + "," + (1 - N * .052) + ")"
			},
			children: [
				/* @__PURE__ */ o("svg", {
					"aria-hidden": "true",
					className: h3.skin,
					width: L + 56 * A,
					height: ee,
					children: [/* @__PURE__ */ a("rect", {
						width: L,
						height: ee,
						rx: te
					}), O > 0 && /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("circle", {
						cx: re,
						cy: ie,
						r: 22
					}), f === "liquid" && ne > -17 && ne < 10 && /* @__PURE__ */ a("path", { d: e6(L, ne, ie) })] })]
				}),
				/* @__PURE__ */ o("div", {
					className: h3.clip,
					style: { borderRadius: te },
					children: [/* @__PURE__ */ o("button", {
						type: "button",
						ref: b,
						className: h3.trigger,
						"aria-expanded": _,
						style: {
							height: 2 * ie,
							paddingRight: 17 + Math.max(0, 52 - 62 * A) * O
						},
						onPointerDown: (e) => {
							e.isPrimary && e.button === 0 && (oe.current = !1, M(!0), e.currentTarget.setPointerCapture(e.pointerId), R.current = {
								id: e.pointerId,
								start: e.clientY,
								origin: D,
								moved: !1,
								last: D,
								at: e.timeStamp,
								speed: 0
							});
						},
						onPointerMove: (e) => {
							let t = R.current;
							if (!t || t.id !== e.pointerId) return;
							let n = e.clientY - t.start;
							if (!t.moved && Math.abs(n) < 5) return;
							t.moved = !0;
							let r = t.origin + n / Math.max(72, C.extra + 20), i = g3(r) + _t(r - g3(r), .13);
							t.speed = Math.max(-3, Math.min(3, (i - t.last) * 1e3 / Math.max(8, e.timeStamp - t.at))), t.at = e.timeStamp, t.last = i, f !== "reduced" && E.setImmediate(i);
						},
						onPointerUp: (e) => se(e),
						onPointerCancel: (e) => se(e, !0),
						onLostPointerCapture: (e) => se(e, !0),
						onClick: (e) => {
							e.detail && oe.current || (g ? (v(!_), l?.()) : l ? l() : v(!_));
						},
						children: [/* @__PURE__ */ a("span", {
							"aria-hidden": "true",
							className: h3.mark,
							"data-state": t,
							children: t === "success" ? "✓" : t === "loading" ? null : [
								7,
								15,
								21,
								12,
								6
							].map((e, t) => /* @__PURE__ */ a("i", { style: { height: e } }, t))
						}), /* @__PURE__ */ a("span", {
							ref: S,
							className: h3.copy,
							"aria-live": "off",
							children: /* @__PURE__ */ a(t6, {
								state: t,
								title: n,
								subtitle: r,
								progress: D
							})
						})]
					}), /* @__PURE__ */ a("div", {
						ref: x,
						className: h3.detail,
						inert: !_,
						"aria-hidden": !_,
						style: {
							width: I,
							opacity: ae,
							transform: "scale(" + (.8 + .2 * ae) + ")"
						},
						children: s
					})]
				}),
				k && /* @__PURE__ */ a("button", {
					type: "button",
					className: h3.activity,
					"aria-label": k.label,
					inert: !c,
					"aria-hidden": !c,
					onClick: () => k.onClick ? k.onClick() : v(!_),
					style: {
						left: re - 22,
						top: ie - 22,
						opacity: g3((O - .48) * 2),
						transform: "scale(" + (.6 + .4 * O) + ")"
					},
					children: k.icon
				})
			]
		})
	});
}
var Q = {
	liquidBtn: "_liquidBtn_1g0xs_3",
	liquidLabel: "_liquidLabel_1g0xs_26",
	mxLiquidSwap: "_mxLiquidSwap_1g0xs_558",
	liquidTabs: "_liquidTabs_1g0xs_40",
	liquidTabIndicator: "_liquidTabIndicator_1g0xs_58",
	liquidTabBtn: "_liquidTabBtn_1g0xs_70",
	expandCard: "_expandCard_1g0xs_101",
	expandBackdrop: "_expandBackdrop_1g0xs_128",
	expandModal: "_expandModal_1g0xs_140 mx-ink",
	fluidLayer: "_fluidLayer_1g0xs_154",
	fluidBackdrop: "_fluidBackdrop_1g0xs_161",
	fluidSheet: "_fluidSheet_1g0xs_170 mx-ink",
	fluidHandle: "_fluidHandle_1g0xs_195",
	fluidHandleZone: "_fluidHandleZone_1g0xs_201",
	fluidHeader: "_fluidHeader_1g0xs_212",
	fluidBody: "_fluidBody_1g0xs_224",
	mercuryDock: "_mercuryDock_1g0xs_240 mx-ink",
	mercuryDockPill: "_mercuryDockPill_1g0xs_282",
	mercuryDockItem: "_mercuryDockItem_1g0xs_299",
	mercuryDockIcon: "_mercuryDockIcon_1g0xs_349",
	mercuryDockLabel: "_mercuryDockLabel_1g0xs_363",
	mercuryDockBadge: "_mercuryDockBadge_1g0xs_367",
	elasticSwitch: "_elasticSwitch_1g0xs_389",
	elasticThumb: "_elasticThumb_1g0xs_416",
	toastStack: "_toastStack_1g0xs_434",
	smartToast: "_smartToast_1g0xs_442 mx-ink",
	toastProgressTrack: "_toastProgressTrack_1g0xs_468",
	toastProgressFill: "_toastProgressFill_1g0xs_477",
	liquidSliderWrap: "_liquidSliderWrap_1g0xs_485",
	liquidBubble: "_liquidBubble_1g0xs_490",
	morphSearch: "_morphSearch_1g0xs_512 mx-ink",
	searchRow: "_searchRow_1g0xs_531",
	searchResults: "_searchResults_1g0xs_542",
	animNum: "_animNum_1g0xs_553"
};
// src/signature/Signature.tsx
function r6({ status: e = "idle", loadingLabel: t = "Working…", successLabel: n = "Done", errorLabel: r = "Retry", children: i, className: s, ...c }) {
	return /* @__PURE__ */ a(V, {
		radius: "pill",
		...c,
		disabled: c.disabled || e === "loading",
		"aria-busy": e === "loading" || void 0,
		"data-state": e,
		className: B(Q.liquidBtn, s),
		children: /* @__PURE__ */ o("span", {
			className: Q.liquidLabel,
			children: [
				e === "loading" && /* @__PURE__ */ a(d_, { size: "xs" }),
				e === "success" && /* @__PURE__ */ a("svg", {
					viewBox: "0 0 16 16",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					"aria-hidden": "true",
					children: /* @__PURE__ */ a("path", { d: "M3.5 8.5l3 3 6-6.5" })
				}),
				e === "error" && /* @__PURE__ */ o("svg", {
					viewBox: "0 0 16 16",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.9",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ a("circle", {
						cx: "8",
						cy: "8",
						r: "6"
					}), /* @__PURE__ */ a("path", { d: "M8 5.2v3.3M8 10.8h.01" })]
				}),
				/* @__PURE__ */ a("span", { children: e === "loading" ? t : e === "success" ? n : e === "error" ? r : i })
			]
		}, e)
	});
}
function i6({ trigger: e, title: t, description: n, children: r, side: i = "bottom" }) {
	return /* @__PURE__ */ o(U.Root, { children: [/* @__PURE__ */ a(U.Trigger, { render: e }), /* @__PURE__ */ a(U.Portal, { children: /* @__PURE__ */ a(U.Positioner, {
		side: i,
		sideOffset: 14,
		children: /* @__PURE__ */ o(U.Popup, { children: [
			t && /* @__PURE__ */ a(U.Title, { children: t }),
			n && /* @__PURE__ */ a(U.Description, { children: n }),
			/* @__PURE__ */ a("div", {
				style: { marginTop: t || n ? 10 : 0 },
				children: r
			})
		] })
	}) })] });
}
function a6({ options: t, value: n, defaultValue: r, onValueChange: i, "aria-label": s = "Tabs", className: c }) {
	let l = n !== void 0, [u, d] = e.useState(r ?? t[0]?.value ?? ""), f = l ? n : u, p = e.useRef(null), m = e.useRef(null), h = e.useRef(!1), g = e.useCallback((e, t) => {
		let n = m.current;
		n && (n.style.transform = `translate3d(${e.toFixed(1)}px, 0, 0)`, n.style.width = `${Math.max(24, t).toFixed(1)}px`);
	}, []), _ = os((e) => {
		g(e, v.stateRef.current.value);
	}, pt.selection), v = os((e) => {
		g(_.stateRef.current.value, e);
	}, pt.snappy), y = e.useCallback((e) => {
		let t = p.current, n = m.current;
		if (!t || !n) return;
		let r = t.querySelector("[aria-selected=\"true\"]");
		if (!r) return;
		let i = t.getBoundingClientRect(), a = r.getBoundingClientRect(), o = a.left - i.left + t.scrollLeft, s = a.width;
		!e || !h.current ? (h.current = !0, _.setImmediate(o), v.setImmediate(s), g(o, s)) : (_.animateTo(o), v.animateTo(s));
	}, [
		g,
		_,
		v
	]);
	e.useLayoutEffect(() => {
		y(!0);
	}, [f, y]), e.useEffect(() => {
		let e = () => y(!1);
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [y]);
	let b = (e) => {
		l || d(e), i?.(e);
	};
	return /* @__PURE__ */ o("div", {
		ref: p,
		role: "tablist",
		"aria-label": s,
		className: B(Q.liquidTabs, c),
		children: [/* @__PURE__ */ a("span", {
			ref: m,
			"aria-hidden": "true",
			className: Q.liquidTabIndicator
		}), t.map((e) => /* @__PURE__ */ o("button", {
			type: "button",
			role: "tab",
			"aria-selected": e.value === f,
			onClick: () => b(e.value),
			className: Q.liquidTabBtn,
			children: [e.icon, /* @__PURE__ */ a("span", { children: e.label })]
		}, e.value))]
	});
}
function o6({ title: t, subtitle: n, preview: r, children: s, className: c }) {
	let [l, u] = e.useState(!1), d = e.useId(), f = e.useRef(null), p = e.useRef(null), m = e.useRef(null), h = e.useRef(null), [g, _] = e.useState(!1), v = e.useRef({
		dx: 0,
		dy: 0,
		sx: 1,
		sy: 1
	}), y = os((e) => {
		let t = m.current, n = p.current;
		if (!t || !n) return;
		let { dx: r, dy: i, sx: a, sy: o } = v.current, s = 1 - e;
		n.style.opacity = String(Math.min(1, e * 3)), t.style.transform = s === 0 ? "" : `translate3d(${r * s}px, ${i * s}px, 0) scale(${1 + (a - 1) * s}, ${1 + (o - 1) * s})`, t.style.setProperty("--reveal", String(Math.max(0, Math.min(1, (e - .24) / .76))));
	}, pt.sheet);
	e.useLayoutEffect(() => {
		let e = m.current, t = f.current?.getBoundingClientRect();
		if (e && t) {
			if (!g) {
				let n = e.getBoundingClientRect();
				v.current = {
					dx: t.left + t.width / 2 - n.left - n.width / 2,
					dy: t.top + t.height / 2 - n.top - n.height / 2,
					sx: t.width / Math.max(1, n.width),
					sy: t.height / Math.max(1, n.height)
				}, y.setImmediate(0), _(!0);
			}
			l || f.current?.focus({ preventScroll: !0 }), y.animateTo(+l, { onComplete: () => _(l) });
		}
	}, [
		l,
		g,
		y
	]);
	let b = () => {
		f.current?.focus({ preventScroll: !0 }), u(!0);
	};
	return ty({
		open: l,
		containerRef: m,
		layerRef: p,
		initialFocusRef: h,
		returnFocusRef: f,
		onClose: () => u(!1)
	}), /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ o("div", {
		ref: f,
		role: "button",
		tabIndex: 0,
		"aria-expanded": l,
		"aria-haspopup": "dialog",
		onClick: b,
		onKeyDown: (e) => {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), b());
		},
		className: B(Q.expandCard, c),
		children: [/* @__PURE__ */ o("div", {
			style: {
				display: "flex",
				justifyContent: "space-between",
				alignItems: "flex-start",
				gap: 10
			},
			children: [/* @__PURE__ */ o("div", { children: [/* @__PURE__ */ a("div", {
				style: {
					fontFamily: "var(--mx-font-display)",
					fontWeight: 520,
					fontSize: 15
				},
				children: t
			}), n && /* @__PURE__ */ a("div", {
				style: {
					fontSize: 12.5,
					color: "var(--mx-color-text-muted)",
					marginTop: 2
				},
				children: n
			})] }), /* @__PURE__ */ a("span", {
				style: {
					fontSize: 12,
					fontWeight: 500,
					color: "var(--mx-color-text-muted)",
					whiteSpace: "nowrap"
				},
				children: "Open ↗"
			})]
		}), r && /* @__PURE__ */ a("div", {
			style: { marginTop: 12 },
			children: r
		})]
	}), (l || g) && typeof document < "u" && L(/* @__PURE__ */ a("div", {
		ref: p,
		className: Q.expandBackdrop,
		"aria-hidden": !l,
		style: { pointerEvents: l ? void 0 : "none" },
		onClick: (e) => {
			e.target === e.currentTarget && u(!1);
		},
		children: /* @__PURE__ */ a("div", {
			inert: !l,
			ref: m,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": d,
			className: Q.expandModal,
			children: /* @__PURE__ */ o("div", {
				style: { opacity: "var(--reveal, 0)" },
				children: [/* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "flex-start",
						gap: 12,
						marginBottom: 16
					},
					children: [/* @__PURE__ */ o("div", { children: [/* @__PURE__ */ a("h3", {
						id: d,
						style: {
							margin: 0,
							fontFamily: "var(--mx-font-display)",
							fontSize: 20,
							fontWeight: 540,
							letterSpacing: "var(--mx-tracking-tight)"
						},
						children: t
					}), n && /* @__PURE__ */ a("p", {
						style: {
							margin: "4px 0 0",
							fontSize: 13,
							color: "var(--mx-color-text-muted)"
						},
						children: n
					})] }), /* @__PURE__ */ a(V, {
						ref: h,
						size: "sm",
						variant: "neutral",
						onClick: () => u(!1),
						"aria-label": "Close expanded card",
						children: "Close"
					})]
				}), s]
			})
		})
	}), document.body)] });
}
var s6 = "button, a, input, textarea, select, label, [role=\"button\"], [role=\"slider\"], [role=\"switch\"], [role=\"checkbox\"], [role=\"radio\"], [contenteditable=\"true\"], [data-no-sheet-drag]";
function c6(e, t) {
	let n = e;
	for (; n && n !== t;) {
		let e = getComputedStyle(n).overflowY;
		if ((e === "auto" || e === "scroll") && n.scrollHeight > n.clientHeight + 1) return n;
		n = n.parentElement;
	}
	return null;
}
function l6({ open: t, onOpenChange: n, title: r, snapPoints: i = [.42, .85], initialSnap: s = 0, children: c }) {
	let l = z(), u = e.useId(), d = e.useRef(null), f = e.useRef(null), p = e.useRef(null), m = e.useRef(null), h = e.useRef(null), [g, _] = e.useState(s), [v, y] = e.useState(t), b = e.useRef(null), [x, S] = e.useState(() => typeof window > "u" ? 800 : window.innerHeight), C = e.useRef(x);
	C.current = x;
	let w = e.useRef(i);
	w.current = i;
	let T = e.useCallback((e) => {
		let t = Math.max(0, e), n = p.current;
		if (n) {
			let e = Math.max(0, Math.min(38, t / 2));
			n.style.height = `${t}px`, n.style.borderTopLeftRadius = `${e}px`, n.style.borderTopRightRadius = `${e}px`;
		}
		let r = f.current;
		if (r) {
			let e = Math.max(1, C.current * (w.current[0] || .5));
			r.style.opacity = String(Math.max(0, Math.min(1, t / e)));
		}
	}, []), E = os(T, pt.sheet), D = x * (i[g] ?? .5);
	e.useLayoutEffect(() => {
		if (!t) return;
		y(!0), _(s);
		let e = () => S(window.innerHeight);
		return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [t, s]), e.useLayoutEffect(() => {
		t || (b.current = null, p.current?.removeAttribute("data-dragging")), !b.current?.active && (t || v) && (T(E.stateRef.current.value), E.animateTo(t ? D : 0, { onComplete: () => y(t) }));
	}, [
		t,
		v,
		D,
		E,
		T
	]), e.useLayoutEffect(() => {
		let e = h.current;
		if (!e || !t) return;
		let n = () => {
			let t = e.scrollHeight > e.clientHeight + 1, n = g >= i.length - 1;
			e.style.touchAction = t && n ? "pan-y" : "none";
		};
		if (n(), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(n);
		return r.observe(e), () => r.disconnect();
	}, [
		t,
		g,
		i.length,
		c
	]);
	function O(e, t = !1) {
		let r = b.current;
		if (!r || r.id !== e.pointerId || (b.current = null, p.current?.removeAttribute("data-dragging"), !r.active)) return;
		let a = t || e.timeStamp - r.at > 90 ? 0 : r.velocity, o = t ? D : r.origin + r.startY - r.last + a * .16, s = i.reduce((e, t, n) => Math.abs(t * x - o) < Math.abs((i[e] ?? .5) * x - o) ? n : e, g);
		!t && o < (i[0] ?? .5) * x * .58 ? (E.animateTo(D, { velocity: a }), n(!1)) : (_(s), E.animateTo((i[s] ?? .5) * x, { velocity: a }));
	}
	return ty({
		open: t,
		containerRef: p,
		layerRef: d,
		onClose: () => n(!1)
	}), !t && !v || typeof document > "u" ? null : L(/* @__PURE__ */ o("div", {
		ref: d,
		className: Q.fluidLayer,
		"aria-hidden": !t,
		style: { pointerEvents: t ? void 0 : "none" },
		children: [/* @__PURE__ */ a("div", {
			ref: f,
			className: Q.fluidBackdrop,
			style: { opacity: 0 },
			onClick: () => n(!1),
			"aria-hidden": "true"
		}), /* @__PURE__ */ o("div", {
			inert: !t,
			ref: p,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": r ? u : void 0,
			"aria-label": r ? void 0 : "Bottom sheet",
			"data-motion": l,
			className: Q.fluidSheet,
			style: {
				height: 0,
				borderTopLeftRadius: 0,
				borderTopRightRadius: 0
			},
			onPointerDown: (e) => {
				if (!e.isPrimary || e.button !== 0) return;
				let t = e.target instanceof HTMLElement ? e.target : null, n = !!(m.current && t && m.current.contains(t));
				if (!n && t?.closest(s6)) return;
				let r = n ? null : c6(t, p.current);
				if (r) {
					let t = r.getBoundingClientRect();
					if (e.clientX >= t.left + r.clientWidth) return;
				}
				n ? (e.preventDefault(), E.stop(), p.current?.setAttribute("data-dragging", ""), b.current = {
					id: e.pointerId,
					startX: e.clientX,
					startY: e.clientY,
					origin: E.stateRef.current.value,
					last: e.clientY,
					at: e.timeStamp,
					velocity: 0,
					active: !0,
					scrollEl: null
				}, p.current?.setPointerCapture(e.pointerId)) : (e.pointerType === "mouse" && (!r || r.scrollTop <= 0) && e.preventDefault(), b.current = {
					id: e.pointerId,
					startX: e.clientX,
					startY: e.clientY,
					origin: E.stateRef.current.value,
					last: e.clientY,
					at: e.timeStamp,
					velocity: 0,
					active: !1,
					scrollEl: r
				});
			},
			onPointerMove: (e) => {
				let t = b.current;
				if (!t || t.id !== e.pointerId) return;
				if (!t.active) {
					let n = e.clientX - t.startX, r = e.clientY - t.startY;
					if (Math.abs(n) < 5 && Math.abs(r) < 5) return;
					if (Math.abs(n) > Math.abs(r) || t.scrollEl && (r > 0 && t.scrollEl.scrollTop > 0 || r < 0 && g >= i.length - 1)) {
						b.current = null;
						return;
					}
					t.active = !0, t.startY = e.clientY, t.last = e.clientY, t.at = e.timeStamp, t.origin = E.stateRef.current.value, window.getSelection()?.removeAllRanges(), E.stop(), p.current?.setAttribute("data-dragging", "");
					try {
						p.current?.setPointerCapture(e.pointerId);
					} catch {}
				}
				let n = (t.last - e.clientY) * 1e3 / Math.max(8, e.timeStamp - t.at);
				t.velocity = Math.max(-1800, Math.min(1800, n)), t.last = e.clientY, t.at = e.timeStamp;
				let r = x * (i.at(-1) ?? .5), a = t.origin + t.startY - t.last;
				l !== "reduced" && E.setImmediate(Math.max(0, a > r ? r + _t(a - r, 72) : a));
			},
			onPointerUp: (e) => O(e),
			onPointerCancel: (e) => O(e, !0),
			onLostPointerCapture: (e) => O(e, !0),
			children: [
				/* @__PURE__ */ a("div", {
					ref: m,
					className: Q.fluidHandleZone,
					children: /* @__PURE__ */ a("span", {
						className: Q.fluidHandle,
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ o("div", {
					className: Q.fluidHeader,
					children: [/* @__PURE__ */ a("span", {
						id: u,
						style: {
							fontFamily: "var(--mx-font-display)",
							fontWeight: 560,
							fontSize: 16,
							letterSpacing: "var(--mx-tracking-tight)"
						},
						children: r
					}), /* @__PURE__ */ o("div", {
						style: {
							display: "inline-flex",
							gap: 6
						},
						children: [i.length > 1 && /* @__PURE__ */ a(V, {
							size: "sm",
							variant: "quiet",
							onClick: () => _((e) => (e + 1) % i.length),
							children: g === i.length - 1 ? "Compact" : "Expand"
						}), /* @__PURE__ */ a(V, {
							size: "sm",
							variant: "ghost",
							onClick: () => n(!1),
							children: "Done"
						})]
					})]
				}),
				/* @__PURE__ */ a("div", {
					ref: h,
					className: Q.fluidBody,
					children: c
				})
			]
		})]
	}), document.body);
}
function u6({ items: t, activeId: n, defaultActiveId: r, onSelect: i, magnify: s = !0, className: c }) {
	let l = z(), u = n !== void 0, [d, f] = e.useState(() => r ?? t[0]?.id), p = u ? n : d, m = e.useRef(null), h = ls(), g = e.useRef([]), _ = e.useRef([]), v = s && l !== "reduced", y = (e) => {
		ut("tap"), u || f(e), i?.(e);
	}, b = () => {
		m.current?.removeAttribute("data-hovering");
		for (let e of _.current) e && e.style.removeProperty("--_s");
	}, x = (e) => {
		if (!v || e.pointerType !== "mouse") return;
		let n = m.current;
		if (!n) return;
		let r = n.getBoundingClientRect();
		n.style.setProperty("--_mx", `${(e.clientX - r.left).toFixed(1)}px`), n.setAttribute("data-hovering", "");
		for (let n = 0; n < t.length; n++) {
			let t = g.current[n], r = _.current[n];
			if (!t || !r) continue;
			let i = t.getBoundingClientRect(), a = Math.abs(e.clientX - (i.left + i.width / 2)), o = 1 + Math.max(0, 1 - a / 96) * .14;
			r.style.setProperty("--_s", o.toFixed(3));
		}
	}, S = (e, n) => {
		if (t.length === 0) return;
		let r = null;
		e.key === "ArrowRight" ? r = (n + 1) % t.length : e.key === "ArrowLeft" ? r = (n - 1 + t.length) % t.length : e.key === "Home" ? r = 0 : e.key === "End" && (r = t.length - 1), r !== null && (e.preventDefault(), g.current[r]?.focus(), y(t[r].id));
	};
	return /* @__PURE__ */ o("nav", {
		ref: m,
		"aria-label": "Mercury dock",
		className: B(Q.mercuryDock, c),
		onPointerMove: x,
		onPointerLeave: b,
		children: [/* @__PURE__ */ a("span", {
			ref: h,
			className: Q.mercuryDockPill,
			"aria-hidden": "true"
		}), t.map((e, t) => {
			let n = p === e.id;
			return /* @__PURE__ */ o("button", {
				ref: (e) => {
					g.current[t] = e;
				},
				type: "button",
				"data-active": n ? "" : void 0,
				"aria-current": n ? "page" : void 0,
				onClick: () => y(e.id),
				onKeyDown: (e) => S(e, t),
				className: Q.mercuryDockItem,
				children: [
					/* @__PURE__ */ a("span", {
						ref: (e) => {
							_.current[t] = e;
						},
						className: Q.mercuryDockIcon,
						"aria-hidden": "true",
						children: e.icon
					}),
					/* @__PURE__ */ a("span", {
						className: Q.mercuryDockLabel,
						children: e.label
					}),
					e.badge != null && /* @__PURE__ */ a("span", {
						className: Q.mercuryDockBadge,
						children: e.badge
					})
				]
			}, e.id);
		})]
	});
}
function d6({ checked: t, defaultChecked: n = !1, onCheckedChange: r, "aria-label": i = "Toggle switch", className: o }) {
	let s = t !== void 0, [c, l] = e.useState(n), u = s ? t : c, [d, f] = e.useState(!1), p = e.useRef(null), m = (e) => {
		e !== u && (s || l(e), r?.(e));
	};
	return /* @__PURE__ */ a("button", {
		type: "button",
		role: "switch",
		"aria-checked": u,
		"aria-label": i,
		"data-pressing": d ? "" : void 0,
		className: B(Q.elasticSwitch, o),
		onPointerDown: (e) => {
			f(!0), p.current = e.clientX;
		},
		onPointerMove: (e) => {
			if (p.current === null || e.buttons === 0) return;
			let t = e.clientX - p.current;
			t > 12 && m(!0), t < -12 && m(!1);
		},
		onPointerUp: () => {
			f(!1), p.current = null;
		},
		onPointerCancel: () => {
			f(!1), p.current = null;
		},
		onClick: () => m(!u),
		children: /* @__PURE__ */ a("span", {
			className: Q.elasticThumb,
			"aria-hidden": "true"
		})
	});
}
function f6({ items: t, onDismiss: n, className: r }) {
	let [i, s] = e.useState(!1);
	return /* @__PURE__ */ a("div", {
		className: B(Q.toastStack, r),
		onPointerEnter: () => s(!0),
		onPointerLeave: () => s(!1),
		onFocus: () => s(!0),
		onBlur: () => s(!1),
		role: "region",
		"aria-label": "Notifications",
		children: t.map((e, r) => {
			let s = r, c = !i && s > 0, l = c ? -Math.min(s, 2) * 58 : 0, u = c ? Math.max(.92, 1 - s * .035) : 1;
			return /* @__PURE__ */ o("div", {
				"data-collapsed": c ? "" : void 0,
				className: Q.smartToast,
				style: {
					transform: `translateY(${l}px) scale(${u})`,
					zIndex: t.length - r,
					opacity: !i && s > 2 ? 0 : c ? Math.max(.68, 1 - s * .14) : 1
				},
				children: [/* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: 10,
						minWidth: 0,
						flex: 1
					},
					children: [/* @__PURE__ */ a(l_, { tone: e.tone ?? "accent" }), /* @__PURE__ */ o("div", {
						style: {
							minWidth: 0,
							flex: 1
						},
						children: [
							/* @__PURE__ */ a("div", {
								style: {
									fontSize: 13,
									fontWeight: 560
								},
								children: e.title
							}),
							e.description && /* @__PURE__ */ a("div", {
								style: {
									fontSize: 12,
									color: "var(--mx-color-text-muted)"
								},
								children: e.description
							}),
							e.progress !== void 0 && /* @__PURE__ */ a("div", {
								className: Q.toastProgressTrack,
								"aria-hidden": "true",
								children: /* @__PURE__ */ a("div", {
									className: Q.toastProgressFill,
									style: { width: `${Math.max(0, Math.min(100, e.progress))}%` }
								})
							})
						]
					})]
				}), /* @__PURE__ */ o("div", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: 4
					},
					children: [e.onUndo && /* @__PURE__ */ a(V, {
						size: "sm",
						variant: "quiet",
						onClick: e.onUndo,
						children: e.undoLabel ?? "Undo"
					}), /* @__PURE__ */ a(V, {
						size: "sm",
						variant: "ghost",
						"aria-label": "Dismiss toast",
						onClick: () => n(e.id),
						children: /* @__PURE__ */ a("svg", {
							viewBox: "0 0 16 16",
							width: "14",
							height: "14",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.8",
							strokeLinecap: "round",
							"aria-hidden": "true",
							children: /* @__PURE__ */ a("path", { d: "M4 4l8 8M12 4l-8 8" })
						})
					})]
				})]
			}, e.id);
		})
	});
}
var p6 = f6;
function m6({ value: t, defaultValue: n = 50, onValueChange: r, min: i = 0, max: s = 100, step: c = 1, formatValue: l = (e) => String(e), "aria-label": u = "Slider", className: d }) {
	let f = t !== void 0, [p, m] = e.useState(n), h = f ? t : p, [g, _] = e.useState(!1), v = (h - i) / Math.max(1, s - i) * 100;
	return /* @__PURE__ */ o("div", {
		className: B(Q.liquidSliderWrap, d),
		onPointerDown: () => _(!0),
		onPointerUp: () => _(!1),
		onPointerCancel: () => _(!1),
		children: [/* @__PURE__ */ a("span", {
			"data-active": g ? "" : void 0,
			className: Q.liquidBubble,
			style: { left: `${Math.max(6, Math.min(94, v))}%` },
			"aria-hidden": "true",
			children: l(h)
		}), /* @__PURE__ */ a(tu, {
			min: i,
			max: s,
			step: c,
			value: h,
			"aria-label": u,
			onValueChange: (e) => {
				let t = Array.isArray(e) ? e[0] : e;
				f || m(t), r?.(t);
			}
		})]
	});
}
function h6({ suggestions: t, recents: n = [], onSelect: r, placeholder: i = "Search Mercury…", className: s }) {
	let [c, l] = e.useState(!1), [u, d] = e.useState(""), f = e.useRef(null), p = e.useRef(null), m = e.useRef(null), h = e.useRef(null), g = e.useRef(null), _ = e.useRef(!1), v = e.useCallback((e, t) => {
		let n = f.current;
		n && (n.style.width = `${194 + 166 * e}px`, n.style.borderRadius = `${24 + 6 * e}px`);
		let r = p.current;
		r && (r.style.height = `${Math.max(0, e * t)}px`);
		let i = g.current;
		i && (i.style.opacity = String(Math.max(0, (e - .2) / .8)), i.style.transform = `scale(${.92 + .08 * e})`);
	}, []), y = os((e) => v(e, b.stateRef.current.value), pt.sheet), b = os((e) => v(y.stateRef.current.value, e), pt.selection);
	e.useLayoutEffect(() => {
		let e = g.current;
		if (!e || (b.setImmediate(e.offsetHeight), typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => b.animateTo(e.offsetHeight));
		return t.observe(e), () => t.disconnect();
	}, [b]), e.useLayoutEffect(() => {
		_.current ? y.animateTo(+c) : (_.current = !0, y.setImmediate(+c)), c && h.current?.focus({ preventScroll: !0 });
	}, [c, y]);
	let x = () => {
		l(!1), d(""), m.current?.focus({ preventScroll: !0 });
	}, S = u.trim() ? t.filter((e) => e.toLowerCase().includes(u.toLowerCase())) : n.length ? n : t.slice(0, 5);
	return /* @__PURE__ */ o("div", {
		ref: f,
		className: B(Q.morphSearch, s),
		onKeyDown: (e) => {
			e.key === "Escape" && c && (e.stopPropagation(), x());
		},
		style: {
			width: 194,
			borderRadius: 24
		},
		children: [/* @__PURE__ */ o("div", {
			className: Q.searchRow,
			children: [
				/* @__PURE__ */ o("svg", {
					viewBox: "0 0 20 20",
					width: "18",
					height: "18",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.75",
					strokeLinecap: "round",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ a("circle", {
						cx: "9",
						cy: "9",
						r: "5.5"
					}), /* @__PURE__ */ a("path", { d: "M13.5 13.5L17 17" })]
				}),
				/* @__PURE__ */ a("input", {
					ref: h,
					value: u,
					readOnly: !c,
					tabIndex: c ? 0 : -1,
					"aria-hidden": !c,
					"aria-label": i,
					placeholder: i,
					onChange: (e) => d(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && c && S[0] && (e.preventDefault(), r(S[0]), x());
					}
				}),
				/* @__PURE__ */ a("button", {
					ref: m,
					type: "button",
					"aria-expanded": c,
					"aria-label": c ? "Cancel" : i,
					onClick: () => c ? x() : l(!0),
					children: c ? "Cancel" : null
				})
			]
		}), /* @__PURE__ */ a("div", {
			ref: p,
			inert: !c,
			"aria-hidden": !c,
			style: {
				height: 0,
				overflow: "hidden"
			},
			children: /* @__PURE__ */ o("div", {
				ref: g,
				className: Q.searchResults,
				style: {
					opacity: 0,
					transform: "scale(0.92)"
				},
				children: [/* @__PURE__ */ a("span", { children: S.length ? u.trim() || !n.length ? "Suggestions" : "Recent" : "No matches" }), S.map((e) => /* @__PURE__ */ a("button", {
					type: "button",
					onClick: () => {
						r(e), x();
					},
					children: e
				}, e))]
			})
		})]
	});
}
function g6({ value: t, format: n, locale: r, prefix: i = "", suffix: a = "", className: s }) {
	let c = z(), [l, u] = e.useState(t), d = e.useRef(t);
	e.useEffect(() => {
		let e = d.current;
		if (d.current = t, c === "reduced" || e === t) {
			u(t);
			return;
		}
		let n = performance.now(), r = 0, i = (a) => {
			let o = Math.min(1, (a - n) / 420), s = 1 - (1 - o) ** 3;
			u(e + (t - e) * s), o < 1 ? r = requestAnimationFrame(i) : u(t);
		};
		return r = requestAnimationFrame(i), () => cancelAnimationFrame(r);
	}, [t, c]);
	let f = e.useMemo(() => new Intl.NumberFormat(r, n), [r, n]);
	return /* @__PURE__ */ o("span", {
		className: B(Q.animNum, s),
		children: [
			i,
			f.format(n?.maximumFractionDigits ? l : Math.round(l)),
			a
		]
	});
}
var _6 = g6, eb = g6, $ = {
	stretchBtn: "_stretchBtn_f266n_3",
	morphCheckWrap: "_morphCheckWrap_f266n_53",
	morphCheckBtn: "_morphCheckBtn_f266n_62",
	morphCheckLabel: "_morphCheckLabel_f266n_118",
	morphSpark: "_morphSpark_f266n_132",
	mxSparkBurst: "_mxSparkBurst_f266n_908",
	liqProgRoot: "_liqProgRoot_f266n_159",
	liqProgHead: "_liqProgHead_f266n_166",
	liqProgLabel: "_liqProgLabel_f266n_173",
	liqProgPct: "_liqProgPct_f266n_180",
	liqProgTrack: "_liqProgTrack_f266n_190",
	liqProgFill: "_liqProgFill_f266n_199",
	liqProgWave: "_liqProgWave_f266n_213",
	liqProgPillText: "_liqProgPillText_f266n_220",
	stickerBar: "_stickerBar_f266n_231",
	stickerReactBtn: "_stickerReactBtn_f266n_238",
	stickerReactCount: "_stickerReactCount_f266n_280",
	mxReactPop: "_mxReactPop_f266n_908",
	magSegRoot: "_magSegRoot_f266n_295",
	magSegIndicator: "_magSegIndicator_f266n_310",
	magSegBtn: "_magSegBtn_f266n_326",
	elasticNav: "_elasticNav_f266n_358",
	elasticNavPill: "_elasticNavPill_f266n_375",
	elasticNavBtn: "_elasticNavBtn_f266n_386",
	elasticNavIcon: "_elasticNavIcon_f266n_419",
	morphNotifHost: "_morphNotifHost_f266n_429",
	morphNotif: "_morphNotif_f266n_429 mx-ink",
	morphNotifTrigger: "_morphNotifTrigger_f266n_450",
	morphNotifHeading: "_morphNotifHeading_f266n_485",
	morphNotifTitle: "_morphNotifTitle_f266n_494",
	morphNotifSummary: "_morphNotifSummary_f266n_503",
	morphNotifToggle: "_morphNotifToggle_f266n_522",
	morphNotifDot: "_morphNotifDot_f266n_532",
	morphNotifDrawer: "_morphNotifDrawer_f266n_550",
	morphNotifBody: "_morphNotifBody_f266n_555",
	numPad: "_numPad_f266n_569",
	numPadDisplay: "_numPadDisplay_f266n_577",
	numPadValue: "_numPadValue_f266n_587",
	numPadGrid: "_numPadGrid_f266n_597",
	numKey: "_numKey_f266n_603",
	timePickerCard: "_timePickerCard_f266n_652",
	timePickerDrums: "_timePickerDrums_f266n_659",
	calRoot: "_calRoot_f266n_666",
	calHeader: "_calHeader_f266n_677",
	calMonth: "_calMonth_f266n_684",
	calNavBtn: "_calNavBtn_f266n_692",
	calWeekdays: "_calWeekdays_f266n_712",
	calGrid: "_calGrid_f266n_713",
	calWeekday: "_calWeekday_f266n_712",
	calDay: "_calDay_f266n_730",
	walletStage: "_walletStage_f266n_784",
	walletCard: "_walletCard_f266n_793",
	pullHost: "_pullHost_f266n_822",
	pullSecret: "_pullSecret_f266n_832",
	pullCurtain: "_pullCurtain_f266n_845",
	mixerRoot: "_mixerRoot_f266n_860",
	mixerBowl: "_mixerBowl_f266n_867",
	mixerDroplets: "_mixerDroplets_f266n_879",
	mixerDrop: "_mixerDrop_f266n_879"
};
// src/experimental/ExperimentalControls.tsx
function tb({ material: t = "tangerine", maxStretch: n = 22, expression: r, children: i, className: o, onClick: s, ...c }) {
	let l = z(), u = _n(r), d = e.useRef(null), f = e.useRef({
		active: !1,
		sx: 0,
		sy: 0,
		dx: 0,
		dy: 0
	}), p = e.useCallback((e, t) => {
		let n = d.current;
		if (!n) return;
		let r = Math.hypot(e, t), i = 1 + Math.min(.14, Math.abs(e) / 150), a = 1 + Math.min(.12, Math.abs(t) / 160) - Math.min(.06, r / 260);
		n.style.transform = `translate3d(${e.toFixed(1)}px, ${t.toFixed(1)}px, 0) scale(${i.toFixed(3)}, ${Math.max(.88, a).toFixed(3)})`;
	}, []), m = os((e) => {
		p(e, h.stateRef.current.value);
	}, pt.recoil), h = os((e) => {
		p(m.stateRef.current.value, e);
	}, pt.recoil), g = l === "reduced" ? 0 : u === "essential" ? .35 : u === "experimental" ? 1.35 : 1;
	return /* @__PURE__ */ a("button", {
		ref: d,
		type: "button",
		"data-material": t,
		"data-expression": r,
		className: B($.stretchBtn, o),
		onPointerDown: (e) => {
			e.button === 0 && g !== 0 && (e.currentTarget.setPointerCapture(e.pointerId), m.stop(), h.stop(), f.current = {
				active: !0,
				sx: e.clientX,
				sy: e.clientY,
				dx: 0,
				dy: 0
			}, p(0, 2));
		},
		onPointerMove: (e) => {
			let t = f.current;
			t.active && (t.dx = _t(e.clientX - t.sx, n * g, .55), t.dy = _t(e.clientY - t.sy, n * g, .55), m.setImmediate(t.dx), h.setImmediate(t.dy), p(t.dx, t.dy));
		},
		onPointerUp: () => {
			f.current.active && (f.current.active = !1, m.animateTo(0), h.animateTo(0));
		},
		onPointerCancel: () => {
			f.current.active = !1, m.animateTo(0), h.animateTo(0);
		},
		onClick: s,
		...c,
		children: i
	});
}
var nb = [
	{
		x: "-18px",
		y: "-16px",
		c: "var(--mx-palette-tangerine)"
	},
	{
		x: "19px",
		y: "-14px",
		c: "var(--mx-palette-butter)"
	},
	{
		x: "20px",
		y: "14px",
		c: "var(--mx-palette-periwinkle)"
	},
	{
		x: "-17px",
		y: "16px",
		c: "var(--mx-palette-bubblegum)"
	}
];
function rb({ checked: t, defaultChecked: n = !1, onCheckedChange: r, label: i, material: s = "pistachio", className: c }) {
	let l = t !== void 0, [u, d] = e.useState(n), f = l ? t : u, [p, m] = e.useState(!1);
	return /* @__PURE__ */ o("label", {
		className: B($.morphCheckWrap, c),
		children: [/* @__PURE__ */ o("button", {
			type: "button",
			role: "checkbox",
			"aria-checked": f,
			"data-checked": f ? "true" : "false",
			"data-burst": p ? "true" : "false",
			"data-material": s,
			onClick: () => {
				let e = !f;
				ut(e ? "pop" : "tap"), l || d(e), r?.(e), e && (m(!0), window.setTimeout(() => m(!1), 480));
			},
			className: $.morphCheckBtn,
			children: [nb.map((e, t) => /* @__PURE__ */ a("span", {
				"aria-hidden": "true",
				className: $.morphSpark,
				style: {
					background: e.c,
					"--_sx": e.x,
					"--_sy": e.y
				}
			}, t)), /* @__PURE__ */ a("svg", {
				viewBox: "0 0 16 16",
				width: "16",
				height: "16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.4",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ a("path", {
					d: "M3.5 8.4l3 3 6-6.4",
					pathLength: 100,
					style: {
						strokeDasharray: 100,
						strokeDashoffset: f ? 0 : 100,
						transition: "stroke-dashoffset 280ms var(--mx-ease-out)"
					}
				})
			})]
		}), i && /* @__PURE__ */ a("span", {
			className: $.morphCheckLabel,
			"data-checked": f ? "true" : "false",
			children: i
		})]
	});
}
function ib({ value: e, max: t = 100, label: n, material: r = "tangerine", className: i }) {
	let s = Math.max(0, Math.min(100, Math.round(e / Math.max(1, t) * 100))), c = `var(--mx-palette-${r})`;
	return /* @__PURE__ */ o("div", {
		role: "progressbar",
		"aria-label": n ?? "Progress",
		"aria-valuemin": 0,
		"aria-valuemax": t,
		"aria-valuenow": e,
		className: B($.liqProgRoot, i),
		children: [n && /* @__PURE__ */ o("div", {
			className: $.liqProgHead,
			children: [/* @__PURE__ */ a("span", {
				className: $.liqProgLabel,
				children: n
			}), /* @__PURE__ */ o("span", {
				className: $.liqProgPct,
				children: [s, "%"]
			})]
		}), /* @__PURE__ */ a("div", {
			className: $.liqProgTrack,
			children: /* @__PURE__ */ o("div", {
				className: $.liqProgFill,
				style: {
					width: `${Math.max(14, s)}%`,
					background: c
				},
				children: [/* @__PURE__ */ a("svg", {
					viewBox: "0 0 240 44",
					preserveAspectRatio: "none",
					className: $.liqProgWave,
					"aria-hidden": "true",
					children: /* @__PURE__ */ a("path", {
						d: "M0 24 Q 40 8 80 24 T 160 24 T 240 24 L 240 44 L 0 44 Z",
						fill: "#FAF9F6"
					})
				}), (!n || s >= 22) && /* @__PURE__ */ o("span", {
					className: $.liqProgPillText,
					children: [s, "%"]
				})]
			})
		})]
	});
}
var ab = [
	-2.5,
	2,
	-1.8,
	2.8,
	-2,
	1.5
];
function ob({ items: t, onToggle: n, className: r }) {
	let [i, s] = e.useState(t), c = n ? t : i, l = (e) => {
		ut("pop"), n ? n(e) : s((t) => t.map((t) => t.id === e ? {
			...t,
			active: !t.active,
			count: t.active ? Math.max(0, t.count - 1) : t.count + 1
		} : t));
	};
	return /* @__PURE__ */ a("div", {
		className: B($.stickerBar, r),
		role: "group",
		"aria-label": "Sticker reactions",
		children: c.map((e, t) => /* @__PURE__ */ o("button", {
			type: "button",
			"aria-pressed": !!e.active,
			"aria-label": `${e.label}, ${e.count}`,
			"data-active": e.active ? "true" : "false",
			onClick: () => l(e.id),
			className: $.stickerReactBtn,
			style: {
				"--_rot": `${ab[t % ab.length]}deg`,
				"--_mat": `var(--mx-palette-${e.material ?? "butter"})`
			},
			children: [
				/* @__PURE__ */ a("span", {
					"aria-hidden": "true",
					children: e.emoji
				}),
				/* @__PURE__ */ a("span", { children: e.label }),
				/* @__PURE__ */ a("span", {
					className: $.stickerReactCount,
					children: e.count
				}, e.count)
			]
		}, e.id))
	});
}
function sb({ options: t, value: n, defaultValue: r, onValueChange: i, "aria-label": s = "Options", className: c }) {
	let l = n !== void 0, [u, d] = e.useState(r ?? t[0]?.value ?? ""), f = l ? n : u, p = e.useRef(null), m = e.useRef(null), h = e.useRef(!1), g = e.useCallback((e, t) => {
		let n = m.current;
		n && (n.style.transform = `translate3d(${e.toFixed(1)}px, 0, 0)`, n.style.width = `${Math.max(24, t).toFixed(1)}px`);
	}, []), _ = os((e) => g(e, v.stateRef.current.value), pt.magnetic), v = os((e) => g(_.stateRef.current.value, e), pt.snappy), y = e.useCallback((e) => {
		let t = p.current;
		if (!t) return;
		let n = t.querySelector("[data-active=\"true\"]");
		if (!n) return;
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = i.left - r.left + t.scrollLeft, o = i.width;
		!e || !h.current ? (h.current = !0, _.setImmediate(a), v.setImmediate(o), g(a, o)) : (_.animateTo(a), v.animateTo(o));
	}, [
		g,
		_,
		v
	]);
	e.useLayoutEffect(() => {
		y(!0);
	}, [f, y]), e.useEffect(() => {
		let e = () => y(!1);
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [y]);
	let b = (e) => {
		l || d(e), i?.(e);
	};
	return /* @__PURE__ */ o("div", {
		ref: p,
		role: "radiogroup",
		"aria-label": s,
		className: B($.magSegRoot, c),
		children: [/* @__PURE__ */ a("span", {
			ref: m,
			"aria-hidden": "true",
			className: $.magSegIndicator
		}), t.map((e) => {
			let t = e.value === f;
			return /* @__PURE__ */ a("button", {
				type: "button",
				role: "radio",
				"aria-checked": t,
				"data-active": t ? "true" : "false",
				className: $.magSegBtn,
				onClick: () => b(e.value),
				onPointerMove: (e) => {
					let t = e.currentTarget.getBoundingClientRect(), n = ((e.clientX - t.left) / t.width - .5) * 6;
					e.currentTarget.style.transform = `translate3d(${n.toFixed(1)}px, 0, 0)`;
				},
				onPointerLeave: (e) => {
					e.currentTarget.style.transform = "";
				},
				children: e.label
			}, e.value);
		})]
	});
}
function cb({ items: t, value: n, onValueChange: r, "aria-label": i = "Bottom navigation", className: s }) {
	let c = e.useRef(null), l = e.useRef(null), u = e.useRef(!1), d = e.useCallback((e, t) => {
		let n = l.current;
		n && (n.style.transform = `translate3d(${e.toFixed(1)}px, 0, 0)`, n.style.width = `${Math.max(36, t).toFixed(1)}px`);
	}, []), f = os((e) => d(e, p.stateRef.current.value), pt.elastic), p = os((e) => d(f.stateRef.current.value, e), pt.snappy), m = e.useCallback((e) => {
		let t = c.current;
		if (!t) return;
		let n = t.querySelector("[data-active=\"true\"]");
		if (!n) return;
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = i.left - r.left, o = i.width;
		!e || !u.current ? (u.current = !0, f.setImmediate(a), p.setImmediate(o), d(a, o)) : (f.animateTo(a), p.animateTo(o));
	}, [
		d,
		f,
		p
	]);
	return e.useLayoutEffect(() => {
		m(!0);
	}, [n, m]), e.useEffect(() => {
		let e = () => m(!1);
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [m]), /* @__PURE__ */ o("nav", {
		ref: c,
		"aria-label": i,
		className: B($.elasticNav, s),
		children: [/* @__PURE__ */ a("span", {
			ref: l,
			"aria-hidden": "true",
			className: $.elasticNavPill
		}), t.map((e) => {
			let t = e.id === n;
			return /* @__PURE__ */ o("button", {
				type: "button",
				"data-active": t ? "true" : "false",
				"aria-current": t ? "page" : void 0,
				className: $.elasticNavBtn,
				onClick: () => r(e.id),
				children: [/* @__PURE__ */ a("span", {
					className: $.elasticNavIcon,
					"aria-hidden": "true",
					children: e.icon
				}), /* @__PURE__ */ a("span", { children: e.label })]
			}, e.id);
		})]
	});
}
function lb() {
	return /* @__PURE__ */ a("svg", {
		viewBox: "0 0 14 14",
		width: "12",
		height: "12",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ a("circle", {
			cx: "7",
			cy: "7",
			r: "3",
			fill: "currentColor",
			stroke: "none"
		})
	});
}
function ub({ title: t, summary: n, icon: r, tone: i = "tangerine", children: s, defaultExpanded: c = !1, className: l }) {
	let [u, d] = e.useState(c), f = z(), p = e.useRef(null), m = e.useRef(null), h = e.useRef(null), g = e.useRef(null), _ = e.useRef(null), v = e.useRef(null), y = e.useRef(null), b = e.useRef(!1), x = e.useRef(u);
	x.current = u;
	let S = e.useRef({
		room: 380,
		compactW: 260,
		expandedW: 360,
		compactR: 26,
		bodyH: 0
	}), C = e.useCallback((e) => {
		let t = Math.max(0, Math.min(1, e)), n = e - t, { room: r, compactW: i, expandedW: a, compactR: o, bodyH: s } = S.current, c = m.current;
		if (c) {
			let e = i + (a - i) * t + n * Math.min(8, a - i), s = Math.max(i, Math.min(r, e)), l = o + (24 - o) * t;
			c.style.width = `${s.toFixed(2)}px`, c.style.borderRadius = `${Math.max(16, l).toFixed(2)}px`;
		}
		let l = _.current;
		if (l) {
			let n = Math.max(0, s * e);
			l.style.height = `${n.toFixed(2)}px`, l.style.visibility = !x.current && t <= .004 ? "hidden" : "";
		}
		let u = v.current;
		if (u) {
			let e = Math.max(0, Math.min(1, (t - .1) / .78));
			u.style.opacity = e.toFixed(3), u.style.transform = e >= .999 ? "" : `translate3d(0, ${((1 - e) * -6).toFixed(2)}px, 0) scale(${(.97 + .03 * e).toFixed(4)})`;
		}
		let d = y.current;
		d && (d.style.transform = `scaleY(${Math.max(0, 1 - t).toFixed(3)})`);
	}, []), w = os(C, {
		response: .31,
		dampingRatio: .85
	});
	return e.useLayoutEffect(() => {
		let e = () => {
			let e = p.current, t = h.current, n = g.current, r = v.current;
			if (!e || !t || !n) return;
			let i = e.clientWidth || 380, a = Math.min(380, i), o = 0;
			for (let e of Array.from(n.children)) o = Math.max(o, e.scrollWidth);
			let s = Math.ceil(o + 110), c = Math.min(a, Math.max(Math.min(196, a), Math.min(328, s))), l = x.current ? Math.min(a, S.current.compactW) : c, u = t.offsetHeight || 52, d = x.current ? S.current.compactR : Math.min(28, u / 2);
			r && (r.style.width = `${a}px`);
			let f = r ? r.offsetHeight : 0;
			S.current = {
				room: i,
				compactW: l,
				expandedW: a,
				compactR: d,
				bodyH: f
			}, C(w.stateRef.current.value);
		};
		if (e(), typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(e);
		return p.current && t.observe(p.current), v.current && t.observe(v.current), () => t.disconnect();
	}, [
		C,
		w,
		t,
		n,
		s
	]), e.useLayoutEffect(() => {
		b.current ? (u && _.current && (_.current.style.visibility = ""), w.animateTo(+!!u)) : (b.current = !0, w.setImmediate(+!!u));
	}, [u, w]), /* @__PURE__ */ a("div", {
		ref: p,
		className: B($.morphNotifHost, l),
		"data-expanded": u ? "true" : "false",
		"data-motion": f,
		onKeyDown: (e) => {
			e.key === "Escape" && u && (e.stopPropagation(), d(!1), h.current?.focus({ preventScroll: !0 }));
		},
		children: /* @__PURE__ */ o("div", {
			ref: m,
			"data-expanded": u ? "true" : "false",
			className: $.morphNotif,
			children: [/* @__PURE__ */ o("button", {
				ref: h,
				type: "button",
				"aria-expanded": u,
				onClick: () => d((e) => !e),
				className: $.morphNotifTrigger,
				children: [
					/* @__PURE__ */ a("span", {
						className: $.morphNotifDot,
						"data-tone": i,
						"aria-hidden": "true",
						children: r ?? /* @__PURE__ */ a(lb, {})
					}),
					/* @__PURE__ */ o("span", {
						ref: g,
						className: $.morphNotifHeading,
						children: [/* @__PURE__ */ a("span", {
							className: $.morphNotifTitle,
							children: t
						}), n && /* @__PURE__ */ a("span", {
							className: $.morphNotifSummary,
							children: n
						})]
					}),
					/* @__PURE__ */ a("span", {
						className: $.morphNotifToggle,
						"aria-hidden": "true",
						children: /* @__PURE__ */ o("svg", {
							viewBox: "0 0 12 12",
							width: "12",
							height: "12",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.8",
							strokeLinecap: "round",
							children: [/* @__PURE__ */ a("line", {
								x1: "2",
								y1: "6",
								x2: "10",
								y2: "6"
							}), /* @__PURE__ */ a("line", {
								ref: y,
								x1: "6",
								y1: "2",
								x2: "6",
								y2: "10",
								style: { transformOrigin: "6px 6px" }
							})]
						})
					})
				]
			}), s != null && /* @__PURE__ */ a("div", {
				ref: _,
				className: $.morphNotifDrawer,
				inert: !u,
				"aria-hidden": !u,
				children: /* @__PURE__ */ a("div", {
					ref: v,
					className: $.morphNotifBody,
					children: s
				})
			})]
		})
	});
}
// src/experimental/ExperimentalPickers.tsx
function db({ value: e, onValueChange: t, onConfirm: n, prefix: r = "$", maxLength: i = 7, allowDecimal: s = !0, className: c }) {
	let l = (n) => {
		(n !== "." || s && !e.includes(".")) && (e.length >= i || t(e === "0" && n !== "." ? n : e + n));
	}, u = () => {
		t(e.length <= 1 ? "0" : e.slice(0, -1));
	}, d = [
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8",
		"9",
		s ? "." : "C",
		"0",
		"⌫"
	];
	return /* @__PURE__ */ o("div", {
		className: B($.numPad, c),
		children: [
			/* @__PURE__ */ o("div", {
				className: $.numPadDisplay,
				children: [/* @__PURE__ */ a("span", {
					style: {
						fontSize: 13,
						fontWeight: 700,
						opacity: .78
					},
					children: "Amount"
				}), /* @__PURE__ */ o("span", {
					className: $.numPadValue,
					"aria-live": "polite",
					children: [r, e || "0"]
				})]
			}),
			/* @__PURE__ */ a("div", {
				className: $.numPadGrid,
				role: "group",
				"aria-label": "Number keypad",
				children: d.map((e) => /* @__PURE__ */ a("button", {
					type: "button",
					"data-action": e === "⌫" ? "backspace" : void 0,
					"aria-label": e === "⌫" ? "Backspace" : e === "C" ? "Clear" : e === "." ? "Decimal point" : `Digit ${e}`,
					className: $.numKey,
					onClick: () => {
						e === "⌫" ? u() : e === "C" ? t("0") : l(e);
					},
					children: e
				}, e))
			}),
			n && /* @__PURE__ */ o("button", {
				type: "button",
				"data-action": "confirm",
				className: $.numKey,
				style: {
					width: "100%",
					fontSize: 16
				},
				onClick: () => n(e),
				children: [
					"Send ",
					r,
					e || "0",
					" →"
				]
			})
		]
	});
}
var fb = Array.from({ length: 24 }, (e, t) => ({
	value: t,
	label: String(t).padStart(2, "0")
}));
function pb({ hour: t, minute: n, onChange: r, minuteStep: i = 5, perspective: s = !1, className: c }) {
	let l = e.useMemo(() => Array.from({ length: Math.floor(60 / i) }, (e, t) => {
		let n = t * i;
		return {
			value: n,
			label: String(n).padStart(2, "0")
		};
	}), [i]), u = Math.round(n / i) * i % 60;
	return /* @__PURE__ */ a("div", {
		className: B($.timePickerCard, c),
		children: /* @__PURE__ */ o("div", {
			className: $.timePickerDrums,
			children: [/* @__PURE__ */ a(ng, {
				label: "Hour",
				material: "butter",
				loop: !0,
				perspective: s,
				items: fb,
				value: t,
				onValueChange: (e) => r({
					hour: Number(e),
					minute: u
				})
			}), /* @__PURE__ */ a(ng, {
				label: "Minute",
				material: "pistachio",
				loop: !0,
				perspective: s,
				items: l,
				value: u,
				onValueChange: (e) => r({
					hour: t,
					minute: Number(e)
				})
			})]
		})
	});
}
var mb = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
], hb = [
	"Mo",
	"Tu",
	"We",
	"Th",
	"Fr",
	"Sa",
	"Su"
];
function gb({ value: t, onValueChange: n, markedDays: r = [
	4,
	9,
	14,
	19,
	24
], className: i }) {
	let [s, c] = e.useState(() => t ?? new Date(2026, 11, 24)), l = t ?? s, [u, d] = e.useState(l.getFullYear()), [f, p] = e.useState(l.getMonth()), m = (new Date(u, f, 1).getDay() + 6) % 7, h = new Date(u, f + 1, 0).getDate(), g = e.useMemo(() => new Set(r), [r]), _ = (e) => {
		let t = new Date(u, f + e, 1);
		d(t.getFullYear()), p(t.getMonth());
	}, v = (e) => {
		let r = new Date(u, f, e);
		t || c(r), n?.(r);
	};
	return /* @__PURE__ */ o("div", {
		className: B($.calRoot, i),
		role: "group",
		"aria-label": "Kinetic calendar",
		children: [
			/* @__PURE__ */ o("div", {
				className: $.calHeader,
				children: [/* @__PURE__ */ o("span", {
					className: $.calMonth,
					children: [
						mb[f],
						" ",
						u
					]
				}), /* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						gap: 6
					},
					children: [/* @__PURE__ */ a("button", {
						type: "button",
						className: $.calNavBtn,
						"aria-label": "Previous month",
						onClick: () => _(-1),
						children: "‹"
					}), /* @__PURE__ */ a("button", {
						type: "button",
						className: $.calNavBtn,
						"aria-label": "Next month",
						onClick: () => _(1),
						children: "›"
					})]
				})]
			}),
			/* @__PURE__ */ a("div", {
				className: $.calWeekdays,
				"aria-hidden": "true",
				children: hb.map((e) => /* @__PURE__ */ a("span", {
					className: $.calWeekday,
					children: e
				}, e))
			}),
			/* @__PURE__ */ o("div", {
				className: $.calGrid,
				children: [Array.from({ length: m }, (e, t) => /* @__PURE__ */ a("span", { "aria-hidden": "true" }, `empty-${t}`)), Array.from({ length: h }, (e, t) => {
					let n = t + 1, r = l.getFullYear() === u && l.getMonth() === f && l.getDate() === n;
					return /* @__PURE__ */ a("button", {
						type: "button",
						"aria-pressed": r,
						"aria-label": `${mb[f]} ${n}, ${u}`,
						"data-selected": r ? "true" : "false",
						"data-marked": g.has(n) ? "true" : "false",
						className: $.calDay,
						onClick: () => v(n),
						children: n
					}, n);
				})]
			})
		]
	});
}
function _b({ value: e, onValueChange: t, min: n = 5, max: r = 90, unit: i = "m", label: o = "Focus", color: s = "var(--mx-palette-tangerine)", size: c = 244, className: l }) {
	return /* @__PURE__ */ a(gg, {
		value: e,
		onValueChange: t,
		min: n,
		max: r,
		segments: 28,
		unit: i,
		label: o,
		activeColor: s,
		size: c,
		className: l
	});
}
function e8({ cards: t, activeId: n, onActiveChange: r, className: i }) {
	let [s, c] = e.useState(0), l = n ? Math.max(0, t.findIndex((e) => e.id === n)) : s, [u, d] = e.useState(0), [f, p] = e.useState(!1), m = e.useRef({
		active: !1,
		startX: 0,
		vel: ir(.7)
	}), h = (e) => {
		let n = (e % t.length + t.length) % t.length;
		c(n), t[n] && r?.(t[n].id);
	};
	return /* @__PURE__ */ a("div", {
		className: B($.walletStage, i),
		role: "region",
		"aria-label": "Card wallet",
		children: t.map((e, n) => {
			let r = (n - l + t.length) % t.length, i = r === 0, s = r * 24, c = 1 - r * .045, g = e.material === "ink", _ = g ? "var(--mx-surface-ink-card, var(--mx-palette-ink))" : `var(--mx-palette-${e.material})`, v = g ? "var(--mx-palette-milk)" : "var(--mx-palette-ink)", y = i ? u : 0, b = i ? u * .04 : r % 2 == 1 ? -1.4 : 1.4;
			return /* @__PURE__ */ o("button", {
				type: "button",
				className: $.walletCard,
				"aria-label": `${e.title}, balance ${e.amount}`,
				style: {
					background: _,
					color: v,
					zIndex: t.length - r,
					transform: `translate3d(${y.toFixed(1)}px, ${s}px, 0) scale(${c.toFixed(3)}) rotate(${b.toFixed(2)}deg)`,
					transition: i && f ? "none" : void 0
				},
				onClick: () => {
					Math.abs(u) < 8 && h(i ? l + 1 : n);
				},
				onPointerDown: (e) => {
					if (i && e.button === 0) {
						m.current.active = !0, m.current.startX = e.clientX, m.current.vel.reset(e.clientX, e.timeStamp), p(!0);
						try {
							e.currentTarget.setPointerCapture(e.pointerId);
						} catch {}
					}
				},
				onPointerMove: (e) => {
					if (!i || !m.current.active) return;
					let t = e.clientX - m.current.startX;
					m.current.vel.push(e.clientX, e.timeStamp), d(_t(t, 240, .72));
				},
				onPointerUp: () => {
					if (!i || !m.current.active) return;
					m.current.active = !1, p(!1);
					let e = m.current.vel.getVelocity();
					(Math.abs(u) > 76 || Math.abs(e) > 580) && h(l + (u < 0 ? 1 : -1)), d(0);
				},
				onPointerCancel: () => {
					m.current.active = !1, p(!1), d(0);
				},
				children: [/* @__PURE__ */ o("div", {
					style: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						width: "100%"
					},
					children: [/* @__PURE__ */ a("span", {
						style: {
							fontFamily: "var(--mx-font-display)",
							fontWeight: 800,
							fontSize: 15
						},
						children: e.title
					}), e.last4 && /* @__PURE__ */ o("span", {
						style: {
							fontFamily: "var(--mx-font-mono)",
							fontSize: 12,
							opacity: .72
						},
						children: ["•••• ", e.last4]
					})]
				}), /* @__PURE__ */ o("div", { children: [e.subtitle && /* @__PURE__ */ a("div", {
					style: {
						fontSize: 12.5,
						opacity: .72,
						marginBottom: 4
					},
					children: e.subtitle
				}), /* @__PURE__ */ a("div", {
					style: {
						fontFamily: "var(--mx-font-display)",
						fontSize: 36,
						fontWeight: 800,
						letterSpacing: "var(--mx-tracking-display)",
						lineHeight: 1,
						fontVariantNumeric: "tabular-nums"
					},
					children: e.amount
				})] })]
			}, e.id);
		})
	});
}
function t8({ revealContent: t, children: n, threshold: r = 58, className: i }) {
	let [s, c] = e.useState(0), [l, u] = e.useState(!1), [d, f] = e.useState(!1), p = e.useRef(null), m = l ? r : s;
	return /* @__PURE__ */ o("div", {
		className: B($.pullHost, i),
		children: [/* @__PURE__ */ o("div", {
			className: $.pullSecret,
			"aria-hidden": m < 10,
			children: [/* @__PURE__ */ a("div", { children: t }), /* @__PURE__ */ a("button", {
				type: "button",
				onClick: () => u((e) => !e),
				style: {
					appearance: "none",
					border: 0,
					borderRadius: 999,
					padding: "5px 11px",
					background: "var(--mx-palette-ink)",
					color: "var(--mx-palette-milk)",
					fontFamily: "var(--mx-font-display)",
					fontSize: 12,
					fontWeight: 750,
					cursor: "pointer"
				},
				children: l ? "Hide" : "Pin"
			})]
		}), /* @__PURE__ */ o("div", {
			className: $.pullCurtain,
			style: {
				marginTop: -56,
				transform: `translate3d(0, ${m.toFixed(1)}px, 0)`,
				transition: d ? "none" : "transform 420ms var(--mx-ease-bouncy)"
			},
			onPointerDown: (e) => {
				if (e.button === 0) {
					p.current = e.clientY - m, f(!0);
					try {
						e.currentTarget.setPointerCapture(e.pointerId);
					} catch {}
				}
			},
			onPointerMove: (e) => {
				if (p.current === null) return;
				let t = Math.max(0, e.clientY - p.current);
				c(_t(t, 118, .7));
			},
			onPointerUp: () => {
				p.current !== null && (p.current = null, f(!1), u(s >= r * .72), c(0));
			},
			onPointerCancel: () => {
				p.current = null, f(!1), c(0);
			},
			children: [/* @__PURE__ */ o("div", {
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					marginBottom: 10
				},
				children: [/* @__PURE__ */ a("span", { style: {
					width: 38,
					height: 4,
					borderRadius: 99,
					background: "var(--mx-color-handle)",
					display: "inline-block"
				} }), /* @__PURE__ */ a("button", {
					type: "button",
					onClick: () => u((e) => !e),
					style: {
						appearance: "none",
						border: 0,
						background: "transparent",
						color: "var(--mx-color-text-muted)",
						fontFamily: "var(--mx-font-display)",
						fontSize: 12,
						fontWeight: 700,
						cursor: "pointer"
					},
					children: l ? "Close tray ↑" : "Pull down ↓"
				})]
			}), n]
		})]
	});
}
var n8 = [
	{
		name: "Tangerine",
		hex: "#FF784F",
		rgb: [
			255,
			120,
			79
		]
	},
	{
		name: "Butter",
		hex: "#FFE58F",
		rgb: [
			255,
			229,
			143
		]
	},
	{
		name: "Pistachio",
		hex: "#E5F5BC",
		rgb: [
			229,
			245,
			188
		]
	},
	{
		name: "Periwinkle",
		hex: "#B8B8FF",
		rgb: [
			184,
			184,
			255
		]
	},
	{
		name: "Bubblegum",
		hex: "#FFC9D8",
		rgb: [
			255,
			201,
			216
		]
	},
	{
		name: "Sky",
		hex: "#AFE4FF",
		rgb: [
			175,
			228,
			255
		]
	}
];
function r8(e, t, n) {
	return `#${[
		Math.round(e[0] * (1 - n) + t[0] * n),
		Math.round(e[1] * (1 - n) + t[1] * n),
		Math.round(e[2] * (1 - n) + t[2] * n)
	].map((e) => e.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function i8({ onApplyColor: t, className: n }) {
	let [r, i] = e.useState(0), [s, c] = e.useState(3), [l, u] = e.useState(.5), d = e.useRef(null), f = e.useRef(!1), p = n8[r], m = n8[s], h = r8(p.rgb, m.rgb, l), g = (e) => {
		let t = d.current;
		if (!t) return;
		let n = t.getBoundingClientRect();
		u(Math.max(0, Math.min(1, (e - n.left) / Math.max(1, n.width))));
	};
	return /* @__PURE__ */ o("div", {
		className: B($.mixerRoot, n),
		children: [/* @__PURE__ */ o("div", {
			ref: d,
			role: "slider",
			tabIndex: 0,
			"aria-label": `Blend ${p.name} and ${m.name}`,
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			"aria-valuenow": Math.round(l * 100),
			className: $.mixerBowl,
			style: {
				background: h,
				color: "#171717",
				cursor: "ew-resize",
				touchAction: "none"
			},
			onPointerDown: (e) => {
				if (e.button === 0) {
					f.current = !0;
					try {
						e.currentTarget.setPointerCapture(e.pointerId);
					} catch {}
					g(e.clientX);
				}
			},
			onPointerMove: (e) => {
				f.current && g(e.clientX);
			},
			onPointerUp: () => {
				f.current = !1;
			},
			onPointerCancel: () => {
				f.current = !1;
			},
			onKeyDown: (e) => {
				e.key === "ArrowRight" ? (e.preventDefault(), u((e) => Math.min(1, e + .1))) : e.key === "ArrowLeft" && (e.preventDefault(), u((e) => Math.max(0, e - .1)));
			},
			children: [/* @__PURE__ */ o("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					gap: 8
				},
				children: [/* @__PURE__ */ o("span", {
					style: {
						fontFamily: "var(--mx-font-display)",
						fontSize: 13,
						fontWeight: 800,
						opacity: .88
					},
					children: [
						p.name,
						" ",
						Math.round((1 - l) * 100),
						"% + ",
						m.name,
						" ",
						Math.round(l * 100),
						"%"
					]
				}), t && /* @__PURE__ */ a("button", {
					type: "button",
					onClick: (e) => {
						e.stopPropagation(), t(h);
					},
					style: {
						appearance: "none",
						border: 0,
						borderRadius: 999,
						padding: "6px 12px",
						background: "#171717",
						color: "#FAF9F6",
						fontFamily: "var(--mx-font-display)",
						fontSize: 12,
						fontWeight: 750,
						cursor: "pointer"
					},
					children: "Tint Mercury"
				})]
			}), /* @__PURE__ */ o("div", {
				style: {
					display: "flex",
					alignItems: "baseline",
					justifyContent: "space-between",
					gap: 10
				},
				children: [/* @__PURE__ */ a("span", {
					style: {
						fontFamily: "var(--mx-font-display)",
						fontSize: 32,
						fontWeight: 800,
						letterSpacing: "-0.02em"
					},
					children: h
				}), /* @__PURE__ */ a("span", {
					style: {
						fontSize: 12,
						fontWeight: 700,
						opacity: .86
					},
					children: "Drag across bowl ↔"
				})]
			})]
		}), /* @__PURE__ */ a("div", {
			className: $.mixerDroplets,
			role: "group",
			"aria-label": "Pigment droplets",
			children: n8.map((e, t) => {
				let n = t === r || t === s;
				return /* @__PURE__ */ a("button", {
					type: "button",
					"aria-label": `Mix with ${e.name}`,
					"aria-pressed": n,
					"data-selected": n ? "true" : "false",
					className: $.mixerDrop,
					style: { background: e.hex },
					onClick: () => {
						t !== r && t !== s && (i(s), c(t));
					}
				}, e.name);
			})
		})]
	});
}
// src/index.ts
var a8 = oe.version;
export { nn as ACCENT_PRESETS, iu as Accordion, fy as ActionSheet, i4 as ActivityFeed, e2 as Alert, to as AlertDialog, _6 as AnimatedCounter, g6 as AnimatedNumber, c4 as AreaChart, o1 as AspectRatio, n0 as Autocomplete, mu as Avatar, p_ as AvatarGroup, _u as Badge, t2 as Banner, hm as BarChart, sy as BottomSheet, rv as Breadcrumbs, V as Button, na as ButtonGroup, pm as CHART_PALETTE, u0 as Calendar, f4 as CalendarHeatmap, n1 as Card, og as CardStack, h4 as Carousel, lh as CarouselGallery, p4 as ChartLegend, m4 as ChartTooltip, hl as Checkbox, p1 as CheckboxGroup, ed as Chip, f_ as CircularProgress, su as Collapsible, nv as CollapsibleSidebar, o0 as ColorPicker, _o as Combobox, iy as CommandPalette, c2 as ConfirmationPopover, d2 as ConnectionStatus, a1 as Container, rs as ContextMenu, l2 as CopyButton, sf as DEFAULT_TOAST_ICONS, fd as DEFAULT_TOAST_SPRINGS, g2 as DataTable, f0 as DatePicker, p0 as DateRangePicker, o4 as DescriptionList, pa as Dialog, c_ as Divider, ec as Dock, gm as DonutChart, i8 as DraggableColorMixer, o3 as DraggableList, oy as Drawer, sv as DropdownMenu, h0 as Dropzone, n6 as DynamicIsland, _1 as EditableText, _g as ElasticAccordion, cb as ElasticBottomNavigation, db as ElasticNumberPad, d6 as ElasticSwitch, f3 as EmojiPicker, dd as EmptyState, o2 as ErrorState, o6 as ExpandableCard, er as ExpressionScope, mc as Field, fl as Fieldset, g0 as FileUpload, _4 as Filmstrip, ph as FilmstripGallery, u6 as FloatingDock, u6 as MercuryDock, l3 as FloatingToolbar, l6 as FluidBottomSheet, dl as Form, c1 as FormField, py as FullscreenDialog, u4 as Gauge, _r as GlidingHighlight, hr as GooeyLayer, i1 as Grid, i_ as Heading, d4 as Heatmap, ry as HoverCard, o_ as Icon, ta as IconButton, n3 as ImageComparison, g4 as ImageGallery, t3 as ImageZoom, n2 as InlineMessage, pc as Input, d1 as InputGroup, _b as InteractiveRadialDial, c3 as KanbanBoard, gb as KineticCalendar, cg as KineticType, oh as Lightbox, mm as LineChart, a_ as Link, r6 as LiquidButton, ib as LiquidProgress, rg as LiquidRange, m6 as LiquidSlider, a6 as LiquidTabs, rd as ListGroup, t4 as ListItem, id as ListRow, a2 as LoadingOverlay, h_ as MERCURY_MARK_PATH, a8 as MERCURY_VERSION, dt as MOTION_DURATIONS, ft as MOTION_EASING, pt as MOTION_SPRINGS, t_ as MagneticDock, sb as MagneticSegmentedControl, hh as MasonryGallery, e3 as MasonryGrid, _i as Menu, ov as Menubar, g_ as MercuryMark, du as Meter, rb as MorphingCheckbox, hg as MorphingFab, ub as MorphingNotification, i6 as MorphingPopover, h6 as MorphingSearch, et as MotionProvider, t0 as MultiSelect, ev as NavigationBar, p2 as NotificationCenter, sl as NumberField, sl as NumberInput, eb as NumberTicker, ll as OTPField, ll as OTPInput, f2 as OfflineIndicator, lg as OrbitMenu, f1 as PINInput, iv as Pagination, rl as PasswordField, rl as PasswordInput, e_ as PeelCard, U as Popover, lu as Progress, m2 as PullToRefresh, t8 as PullToReveal, l4 as RadialProgress, _l as RadioGroup, g1 as RangeSlider, r0 as Rating, p3 as ReactionBar, dc as Reactions, s3 as ReorderableGrid, r3 as ResizablePanels, ng as RollingPicker, pb as RollingTimePicker, od as ScrollArea, i3 as ScrollProgress, a3 as ScrollShadow, u1 as SearchField, nc as SegmentedControl, gg as SegmentedGauge, co as Select, u3 as SelectionToolbar, m3 as ShareSheet, dy as Sheet, tv as Sidebar, cd as Skeleton, tu as Slider, f6 as SmartToastStack, r2 as Snackbar, _2 as SortableTable, _m as Sparkline, my as SpeedDial, d_ as Spinner, ra as SplitButton, ay as SpotlightSearch, r1 as Stack, p6 as StackedToasts, s4 as StatCard, l_ as StatusDot, av as Stepper, sg as StickerBadge, ob as StickerReactions, tb as StretchableButton, s2 as SuccessState, e1 as Surface, fh as SwipeDeck, e8 as SwipeableCardWallet, n4 as SwipeableListItem, oc as Switch, pf as TOAST_TIMING, ic as Tabs, u_ as Tag, e0 as TagInput, r_ as Text, _c as TextArea, _c as Textarea, l1 as TextField, hn as ThemeProvider, rr as ThemeToggle, m0 as TimePicker, r4 as Timeline, am as Toaster, m1 as Toggle, h1 as ToggleGroup, ny as Tooltip, as as TooltipBar, a4 as TreeView, i2 as UndoToast, s1 as ValidationMessage, _0 as VerticalTabs, e4 as VirtualizedList, s_ as VisuallyHidden, np as createToaster, ir as createVelocityTracker, se as defaultMotion, sr as elasticClamp, cr as expressionAmplitude, ot as isMercurySoundEnabled, ut as playTactile, ar as projectInertia, nt as resolveMotion, _t as rubberBand, st as setMercurySoundEnabled, or as snapToNearest, gt as stepSpring, ct as subscribeMercurySound, rp as toast, md as toastSpringEasing, _n as useExpression, dr as useMagneticPull, tt as useMotionSettings, u2 as useOnlineStatus, z as useResolvedMotion, os as useSpringAnimation, ur as useTactilePress, gn as useTheme, om as useToast };
