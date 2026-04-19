import { c as createLucideIcon, j as jsxRuntimeExports, L as Link } from "./index-DbkcNbnY.js";
import { a as Card } from "./Card-CuhqOqol.js";
import { P as PageHeader } from "./PageHeader-Bs57ON4d.js";
import { H as Heart } from "./heart-Bqpwd-iH.js";
import { m as motion } from "./proxy-B1KPBfKP.js";
import { C as ChevronRight } from "./chevron-right-DU_d1Tyo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
];
const Cloud = createLucideIcon("cloud", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode);
const MORE_ITEMS = [
  {
    label: "Weather Forecast",
    sublabel: "Hyperlocal weather for Serampore",
    icon: Cloud,
    path: "/weather",
    ocid: "more.weather_link",
    color: "bg-blue-50 text-primary border-primary/20"
  },
  {
    label: "Submit Complaint",
    sublabel: "Raise a community issue or grievance",
    icon: MessageSquare,
    path: "/complaint",
    ocid: "more.complaint_link",
    color: "bg-amber-50 text-amber-700 border-amber-200"
  },
  {
    label: "Healthcare Directory",
    sublabel: "Hospitals, departments & doctors",
    icon: Heart,
    path: "/healthcare",
    ocid: "more.healthcare_link",
    color: "bg-red-50 text-red-700 border-red-200"
  }
];
function More() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 pb-4", "data-ocid": "more.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "More Services",
        subtitle: "Additional community services"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 space-y-3", children: [
      MORE_ITEMS.map((item, i) => {
        const Icon = item.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: 16 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.35, delay: i * 0.08 },
            "data-ocid": `more.item.${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: item.path, "data-ocid": item.ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "hover:border-primary/30 hover:shadow-md transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, strokeWidth: 1.8 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: item.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: item.sublabel })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronRight,
                {
                  size: 18,
                  className: "text-muted-foreground shrink-0"
                }
              )
            ] }) }) })
          },
          item.path
        );
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay: 0.3 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-primary/5 border-primary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xs uppercase tracking-widest text-primary mb-3", children: "Constituency at a Glance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 text-center", children: [
              { value: "6", label: "Works\nCompleted" },
              { value: "22", label: "Wards\nCovered" },
              { value: "120K+", label: "Residents\nServed" }
            ].map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-primary", children: value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5 whitespace-pre-line leading-tight", children: label })
            ] }, label)) })
          ] })
        }
      )
    ] })
  ] });
}
export {
  More as default
};
