import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
    CloudSun,
    Droplets,
    AlertTriangle,
    Sprout,
    TrendingUp,
    MapPin,
    RefreshCw,
    Bird,
} from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useWeather } from "@/hooks/useWeather";
import { useReverseGeocode, formatLocation } from "@/hooks/useReverseGeocode";
import { Button } from "@/components/ui/button";
import { useFarmer } from "@/context/FarmerContext";

const DashboardOverview = () => {
    const { farmer } = useFarmer();
    const { latitude, longitude, isLoading: geoLoading, refresh: refreshLocation } = useGeolocation();
    const { data: locationData, isLoading: locationLoading } = useReverseGeocode(latitude, longitude);
    const { data: weather, isLoading: weatherLoading, refetch, isFetching } = useWeather(latitude, longitude, {
        refetchInterval: 1000 * 60 * 5, // Auto-refresh every 5 minutes
    });

    const isLoading = geoLoading || weatherLoading;

    // Calculate active alerts based on weather conditions
    const getActiveAlerts = () => {
        if (!weather) return { count: 0, warning: 0, info: 0 };

        let warning = 0;
        let info = 0;

        // Check for heavy rain in next 7 days
        const heavyRainDays = weather.daily.filter(d => d.precipitationProbability > 70);
        if (heavyRainDays.length > 0) warning++;

        // Check for extreme temperatures
        const hotDays = weather.daily.filter(d => d.temperatureMax > 35);
        const coldDays = weather.daily.filter(d => d.temperatureMin < 5);
        if (hotDays.length > 0) warning++;
        if (coldDays.length > 0) warning++;

        // Check for good planting windows
        const goodDays = weather.daily.filter(d =>
            d.precipitationProbability < 30 &&
            d.temperatureMax < 32 &&
            d.temperatureMin > 10
        );
        if (goodDays.length > 2) info++;

        return { count: warning + info, warning, info };
    };

    const alerts = getActiveAlerts();

    const handleRefresh = async () => {
        refreshLocation();
        await refetch();
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-6 w-64" />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-32" />
                    ))}
                </div>
            </div>
        );
    }

    // Display location from farmer profile or reverse geocoding
    const displayLocation = farmer?.location
        ? `${farmer.location.district}, ${farmer.location.province}`
        : locationData
            ? formatLocation(locationData.name, locationData.admin1)
            : (latitude && longitude ? `${latitude.toFixed(4)}°, ${longitude.toFixed(4)}°` : "Unknown location");

    // Get tracked items count based on farmer profile
    const getCropsCount = () => farmer?.crops?.length || 0;
    const getLivestockCount = () => farmer?.livestock?.length || 0;
    const getTotalTracked = () => getCropsCount() + getLivestockCount();

    // Get tracked items description
    const getTrackedDescription = () => {
        const items: string[] = [];
        if (farmer?.crops && farmer.crops.length > 0) {
            items.push(...farmer.crops.slice(0, 2).map(c => c.charAt(0).toUpperCase() + c.slice(1)));
        }
        if (farmer?.livestock && farmer.livestock.length > 0) {
            items.push(...farmer.livestock.slice(0, 2).map(l => l.charAt(0).toUpperCase() + l.slice(1)));
        }
        if (items.length === 0) return "No items tracked";
        if (items.length <= 3) return items.join(", ");
        return `${items.slice(0, 3).join(", ")} +${items.length - 3}`;
    };

    const showCrops = farmer?.farmingType === "crops" || farmer?.farmingType === "both";
    const showLivestock = farmer?.farmingType === "livestock" || farmer?.farmingType === "both";

    const stats = [
        {
            title: "Current Temperature",
            value: weather ? `${weather.current.temperature}°C` : "--",
            subtitle: weather ? `Feels like ${weather.current.apparentTemperature}°C` : "Loading...",
            icon: CloudSun,
            trend: weather ? (weather.current.temperature > 25 ? "Warm conditions" : "Mild conditions") : "",
            trendUp: weather ? weather.current.temperature > 25 : false,
        },
        {
            title: "Rain Probability",
            value: weather ? `${weather.daily[0]?.precipitationProbability || 0}%` : "--",
            subtitle: "Today",
            icon: Droplets,
            trend: weather?.daily[0]?.precipitationProbability && weather.daily[0].precipitationProbability > 50
                ? "Rain likely today"
                : "Low chance today",
            trendUp: false,
        },
        {
            title: "Active Alerts",
            value: alerts.count.toString(),
            subtitle: `${alerts.warning} warning, ${alerts.info} info`,
            icon: AlertTriangle,
            trend: alerts.warning > 0 ? "Attention needed" : "All clear",
            trendUp: null,
        },
        {
            title: showLivestock && !showCrops ? "Tracked Livestock" : showCrops && !showLivestock ? "Tracked Crops" : "Tracked Items",
            value: getTotalTracked().toString(),
            subtitle: getTrackedDescription(),
            icon: showLivestock && !showCrops ? Bird : Sprout,
            trend: farmer ? "From your profile" : "Register to track",
            trendUp: null,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Location Banner */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">{displayLocation}</span>
                    <Badge variant="outline" className="ml-2 text-xs">
                        Auto-updates every 5 min
                    </Badge>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRefresh}
                    disabled={isFetching}
                >
                    <RefreshCw className={`w-4 h-4 mr-1 ${isFetching ? "animate-spin" : ""}`} />
                    {isFetching ? "Updating..." : "Refresh"}
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-5 w-5 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-foreground">
                                {stat.value}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                {stat.subtitle}
                            </p>
                            {stat.trend && (
                                <div className="flex items-center gap-1 mt-2">
                                    {stat.trendUp !== null && (
                                        <TrendingUp
                                            className={`h-3 w-3 ${stat.trendUp ? "text-chart-4" : "text-chart-3"}`}
                                        />
                                    )}
                                    <span className="text-xs text-muted-foreground">
                                        {stat.trend}
                                    </span>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default DashboardOverview;
