module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/projects/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectsPage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-rsc] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-rsc] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$github$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Github$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/github.js [app-rsc] (ecmascript) <export default as Github>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-rsc] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$github$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/github.ts [app-rsc] (ecmascript)");
;
;
;
;
const metadata = {
    title: "Projects & Open Source — Subash",
    description: "All selected projects, repositories, and open-source contributions by Subash."
};
async function ProjectsPage() {
    const username = ("TURBOPACK compile-time value", "subashcp18") || "subashcp18";
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$github$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchGitHubData"])(username);
    const repos = data?.repos || [];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen bg-[#f4f3f0] text-[#111111] px-6 md:px-12 lg:px-16 py-16 md:py-24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-5xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-12",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black transition-colors px-4 py-2 rounded-full border border-neutral-300 hover:border-black bg-white/50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/app/projects/page.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Back to Home"
                            }, void 0, false, {
                                fileName: "[project]/app/projects/page.tsx",
                                lineNumber: 25,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/projects/page.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/projects/page.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs uppercase font-mono tracking-widest text-neutral-500",
                            children: "/LIVE REPOSITORY ARCHIVE"
                        }, void 0, false, {
                            fileName: "[project]/app/projects/page.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-4xl md:text-6xl font-black uppercase tracking-tight text-[#111111] mt-2",
                            children: "Projects & Open Source"
                        }, void 0, false, {
                            fileName: "[project]/app/projects/page.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 text-base md:text-lg text-neutral-600 max-w-2xl leading-relaxed",
                            children: [
                                "Live repositories and open-source tools maintained by @",
                                username,
                                "."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/projects/page.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/projects/page.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col border-t border-black/10",
                    children: repos.map((repo)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "group border-b border-black/10 py-8 transition-colors hover:bg-black/[0.015] -mx-4 px-4 rounded-2xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row md:items-baseline justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-2xl font-bold tracking-tight text-[#111111]",
                                                            children: repo.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/projects/page.tsx",
                                                            lineNumber: 52,
                                                            columnNumber: 21
                                                        }, this),
                                                        repo.stargazerCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "flex items-center gap-1 font-mono text-xs text-neutral-500",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                    className: "w-3.5 h-3.5 fill-current"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/projects/page.tsx",
                                                                    lineNumber: 57,
                                                                    columnNumber: 25
                                                                }, this),
                                                                repo.stargazerCount
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/projects/page.tsx",
                                                            lineNumber: 56,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/projects/page.tsx",
                                                    lineNumber: 51,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-2 text-sm text-neutral-600 max-w-2xl leading-relaxed",
                                                    children: repo.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/projects/page.tsx",
                                                    lineNumber: 62,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/projects/page.tsx",
                                            lineNumber: 50,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 shrink-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: repo.url,
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "p-2.5 rounded-full border border-neutral-300 hover:border-black hover:bg-white text-neutral-700 hover:text-black transition-all",
                                                    title: "View GitHub Repository",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$github$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Github$3e$__["Github"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/projects/page.tsx",
                                                        lineNumber: 75,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/projects/page.tsx",
                                                    lineNumber: 68,
                                                    columnNumber: 19
                                                }, this),
                                                repo.homepageUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: repo.homepageUrl,
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "p-2.5 rounded-full border border-neutral-300 hover:border-black hover:bg-white text-neutral-700 hover:text-black transition-all",
                                                    title: "Open Live Preview",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/projects/page.tsx",
                                                        lineNumber: 86,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/projects/page.tsx",
                                                    lineNumber: 79,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/projects/page.tsx",
                                            lineNumber: 67,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/projects/page.tsx",
                                    lineNumber: 49,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 flex flex-wrap gap-2",
                                    children: [
                                        repo.primaryLanguage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs bg-neutral-200/60 text-neutral-800 px-2.5 py-1 rounded-full font-medium flex items-center gap-1.5",
                                            children: [
                                                repo.primaryLanguage.color && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-2 h-2 rounded-full inline-block",
                                                    style: {
                                                        backgroundColor: repo.primaryLanguage.color
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/app/projects/page.tsx",
                                                    lineNumber: 97,
                                                    columnNumber: 23
                                                }, this),
                                                repo.primaryLanguage.name
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/projects/page.tsx",
                                            lineNumber: 95,
                                            columnNumber: 19
                                        }, this),
                                        repo.topics.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs bg-neutral-200/40 text-neutral-600 px-2.5 py-1 rounded-full font-medium",
                                                children: [
                                                    "#",
                                                    tag
                                                ]
                                            }, tag, true, {
                                                fileName: "[project]/app/projects/page.tsx",
                                                lineNumber: 106,
                                                columnNumber: 19
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/projects/page.tsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, repo.id, true, {
                            fileName: "[project]/app/projects/page.tsx",
                            lineNumber: 45,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/projects/page.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/projects/page.tsx",
            lineNumber: 17,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/projects/page.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/projects/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/projects/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/lib/github.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchGitHubData",
    ()=>fetchGitHubData
]);
const GITHUB_GRAPHQL_API = "https://api.github.com/graphql";
function mapGraphQLRepo(repo, isPinned) {
    return {
        id: repo.id,
        name: repo.name,
        description: repo.description || "No description provided.",
        url: repo.url,
        homepageUrl: repo.homepageUrl ?? undefined,
        stargazerCount: repo.stargazerCount || 0,
        forkCount: repo.forkCount || 0,
        primaryLanguage: repo.primaryLanguage ?? undefined,
        topics: repo.repositoryTopics?.nodes?.map((node)=>node.topic.name) || [],
        updatedAt: repo.updatedAt,
        isFork: repo.isFork,
        isPinned
    };
}
function getFallbackData(username) {
    const totalWeeks = 52;
    const daysPerWeek = 7;
    const days = [];
    const endDate = new Date();
    const startDate = new Date(endDate);
    startDate.setDate(endDate.getDate() - (totalWeeks * daysPerWeek - 1));
    let totalContributions = 0;
    for(let i = 0; i < totalWeeks * daysPerWeek; i++){
        const d = new Date(startDate);
        d.setDate(startDate.getDate() + i);
        const seed = Math.sin(i * 1234.567 + 43) * 10000 % 1;
        let count = 0;
        let level = "NONE";
        if (seed > 0.45 && seed <= 0.75) {
            count = 1 + Math.floor(Math.abs(seed * 3 % 3));
            level = "FIRST_QUARTILE";
        } else if (seed > 0.75 && seed <= 0.9) {
            count = 4 + Math.floor(Math.abs(seed * 3 % 3));
            level = "SECOND_QUARTILE";
        } else if (seed > 0.9 && seed <= 0.97) {
            count = 7 + Math.floor(Math.abs(seed * 3 % 3));
            level = "THIRD_QUARTILE";
        } else if (seed > 0.97) {
            count = 10 + Math.floor(Math.abs(seed * 4 % 4));
            level = "FOURTH_QUARTILE";
        }
        totalContributions += count;
        days.push({
            date: d.toISOString().split("T")[0],
            contributionCount: count,
            level
        });
    }
    const fallbackRepos = [
        {
            id: "repo-1",
            name: "mybus",
            description: "Real-time municipal bus transit tracker with live GPS geofencing, crowd telemetry, and offline navigation maps.",
            url: `https://github.com/${username}/mybus`,
            homepageUrl: "https://mybus.app",
            stargazerCount: 14,
            forkCount: 3,
            primaryLanguage: {
                name: "Dart",
                color: "#00B4AB"
            },
            topics: [
                "flutter",
                "firebase",
                "maps-api",
                "state-management"
            ],
            updatedAt: "2026-06-01T00:00:00.000Z",
            isFork: false,
            isPinned: true
        },
        {
            id: "repo-2",
            name: "iot-energy-monitor",
            description: "Embedded firmware and cloud telemetry dashboard for real-time electrical load analysis and safety cut-offs.",
            url: `https://github.com/${username}/iot-energy-monitor`,
            stargazerCount: 9,
            forkCount: 2,
            primaryLanguage: {
                name: "C++",
                color: "#f34b7d"
            },
            topics: [
                "esp32",
                "mqtt",
                "iot",
                "websockets"
            ],
            updatedAt: "2026-05-15T00:00:00.000Z",
            isFork: false,
            isPinned: true
        },
        {
            id: "repo-3",
            name: "my-portfolio",
            description: "Motion-driven developer portfolio built with Next.js App Router, Tailwind CSS, Three.js, and Framer Motion.",
            url: `https://github.com/${username}/my-portfolio`,
            homepageUrl: "https://majd-portfolio.framer.website",
            stargazerCount: 28,
            forkCount: 6,
            primaryLanguage: {
                name: "TypeScript",
                color: "#3178c6"
            },
            topics: [
                "nextjs",
                "threejs",
                "tailwind",
                "framer-motion"
            ],
            updatedAt: "2026-05-01T00:00:00.000Z",
            isFork: false,
            isPinned: true
        },
        {
            id: "repo-4",
            name: "flutter-calculator",
            description: "Neumorphic mathematical computation suite with responsive haptic touch gestures and theme engines.",
            url: `https://github.com/${username}/flutter-calculator`,
            stargazerCount: 7,
            forkCount: 1,
            primaryLanguage: {
                name: "Dart",
                color: "#00B4AB"
            },
            topics: [
                "flutter",
                "bloc",
                "custom-painter",
                "mobile"
            ],
            updatedAt: "2026-04-20T00:00:00.000Z",
            isFork: false,
            isPinned: false
        },
        {
            id: "repo-5",
            name: "webstormers-portal",
            description: "Client portal and mobile e-commerce application with seamless biometrics and push synchronization.",
            url: `https://github.com/${username}`,
            stargazerCount: 5,
            forkCount: 0,
            primaryLanguage: {
                name: "Dart",
                color: "#00B4AB"
            },
            topics: [
                "flutter",
                "rest-api",
                "payment-sdk"
            ],
            updatedAt: "2026-04-10T00:00:00.000Z",
            isFork: false,
            isPinned: false
        },
        {
            id: "repo-6",
            name: "flutter-ui-kit",
            description: "Reusable component collection and design tokens engineered for production mobile applications.",
            url: `https://github.com/${username}`,
            stargazerCount: 12,
            forkCount: 4,
            primaryLanguage: {
                name: "Dart",
                color: "#00B4AB"
            },
            topics: [
                "flutter",
                "ui-kit",
                "design-system"
            ],
            updatedAt: "2026-04-01T00:00:00.000Z",
            isFork: false,
            isPinned: false
        }
    ];
    return {
        totalContributions: Math.max(864, totalContributions),
        days,
        repos: fallbackRepos
    };
}
async function fetchGitHubData(username) {
    const token = process.env.GITHUB_TOKEN;
    if (!token) {
        console.warn("GITHUB_TOKEN is not set in environment variables. Using graceful fallback data.");
        return getFallbackData(username);
    }
    const query = `
    query($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              id
              name
              description
              url
              homepageUrl
              stargazerCount
              forkCount
              isFork
              isPrivate
              primaryLanguage {
                name
                color
              }
              repositoryTopics(first: 4) {
                nodes {
                  topic {
                    name
                  }
                }
              }
              updatedAt
            }
          }
        }
        repositories(first: 10, orderBy: {field: UPDATED_AT, direction: DESC}, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
          nodes {
            id
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            isFork
            isPrivate
            primaryLanguage {
              name
              color
            }
            repositoryTopics(first: 4) {
              nodes {
                topic {
                  name
                }
              }
            }
            updatedAt
          }
        }
      }
    }
  `;
    try {
        const response = await fetch(GITHUB_GRAPHQL_API, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                "User-Agent": "Next.js-Portfolio"
            },
            body: JSON.stringify({
                query,
                variables: {
                    username
                }
            }),
            next: {
                revalidate: 3600
            }
        });
        if (!response.ok) {
            console.error(`GitHub GraphQL API responded with status ${response.status}`);
            return getFallbackData(username);
        }
        const json = await response.json();
        const user = json?.data?.user;
        if (!user) {
            console.warn(`User ${username} not found on GitHub, falling back.`);
            return getFallbackData(username);
        }
        const calendar = user.contributionsCollection?.contributionCalendar;
        const days = calendar?.weeks?.flatMap((week)=>week.contributionDays.map((d)=>({
                    date: d.date,
                    contributionCount: d.contributionCount,
                    level: d.contributionLevel
                }))) || [];
        const pinnedNodes = (user.pinnedItems?.nodes || []).filter((repo)=>repo && !repo.isPrivate);
        const recentNodes = (user.repositories?.nodes || []).filter((repo)=>repo && !repo.isPrivate && !repo.isFork);
        const seen = new Set();
        const repos = [];
        for (const repo of pinnedNodes){
            if (seen.has(repo.id)) continue;
            seen.add(repo.id);
            repos.push(mapGraphQLRepo(repo, true));
        }
        for (const repo of recentNodes){
            if (seen.has(repo.id)) continue;
            seen.add(repo.id);
            repos.push(mapGraphQLRepo(repo, false));
        }
        return {
            totalContributions: calendar?.totalContributions ?? 0,
            days,
            repos
        };
    } catch (error) {
        console.error("Error fetching live GitHub data:", error);
        return getFallbackData(username);
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0cl84cei0ab1t._.js.map