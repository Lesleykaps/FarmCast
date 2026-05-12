import { Skeleton } from "@/components/ui/skeleton";
import {
  CloudSun,
  Droplets,
  AlertTriangle,
  Sprout,
  RefreshCw,
  Bird,
} from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useWeather } from "@/hooks/useWeather";
import { Button } from "@/components/ui/button";
import { useFarmer } from "@/context/FarmerContext";

const DashboardOverview = () => {
  const { farmer } = useFarmer();
  const {
    latitude,
    longitude,
    isLoading: geoLoading,
    refresh: refreshLocation,
  } = useGeolocation();
  const {
    data: weather,
    isLoading: weatherLoading,
    refetch,
    isFetching,
  } = useWeather(latitude, longitude, {
    refetchInterval: 1000 * 60 * 5,
  });

  const isLoading = geoLoading || weatherLoading;

  const getActiveAlerts = () => {
    if (!weather) return 0;
    let count = 0;
    if (weather.daily.some((d) => d.precipitationProbability > 70)) count++;
    if (weather.daily.some((d) => d.temperatureMax > 35)) count++;
    if (weather.daily.some((d) => d.temperatureMin < 5)) count++;
    return count;
  };

  const handleRefresh = async () => {
    refreshLocation();
    await refetch();
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-40" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      </div>
    );
  }

  const alertCount = getActiveAlerts();
  const showLivestock =
    farmer?.farmingType === "livestock" || farmer?.farmingType === "both";
  const showCrops =
    !farmer?.farmingType ||
    farmer?.farmingType === "crops" ||
    farmer?.farmingType === "both";

  const totalTracked =
    (farmer?.crops?.length || 0) + (farmer?.livestock?.length || 0);

  const stats = [
    {
      label: "Temperature",
      value: weather ? `${weather.current.temperature}°C` : "--",
      sub: weather ? `Feels ${weather.current.apparentTemperature}°C` : "",
      icon: CloudSun,
    },
    {
      label: "Rain Today",
      value: weather
        ? `${weather.daily[0]?.precipitationProbability || 0}%`
        : "--",
      sub: weather ? `${weather.current.precipitation}mm so far` : "",
      icon: Droplets,
    },
    {
      label: "Active Alerts",
      value: alertCount.toString(),
      sub: alertCount > 0 ? "Attention needed" : "All clear",
      icon: AlertTriangle,
    },
    {
      label:
        showLivestock && !showCrops
          ? "Livestock"
          : showCrops && !showLivestock
            ? "Crops"
            : "Tracked",
      value: totalTracked.toString(),
      sub: totalTracked > 0 ? "items monitored" : "Add from My Farm",
      icon: showLivestock && !showCrops ? Bird : Sprout,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Refresh row */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Overview</p>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1.5"
          onClick={handleRefresh}
          disabled={isFetching}
        >
          <RefreshCw
            className={`w-3 h-3 ${isFetching ? "animate-spin" : ""}`}
          />
          {isFetching ? "Updating..." : "Refresh"}
        </Button>
      </div>

      {/* Stat cards — compact, data-dense */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-xl border bg-card p-4 shadow-sm ${
              stat.label === "Active Alerts" && alertCount > 0
                ? "border-amber-300 bg-amber-50/30"
                : "border-border"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                {stat.label}
              </span>
              <stat.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-semibold text-foreground tracking-tight">
              {stat.value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardOverview;
