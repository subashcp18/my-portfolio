(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/NextPage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NextPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-spring.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const RING_RADIUS = 33;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
function subscribeReducedMotion(callback) {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    mediaQuery.addEventListener("change", callback);
    return ()=>mediaQuery.removeEventListener("change", callback);
}
function getClientReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getServerReducedMotion() {
    return false;
}
function isEditableTarget(target) {
    if (!(target instanceof HTMLElement)) return false;
    const tagName = target.tagName;
    return tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT" || target.isContentEditable;
}
function NextPage({ label, href, kicker = "Next page", autoAdvance = true }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const prefersReduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeReducedMotion, getClientReducedMotion, getServerReducedMotion);
    const progress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const smoothProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(progress, {
        stiffness: 120,
        damping: 24
    });
    const strokeDashoffset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(smoothProgress, [
        0,
        1
    ], [
        RING_CIRCUMFERENCE,
        0
    ]);
    const navigatedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const lastInputTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const rafIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastFrameTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const touchLastYRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NextPage.useEffect": ()=>{
            if (!autoAdvance || prefersReduced || !href) return;
            const stopDrainLoop = {
                "NextPage.useEffect.stopDrainLoop": ()=>{
                    if (rafIdRef.current !== null) {
                        cancelAnimationFrame(rafIdRef.current);
                        rafIdRef.current = null;
                    }
                    lastFrameTimeRef.current = null;
                }
            }["NextPage.useEffect.stopDrainLoop"];
            const tick = {
                "NextPage.useEffect.tick": (now)=>{
                    if (navigatedRef.current || progress.get() <= 0) {
                        stopDrainLoop();
                        return;
                    }
                    const prev = lastFrameTimeRef.current ?? now;
                    lastFrameTimeRef.current = now;
                    const dt = Math.min((now - prev) / 1000, 0.1);
                    if (now - lastInputTimeRef.current >= 500) {
                        const next = Math.max(0, progress.get() - 0.8 * dt);
                        progress.set(next);
                        if (next <= 0) {
                            stopDrainLoop();
                            return;
                        }
                    }
                    rafIdRef.current = requestAnimationFrame(tick);
                }
            }["NextPage.useEffect.tick"];
            const ensureDrainLoop = {
                "NextPage.useEffect.ensureDrainLoop": ()=>{
                    if (rafIdRef.current !== null || progress.get() <= 0) return;
                    lastFrameTimeRef.current = performance.now();
                    rafIdRef.current = requestAnimationFrame(tick);
                }
            }["NextPage.useEffect.ensureDrainLoop"];
            const isAtBottom = {
                "NextPage.useEffect.isAtBottom": ()=>Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2
            }["NextPage.useEffect.isAtBottom"];
            const applyDelta = {
                "NextPage.useEffect.applyDelta": (delta)=>{
                    if (navigatedRef.current || !isAtBottom()) return;
                    lastInputTimeRef.current = performance.now();
                    const next = Math.max(0, Math.min(1, progress.get() + delta));
                    progress.set(next);
                    if (next >= 1) {
                        navigatedRef.current = true;
                        stopDrainLoop();
                        router.push(href);
                        return;
                    }
                    if (next > 0) {
                        ensureDrainLoop();
                    } else {
                        stopDrainLoop();
                    }
                }
            }["NextPage.useEffect.applyDelta"];
            const onWheel = {
                "NextPage.useEffect.onWheel": (event)=>{
                    if (event.deltaY > 0) {
                        applyDelta(event.deltaY / 1000);
                    } else if (event.deltaY < 0) {
                        applyDelta(-(Math.abs(event.deltaY) / 200));
                    }
                }
            }["NextPage.useEffect.onWheel"];
            const onTouchStart = {
                "NextPage.useEffect.onTouchStart": (event)=>{
                    if (event.touches.length > 0) {
                        touchLastYRef.current = event.touches[0].clientY;
                    }
                }
            }["NextPage.useEffect.onTouchStart"];
            const onTouchMove = {
                "NextPage.useEffect.onTouchMove": (event)=>{
                    if (event.touches.length === 0) return;
                    const currentY = event.touches[0].clientY;
                    if (touchLastYRef.current === null) {
                        touchLastYRef.current = currentY;
                        return;
                    }
                    const dy = touchLastYRef.current - currentY;
                    touchLastYRef.current = currentY;
                    if (dy > 0) {
                        applyDelta(dy / 260);
                    } else if (dy < 0) {
                        applyDelta(-(Math.abs(dy) / 100));
                    }
                }
            }["NextPage.useEffect.onTouchMove"];
            const onTouchEnd = {
                "NextPage.useEffect.onTouchEnd": ()=>{
                    touchLastYRef.current = null;
                }
            }["NextPage.useEffect.onTouchEnd"];
            const onKeyDown = {
                "NextPage.useEffect.onKeyDown": (event)=>{
                    if (isEditableTarget(event.target)) return;
                    if (event.key === "PageDown" || event.key === "ArrowDown" || event.key === " " || event.code === "Space") {
                        applyDelta(0.12);
                    }
                }
            }["NextPage.useEffect.onKeyDown"];
            window.addEventListener("wheel", onWheel, {
                passive: true
            });
            window.addEventListener("touchstart", onTouchStart, {
                passive: true
            });
            window.addEventListener("touchmove", onTouchMove, {
                passive: true
            });
            window.addEventListener("touchend", onTouchEnd, {
                passive: true
            });
            window.addEventListener("touchcancel", onTouchEnd, {
                passive: true
            });
            window.addEventListener("keydown", onKeyDown);
            return ({
                "NextPage.useEffect": ()=>{
                    stopDrainLoop();
                    window.removeEventListener("wheel", onWheel);
                    window.removeEventListener("touchstart", onTouchStart);
                    window.removeEventListener("touchmove", onTouchMove);
                    window.removeEventListener("touchend", onTouchEnd);
                    window.removeEventListener("touchcancel", onTouchEnd);
                    window.removeEventListener("keydown", onKeyDown);
                }
            })["NextPage.useEffect"];
        }
    }["NextPage.useEffect"], [
        autoAdvance,
        href,
        prefersReduced,
        progress,
        router
    ]);
    if (!href) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "next-page-strip w-full border-t border-[rgba(255,255,255,0.10)] bg-[#0c0c0c] text-[#f4f3f0]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: href,
            className: "group mx-auto flex min-h-[clamp(200px,32svh,340px)] w-full max-w-[1400px] items-center justify-between gap-8 px-6 pb-[calc(3rem+env(safe-area-inset-bottom,0px))] pt-12 md:px-12 lg:px-16",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-sans text-xs uppercase tracking-[0.16em] text-[rgba(244,243,240,0.6)]",
                            children: kicker
                        }, void 0, false, {
                            fileName: "[project]/components/NextPage.tsx",
                            lineNumber: 215,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 font-display text-[clamp(2.5rem,8vw,8rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#f4f3f0]",
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/NextPage.tsx",
                            lineNumber: 218,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/NextPage.tsx",
                    lineNumber: 214,
                    columnNumber: 9
                }, this),
                autoAdvance ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-[72px] sm:w-[72px]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 72 72",
                            "aria-hidden": "true",
                            className: "h-full w-full -rotate-90",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "36",
                                    cy: "36",
                                    r: RING_RADIUS,
                                    fill: "none",
                                    stroke: "rgba(255,255,255,0.18)",
                                    strokeWidth: 2,
                                    vectorEffect: "non-scaling-stroke"
                                }, void 0, false, {
                                    fileName: "[project]/components/NextPage.tsx",
                                    lineNumber: 230,
                                    columnNumber: 15
                                }, this),
                                !prefersReduced && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].circle, {
                                    cx: "36",
                                    cy: "36",
                                    r: RING_RADIUS,
                                    fill: "none",
                                    stroke: "#f4f3f0",
                                    strokeWidth: 2,
                                    strokeLinecap: "round",
                                    strokeDasharray: RING_CIRCUMFERENCE,
                                    style: {
                                        strokeDashoffset
                                    },
                                    vectorEffect: "non-scaling-stroke"
                                }, void 0, false, {
                                    fileName: "[project]/components/NextPage.tsx",
                                    lineNumber: 240,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/NextPage.tsx",
                            lineNumber: 225,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                            "aria-hidden": "true",
                            className: "absolute h-[22px] w-[22px] text-[#f4f3f0] transition-transform duration-300 group-hover:translate-x-1"
                        }, void 0, false, {
                            fileName: "[project]/components/NextPage.tsx",
                            lineNumber: 254,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/NextPage.tsx",
                    lineNumber: 224,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[rgba(255,255,255,0.2)] text-[#f4f3f0] transition-colors duration-300 group-hover:border-[#f4f3f0] group-hover:bg-[#f4f3f0] group-hover:text-[#0f0f0f] group-focus-visible:border-[#f4f3f0] group-focus-visible:bg-[#f4f3f0] group-focus-visible:text-[#0f0f0f] sm:h-[72px] sm:w-[72px]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                        "aria-hidden": "true",
                        className: "h-[22px] w-[22px] transition-transform duration-300 group-hover:translate-x-1"
                    }, void 0, false, {
                        fileName: "[project]/components/NextPage.tsx",
                        lineNumber: 261,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/NextPage.tsx",
                    lineNumber: 260,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/NextPage.tsx",
            lineNumber: 210,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/NextPage.tsx",
        lineNumber: 209,
        columnNumber: 5
    }, this);
}
_s(NextPage, "mANZQK5EAixX+EWU+3uTXaF1qBk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"]
    ];
});
_c = NextPage;
var _c;
__turbopack_context__.k.register(_c, "NextPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ProjectDetailMotion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProjectBlockReveal",
    ()=>ProjectBlockReveal,
    "ProjectTitleReveal",
    ()=>ProjectTitleReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$intro$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/intro.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
function ProjectTitleReveal({ children, className = "" }) {
    _s();
    const ready = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$intro$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIntroReady"])();
    const prefersReduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const shown = Boolean(prefersReduced || ready);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].h1, {
        initial: prefersReduced ? false : {
            opacity: 0,
            y: 24
        },
        animate: {
            opacity: shown ? 1 : 0,
            y: shown ? 0 : 24
        },
        transition: {
            duration: prefersReduced ? 0 : 0.7,
            ease: [
                0.22,
                1,
                0.36,
                1
            ]
        },
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ProjectDetailMotion.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(ProjectTitleReveal, "oyGEdQqP64fDYIdusfM4YA6U3IU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$intro$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIntroReady"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = ProjectTitleReveal;
function ProjectBlockReveal({ children, className = "" }) {
    _s1();
    const prefersReduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: prefersReduced ? false : {
            opacity: 0,
            y: 24
        },
        whileInView: {
            opacity: 1,
            y: 0
        },
        viewport: {
            once: true,
            margin: "-80px"
        },
        transition: {
            duration: prefersReduced ? 0 : 0.7,
            ease: [
                0.22,
                1,
                0.36,
                1
            ]
        },
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ProjectDetailMotion.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_s1(ProjectBlockReveal, "+unYVajia9EPCCnuCfd4PsBxgcE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c1 = ProjectBlockReveal;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProjectTitleReveal");
__turbopack_context__.k.register(_c1, "ProjectBlockReveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_032mcbx1fb--4._.js.map