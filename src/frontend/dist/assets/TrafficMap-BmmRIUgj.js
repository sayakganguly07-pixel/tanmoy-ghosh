import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports } from "./index-DbkcNbnY.js";
import { P as PageHeader } from "./PageHeader-Bs57ON4d.js";
import { C as CircleAlert } from "./circle-alert-CuD-YrSw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode);
const SERAMPORE_LAT = 22.75;
const SERAMPORE_LNG = 88.34;
const DEFAULT_ZOOM = 14;
function useGoogleMaps(apiKey) {
  const [ready, setReady] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    var _a;
    if (typeof window.google !== "undefined" && ((_a = window.google) == null ? void 0 : _a.maps)) {
      setReady(true);
      return;
    }
    if (document.getElementById("gmap-script")) return;
    window.initTrafficMap = () => setReady(true);
    const script = document.createElement("script");
    script.id = "gmap-script";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initTrafficMap`;
    script.async = true;
    script.defer = true;
    script.onerror = () => setError("Failed to load Google Maps. Check your API key.");
    document.head.appendChild(script);
  }, [apiKey]);
  return { ready, error };
}
function TrafficMap() {
  const mapRef = reactExports.useRef(null);
  const mapInstanceRef = reactExports.useRef(null);
  const trafficLayerRef = reactExports.useRef(null);
  const [trafficEnabled, setTrafficEnabled] = reactExports.useState(true);
  const [zoom, setZoom] = reactExports.useState(DEFAULT_ZOOM);
  const [mapLoaded, setMapLoaded] = reactExports.useState(false);
  const { ready } = useGoogleMaps("");
  reactExports.useEffect(() => {
    if (!ready || !mapRef.current || mapInstanceRef.current) return;
    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: SERAMPORE_LAT, lng: SERAMPORE_LNG },
      zoom: DEFAULT_ZOOM,
      disableDefaultUI: true,
      gestureHandling: "greedy",
      styles: mapStyles
    });
    const traffic = new window.google.maps.TrafficLayer();
    traffic.setMap(map);
    map.addListener("zoom_changed", () => {
      setZoom(map.getZoom() ?? DEFAULT_ZOOM);
    });
    mapInstanceRef.current = map;
    trafficLayerRef.current = traffic;
    setMapLoaded(true);
  }, [ready]);
  reactExports.useCallback(() => {
    const m = mapInstanceRef.current;
    if (!m) return;
    const next = Math.min((m.getZoom() ?? DEFAULT_ZOOM) + 1, 20);
    m.setZoom(next);
    setZoom(next);
  }, []);
  reactExports.useCallback(() => {
    const m = mapInstanceRef.current;
    if (!m) return;
    const next = Math.max((m.getZoom() ?? DEFAULT_ZOOM) - 1, 5);
    m.setZoom(next);
    setZoom(next);
  }, []);
  reactExports.useCallback(() => {
    const t = trafficLayerRef.current;
    const m = mapInstanceRef.current;
    if (!t || !m) return;
    if (trafficEnabled) {
      t.setMap(null);
    } else {
      t.setMap(m);
    }
    setTrafficEnabled((v) => !v);
  }, [trafficEnabled]);
  reactExports.useCallback(() => {
    var _a;
    (_a = mapInstanceRef.current) == null ? void 0 : _a.panTo({ lat: SERAMPORE_LAT, lng: SERAMPORE_LNG });
  }, []);
  {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 pb-4", "data-ocid": "traffic_map.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PageHeader,
        {
          title: "Traffic Map",
          subtitle: "Live traffic — Serampore Area"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CircleAlert,
              {
                className: "text-destructive mt-0.5 shrink-0",
                size: 22
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "Google Maps API Key Required" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "To display the interactive traffic map, add a Google Maps JavaScript API key to your environment." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "space-y-2 text-sm text-foreground font-body list-decimal list-inside", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              "Visit",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://console.cloud.google.com/apis/credentials",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-primary underline underline-offset-2",
                  children: "Google Cloud Console → Credentials"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              "Create a new API key and enable the",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Maps JavaScript API" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              "Add the key to your",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "bg-muted px-1.5 py-0.5 rounded text-xs font-mono", children: ".env" }),
              " ",
              "file:"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "bg-muted rounded-lg px-4 py-3 text-xs font-mono text-foreground overflow-x-auto", children: "VITE_GOOGLE_MAPS_API_KEY=your_api_key_here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "After adding the key, restart the dev server. For production, restrict the key to your deployed domain in Google Cloud Console." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 rounded-xl border border-border bg-muted/40 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2 border-b border-border bg-muted/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: "Map preview unavailable — API key not set" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center justify-center",
              style: { height: 280 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2 opacity-50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Navigation,
                  {
                    size: 40,
                    className: "mx-auto text-muted-foreground"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Serampore · 22.75°N 88.34°E" })
              ] })
            }
          )
        ] })
      ] })
    ] });
  }
}
const mapStyles = [
  { elementType: "geometry", stylers: [{ color: "#f0f4fb" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#334155" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#1e40af" }]
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }]
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#dbeafe" }]
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#93c5fd" }]
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#60a5fa" }]
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#bfdbfe" }]
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#1d4ed8" }]
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#dcfce7" }]
  },
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }]
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#e0e7ff" }]
  }
];
export {
  TrafficMap as default
};
