import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Wind } from "lucide-react";

export default function Weather() {
  return (
    <div className="space-y-1 pb-4" data-ocid="weather.page">
      <PageHeader
        title="Weather Forecast"
        subtitle="Live hyperlocal forecast for Serampore"
      />

      <div className="px-4 space-y-3">
        {/* Windy.com live map */}
        <Card
          padding="none"
          className="overflow-hidden"
          data-ocid="weather.windy_card"
        >
          <div className="bg-primary/10 border-b border-border px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-display font-semibold text-primary uppercase tracking-wider">
                Live Wind & Weather Map
              </span>
            </div>
            <span className="text-xs text-muted-foreground font-body">
              22.75°N, 88.34°E
            </span>
          </div>

          {/* Responsive iframe wrapper — 4:3 aspect on mobile, fixed height on larger screens */}
          <div className="relative w-full" style={{ paddingBottom: "75%" }}>
            <iframe
              title="Windy Live Weather — Serampore"
              src="https://embed.windy.com/embed2.html?lat=22.75&lon=88.34&detailLat=22.75&detailLon=88.34&width=650&height=450&zoom=11&level=surface&overlay=wind&product=ecmwf&menu=&message=&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=default&metricTemp=default&radarRange=-1"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              data-ocid="weather.windy_embed"
            />
          </div>
        </Card>

        {/* Explanatory note */}
        <Card className="bg-muted/40" data-ocid="weather.info_card">
          <div className="flex gap-3">
            <div className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Wind size={16} className="text-primary" />
            </div>
            <div className="space-y-1.5 min-w-0">
              <h3 className="font-display font-semibold text-sm text-foreground">
                About this forecast
              </h3>
              <p className="text-sm font-body text-muted-foreground leading-relaxed">
                The map above shows{" "}
                <strong className="text-foreground">
                  live weather conditions
                </strong>{" "}
                powered by{" "}
                <span className="text-primary font-medium">Windy.com</span>{" "}
                using ECMWF model data. It covers Serampore and surrounding
                areas of West Bengal.
              </p>
              <ul className="text-xs font-body text-muted-foreground space-y-0.5 list-disc list-inside">
                <li>Data refreshed every 6 hours from global weather models</li>
                <li>
                  Use the layers menu to toggle wind, rain, temperature & more
                </li>
                <li>Pinch or scroll to zoom in on specific neighbourhoods</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
