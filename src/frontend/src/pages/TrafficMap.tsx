import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  Layers,
  Loader2,
  Minus,
  Navigation,
  Plus,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const SERAMPORE_LAT = 22.75;
const SERAMPORE_LNG = 88.34;
const DEFAULT_ZOOM = 14;
const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

/* ── Minimal inline types for Google Maps (no @types/google.maps needed) */
interface GMapLatLng {
  lat: number;
  lng: number;
}
interface GMapOptions {
  center: GMapLatLng;
  zoom: number;
  disableDefaultUI?: boolean;
  gestureHandling?: string;
  styles?: GMapStyle[];
}
interface GMapStyle {
  featureType?: string;
  elementType?: string;
  stylers: Record<string, string>[];
}
interface GMap {
  getZoom(): number | undefined;
  setZoom(zoom: number): void;
  panTo(latLng: GMapLatLng): void;
  addListener(event: string, handler: () => void): void;
}
interface GTrafficLayer {
  setMap(map: GMap | null): void;
}
interface GMapConstructor {
  new (el: HTMLElement, options: GMapOptions): GMap;
}
interface GTrafficLayerConstructor {
  new (): GTrafficLayer;
}
interface GoogleMapsLib {
  maps: {
    Map: GMapConstructor;
    TrafficLayer: GTrafficLayerConstructor;
  };
}

declare global {
  interface Window {
    google: GoogleMapsLib;
    initTrafficMap: () => void;
  }
}

/* ── Hook: load Google Maps script once ─────────────────────────────── */
function useGoogleMaps(apiKey: string) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window.google !== "undefined" && window.google?.maps) {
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
    script.onerror = () =>
      setError("Failed to load Google Maps. Check your API key.");
    document.head.appendChild(script);
  }, [apiKey]);

  return { ready, error };
}

