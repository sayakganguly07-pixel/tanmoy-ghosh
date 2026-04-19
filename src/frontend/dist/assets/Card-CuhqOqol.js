import { j as jsxRuntimeExports, b as cn } from "./index-DbkcNbnY.js";
const paddingMap = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-5"
};
function Card({
  children,
  className,
  onClick,
  padding = "md"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "bg-card rounded-xl border border-border shadow-xs",
        paddingMap[padding],
        onClick && "cursor-pointer active:scale-[0.99] transition-smooth hover:shadow-md",
        className
      ),
      onClick,
      onKeyDown: onClick ? (e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      } : void 0,
      role: onClick ? "button" : void 0,
      tabIndex: onClick ? 0 : void 0,
      children
    }
  );
}
function CardSection({ label, children, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("space-y-2", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-display font-bold uppercase tracking-widest text-muted-foreground px-1", children: label }),
    children
  ] });
}
export {
  CardSection as C,
  Card as a
};
