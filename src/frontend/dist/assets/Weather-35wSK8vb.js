import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-DbkcNbnY.js";
import { a as Card } from "./Card-CuhqOqol.js";
import { P as PageHeader } from "./PageHeader-Bs57ON4d.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
function Weather() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 pb-4", "data-ocid": "weather.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Weather Forecast",
        subtitle: "Live hyperlocal forecast for Serampore"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          padding: "none",
          className: "overflow-hidden",
          "data-ocid": "weather.windy_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/10 border-b border-border px-4 py-2.5 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary animate-pulse" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-primary uppercase tracking-wider", children: "Live Wind & Weather Map" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: "22.75°N, 88.34°E" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-full", style: { paddingBottom: "75%" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "iframe",
              {
                title: "Windy Live Weather — Serampore",
                src: "https://embed.windy.com/embed2.html?lat=22.75&lon=88.34&detailLat=22.75&detailLon=88.34&width=650&height=450&zoom=11&level=surface&overlay=wind&product=ecmwf&menu=&message=&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=default&metricTemp=default&radarRange=-1",
                className: "absolute inset-0 w-full h-full border-0",
                loading: "lazy",
                allowFullScreen: true,
                "data-ocid": "weather.windy_embed"
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-muted/40", "data-ocid": "weather.info_card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { size: 16, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "About this forecast" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground leading-relaxed", children: [
            "The map above shows",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "live weather conditions" }),
            " ",
            "powered by",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "Windy.com" }),
            " ",
            "using ECMWF model data. It covers Serampore and surrounding areas of West Bengal."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-xs font-body text-muted-foreground space-y-0.5 list-disc list-inside", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Data refreshed every 6 hours from global weather models" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Use the layers menu to toggle wind, rain, temperature & more" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Pinch or scroll to zoom in on specific neighbourhoods" })
          ] })
        ] })
      ] }) })
    ] })
  ] });
}
export {
  Weather as default
};