/* ── Component ──────────────────────────────────────────────────────── */
export default function TrafficMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<GMap | null>(null);
  const trafficLayerRef = useRef<GTrafficLayer | null>(null);

  const [trafficEnabled, setTrafficEnabled] = useState(true);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [mapLoaded, setMapLoaded] = useState(false);

  const { ready, error: scriptError } = useGoogleMaps(API_KEY ?? "");

  /* ── Init map once script is ready ─── */
  useEffect(() => {
    if (!ready || !mapRef.current || mapInstanceRef.current) return;

    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: SERAMPORE_LAT, lng: SERAMPORE_LNG },
      zoom: DEFAULT_ZOOM,
      disableDefaultUI: true,
      gestureHandling: "greedy",
      styles: mapStyles,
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

  /* ── Controls ─── */
  const handleZoomIn = useCallback(() => {
    const m = mapInstanceRef.current;
    if (!m) return;
    const next = Math.min((m.getZoom() ?? DEFAULT_ZOOM) + 1, 20);
    m.setZoom(next);
    setZoom(next);
  }, []);

  const handleZoomOut = useCallback(() => {
    const m = mapInstanceRef.current;
    if (!m) return;
    const next = Math.max((m.getZoom() ?? DEFAULT_ZOOM) - 1, 5);
    m.setZoom(next);
    setZoom(next);
  }, []);

  const handleToggleTraffic = useCallback(() => {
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

  const handleCenterSerampore = useCallback(() => {
    mapInstanceRef.current?.panTo({ lat: SERAMPORE_LAT, lng: SERAMPORE_LNG });
  }, []);

  /* ── No API key ─── */
  if (!API_KEY) {
    return (
      <div className="space-y-1 pb-4" data-ocid="traffic_map.page">
        <PageHeader
          title="Traffic Map"
          subtitle="Live traffic — Serampore Area"
        />
        <div className="px-4">
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="text-destructive mt-0.5 shrink-0"
                size={22}
              />
              <div>
                <h2 className="font-display font-bold text-base text-foreground">
                  Google Maps API Key Required
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  To display the interactive traffic map, add a Google Maps
                  JavaScript API key to your environment.
                </p>
              </div>
            </div>

            <ol className="space-y-2 text-sm text-foreground font-body list-decimal list-inside">
              <li>
                Visit{" "}
                <a
                  href="https://console.cloud.google.com/apis/credentials"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2"
                >
                  Google Cloud Console → Credentials
                </a>
              </li>
              <li>
                Create a new API key and enable the{" "}
                <strong>Maps JavaScript API</strong>
              </li>
              <li>
                Add the key to your{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">
                  .env
                </code>{" "}
                file:
              </li>
            </ol>

            <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono text-foreground overflow-x-auto">
              VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
            </pre>

            <p className="text-xs text-muted-foreground">
              After adding the key, restart the dev server. For production,
              restrict the key to your deployed domain in Google Cloud Console.
            </p>
          </div>

          {/* Placeholder tile */}
          <div className="mt-4 rounded-xl border border-border bg-muted/40 overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-muted/60">
              <span className="w-2 h-2 rounded-full bg-muted-foreground/40" />
              <span className="text-xs text-muted-foreground font-body">
                Map preview unavailable — API key not set
              </span>
            </div>
            <div
              className="flex items-center justify-center"
              style={{ height: 280 }}
            >
              <div className="text-center space-y-2 opacity-50">
                <Navigation
                  size={40}
                  className="mx-auto text-muted-foreground"
                />
                <p className="text-sm text-muted-foreground">
                  Serampore · 22.75°N 88.34°E
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1 pb-4" data-ocid="traffic_map.page">
      <PageHeader
        title="Traffic Map"
        subtitle="Live traffic — Serampore Area"
        action={
          <Badge
            variant={trafficEnabled ? "default" : "secondary"}
            className="text-[11px] font-body"
            data-ocid="traffic_map.traffic_badge"
          >
            {trafficEnabled ? "Traffic ON" : "Traffic OFF"}
          </Badge>
        }
      />

      {/* Map container */}
      <div className="px-4">
        <div className="rounded-xl border border-border overflow-hidden bg-card shadow-sm relative">
          {/* Status bar */}
          <div className="flex items-center justify-between gap-2 px-3 py-2 bg-muted border-b border-border">
            <div className="flex items-center gap-2">
              {mapLoaded ? (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              ) : (
                <Loader2
                  size={12}
                  className="animate-spin text-primary shrink-0"
                />
              )}
              <span className="text-xs font-body text-muted-foreground">
                {mapLoaded ? "Live traffic overlay active" : "Loading map…"}
              </span>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Zoom {zoom}
            </span>
          </div>

          {/* Map canvas */}
          <div
            ref={mapRef}
            className="w-full"
            style={{ height: "calc(100svh - 320px)", minHeight: 300 }}
            data-ocid="traffic_map.canvas_target"
          />

          {/* Error overlay */}
          {scriptError && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
              <div
                className="bg-card border border-destructive/40 rounded-xl p-4 max-w-xs text-center space-y-2"
                data-ocid="traffic_map.error_state"
              >
                <AlertCircle className="mx-auto text-destructive" size={28} />
                <p className="text-sm font-display font-semibold text-foreground">
                  Map failed to load
                </p>
                <p className="text-xs text-muted-foreground">{scriptError}</p>
              </div>
            </div>
          )}

          {/* Loading overlay */}
          {!mapLoaded && !scriptError && (
            <div
              className="absolute inset-0 flex items-center justify-center bg-muted/60"
              data-ocid="traffic_map.loading_state"
            >
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="animate-spin text-primary" size={32} />
                <p className="text-xs text-muted-foreground font-body">
                  Loading Google Maps…
                </p>
              </div>
            </div>
          )}

          {/* Floating controls */}
          {mapLoaded && (
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              {/* Zoom controls */}
              <div className="flex flex-col bg-card border border-border rounded-lg shadow-sm overflow-hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-none hover:bg-muted"
                  onClick={handleZoomIn}
                  aria-label="Zoom in"
                  data-ocid="traffic_map.zoom_in_button"
                >
                  <Plus size={16} />
                </Button>
                <div className="h-px bg-border" />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-none hover:bg-muted"
                  onClick={handleZoomOut}
                  aria-label="Zoom out"
                  data-ocid="traffic_map.zoom_out_button"
                >
                  <Minus size={16} />
                </Button>
              </div>

              {/* Traffic toggle */}
              <Button
                variant={trafficEnabled ? "default" : "outline"}
                size="icon"
                className="h-9 w-9 shadow-sm"
                onClick={handleToggleTraffic}
                aria-label={
                  trafficEnabled ? "Hide traffic layer" : "Show traffic layer"
                }
                data-ocid="traffic_map.traffic_toggle"
              >
                <Layers size={16} />
              </Button>

              {/* Re-center */}
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 shadow-sm"
                onClick={handleCenterSerampore}
                aria-label="Center on Serampore"
                data-ocid="traffic_map.center_button"
              >
                <Navigation size={16} />
              </Button>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-3 rounded-xl border border-border bg-card p-3">
          <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-2">
            Traffic Legend
          </p>
          <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
            {[
              { color: "bg-emerald-500", label: "Free flow" },
              { color: "bg-yellow-400", label: "Moderate" },
              { color: "bg-orange-500", label: "Heavy traffic" },
              { color: "bg-red-600", label: "Stop & go" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-sm shrink-0 ${color}`} />
                <span className="text-xs text-foreground font-body">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Custom map styles (deep blue / clean theme) ─────────────────────── */
const mapStyles: GMapStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#f0f4fb" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#334155" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#1e40af" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#dbeafe" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#93c5fd" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#60a5fa" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#bfdbfe" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#1d4ed8" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#dcfce7" }],
  },
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#e0e7ff" }],
  },
];
