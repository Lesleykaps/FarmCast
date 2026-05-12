import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CloudRain,
  Snowflake,
  Thermometer,
  Wind,
  Droplets,
  CloudSun,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { Button } from "@/components/ui/button";
import { useFarmer } from "@/context/FarmerContext";
import { getLocationCoordinates } from "@/data/locationCoordinates";

const AlertsSection = () => {
  const { farmer } = useFarmer();

  const coordinates = useMemo(
    () =>
      getLocationCoordinates(
        farmer?.location?.province,
        farmer?.location?.district
      ),
    [farmer?.location?.province, farmer?.location?.district]
  );

  const {
    data: weather,
    isLoading,
    refetch,
    isFetching,
  } = useWeather(coordinates.latitude, coordinates.longitude, {
    refetchInterval: 1000 * 60 * 5,
  });

  const locationName = useMemo(() => {
    if (farmer?.location?.district && farmer?.location?.province) {
      return `${farmer.location.district}, ${farmer.location.province}`;
    }
    return farmer?.location?.province || "Your Location";
  }, [farmer?.location]);

  const generateAlerts = () => {
    if (!weather) return [];

    const alerts: Array<{
      severity: "warning" | "info";
      title: string;
      message: string;
      icon: typeof CloudRain;
    }> = [];

    // Rain
    const rainyDays = weather.daily.filter(
      (d) => d.precipitationProbability > 50
    );
    if (rainyDays.length > 0) {
      const maxProb = Math.max(
        ...rainyDays.map((d) => d.precipitationProbability)
      );
      const dayNames = rainyDays
        .slice(0, 3)
        .map((d) =>
          d.date.toLocaleDateString("en-US", { weekday: "short" })
        )
        .join(", ");
      alerts.push({
        severity: maxProb > 70 ? "warning" : "info",
        title: maxProb > 70 ? "Heavy Rain Expected" : "Rain Expected",
        message: `${maxProb}% chance on ${dayNames}. ${maxProb > 70 ? "Postpone fertilizer application." : "Plan field activities accordingly."}`,
        icon: CloudRain,
      });
    }

    // Heat
    const hotDays = weather.daily.filter((d) => d.temperatureMax > 30);
    if (hotDays.length > 0) {
      const maxTemp = Math.max(...hotDays.map((d) => d.temperatureMax));
      alerts.push({
        severity: maxTemp > 35 ? "warning" : "info",
        title: maxTemp > 35 ? "Heatwave Warning" : "High Temperature",
        message: `Up to ${Math.round(maxTemp)}°C expected. ${maxTemp > 35 ? "Ensure irrigation and shade for livestock." : "Monitor crop water needs."}`,
        icon: Thermometer,
      });
    }

    // Cold
    const coldDays = weather.daily.filter((d) => d.temperatureMin < 10);
    if (coldDays.length > 0) {
      const minTemp = Math.min(...coldDays.map((d) => d.temperatureMin));
      alerts.push({
        severity: minTemp < 5 ? "warning" : "info",
        title: minTemp < 5 ? "Frost Risk" : "Cool Nights",
        message: `Lows of ${Math.round(minTemp)}°C. ${minTemp < 5 ? "Protect frost-sensitive crops." : "Cover sensitive seedlings."}`,
        icon: Snowflake,
      });
    }

    // Wind
    if (weather.current.windSpeed > 20) {
      alerts.push({
        severity: weather.current.windSpeed > 40 ? "warning" : "info",
        title: "Wind Advisory",
        message: `${Math.round(weather.current.windSpeed)} km/h. Avoid spraying pesticides.`,
        icon: Wind,
      });
    }

    // Humidity
    if (weather.current.humidity > 80) {
      alerts.push({
        severity: "info",
        title: "High Humidity",
        message: `${weather.current.humidity}% humidity increases fungal disease risk. Monitor crops closely.`,
        icon: Droplets,
      });
    }

    // Good conditions
    const goodDays = weather.daily.filter(
      (d) =>
        d.precipitationProbability < 40 &&
        d.temperatureMax < 33 &&
        d.temperatureMin > 12
    );
    if (goodDays.length >= 2) {
      alerts.push({
        severity: "info",
        title: "Planting Window",
        message: `${goodDays.length} favorable days ahead. Ideal for planting and field work.`,
        icon: CloudSun,
      });
    }

    return alerts;
  };

  const activeAlerts = generateAlerts();

  if (isLoading) {
    return (
      <div className="p-6 space-y-3">
        <Skeleton className="h-5 w-32" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-medium text-foreground">Alerts</h3>
          <p className="text-xs text-muted-foreground">{locationName}</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-xs text-muted-foreground gap-1.5"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw
            className={`w-3 h-3 ${isFetching ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Alert feed */}
      {activeAlerts.length === 0 ? (
        <div className="py-10 text-center">
          <CheckCircle2 className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-sm font-medium text-foreground mb-1">All clear</p>
          <p className="text-xs text-muted-foreground">
            No weather alerts for your area.
          </p>
        </div>
      ) : (
        <div className="space-y-0">
          {activeAlerts.map((alert, index) => {
            const Icon = alert.icon;
            return (
              <div
                key={index}
                className={`flex gap-3 py-3 ${index > 0 ? "border-t border-border" : ""}`}
              >
                {/* Severity indicator */}
                <div
                  className={`w-1 rounded-full flex-shrink-0 ${
                    alert.severity === "warning"
                      ? "bg-amber-500"
                      : "bg-primary"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <Icon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">
                      {alert.title}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {alert.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AlertsSection;
