import { j as jsxRuntimeExports, b as cn } from "./index-DbkcNbnY.js";
function PageHeader({
  title,
  subtitle,
  className,
  action
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("px-4 pt-4 pb-3", className), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground tracking-tight", children: title }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: subtitle })
    ] }),
    action && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: action })
  ] }) });
}
export {
  PageHeader as P
};
