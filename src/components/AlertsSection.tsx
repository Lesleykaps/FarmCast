import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CloudRain,
  Sun,
  Snowflake,
  Thermometer,
  Wind,
  AlertTriangle,
  Clock,
  Bell,
  RefreshCw,
  CheckCircle2,
  Droplets,
  CloudSun,
} from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { Button } from "@/components/ui/button";
import { useFarmer } from "@/context/FarmerContext";
import { getLocationCoordinates } from "@/data/locationCoordinates";

const AlertsSection = () => {
  const { farmer } = useFarmer();

  // Get coordinates based on farmer's registered location
  const coordinates = useMemo(() => {
    return getLocationCoordinates(
      farmer?.location?.province,
      farmer?.location?.district
    );
  }, [farmer?.location?.province, farmer?.location?.district]);

  const { data: weather, isLoading: weatherLoading, refetch, isFetching } = useWeather(
    coordinates.latitude,
    coordinates.longitude,
    {
      refetchInterval: 1000 * 60 * 5, // Auto-refresh every 5 minutes
    }
  );

  // Get location name from farmer profile
  const locationName = useMemo(() => {
    if (farmer?.location?.district && farmer?.location?.province) {
      return `${farmer.location.district}, ${farmer.location.province}`;
    }
    return farmer?.location?.province || "Your Location";
  }, [farmer?.location]);

  const isLoading = weatherLoading;

  // Generate alert types with thresholds
  const alertTypes = [
    {
      icon: CloudRain,
      title: "Heavy Rain",
      trigger: ">30mm in 24hrs",
      leadTime: "48 hours",
      color: "bg-chart-3",
      textColor: "text-chart-3",
    },
    {
      icon: Sun,
      title: "Drought Warning",
      trigger: "<5mm in 14 days",
      leadTime: "7 days",
      color: "bg-chart-4",
      textColor: "text-chart-4",
    },
    {
      icon: Snowflake,
      title: "Frost Alert",
      trigger: "Temp <2°C",
      leadTime: "24 hours",
      color: "bg-chart-5",
      textColor: "text-chart-5",
    },
    {
      icon: Thermometer,
      title: "Heatwave",
      trigger: ">35°C for 3+ days",
      leadTime: "48 hours",
      color: "bg-destructive",
      textColor: "text-destructive",
    },
    {
      icon: Wind,
      title: "Strong Winds",
      trigger: ">40 km/h",
      leadTime: "12 hours",
      color: "bg-muted",
      textColor: "text-muted-foreground",
    },
  ];

  // Generate active alerts based on real weather data
  const generateActiveAlerts = () => {
    if (!weather) return [];

    const alerts: Array<{
      type: string;
      severity: "warning" | "info";
      location: string;
      message: string;
      time: string;
      icon: typeof CloudRain;
    }> = [];

    // Check for rain in next 7 days (lowered threshold for more alerts)
    const rainyDays = weather.daily.filter(d => d.precipitationProbability > 50);
    if (rainyDays.length > 0) {
      const maxRainProb = Math.max(...rainyDays.map(d => d.precipitationProbability));
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const rainDaysList = rainyDays.slice(0, 3).map(d => dayNames[d.date.getDay()]).join(", ");

      alerts.push({
        type: maxRainProb > 70 ? "Heavy Rain Expected" : "Rain Expected",
        severity: maxRainProb > 70 ? "warning" : "info",
        location: locationName,
        message: `${Math.round(maxRainProb)}% chance of rain on ${rainDaysList}. ${maxRainProb > 70 ? "Consider postponing fertilizer application." : "Plan field activities accordingly."}`,
        time: "Updated just now",
        icon: CloudRain,
      });
    }

    // Check for high temperatures (lowered threshold)
    const hotDays = weather.daily.filter(d => d.temperatureMax > 30);
    if (hotDays.length > 0) {
      const maxTemp = Math.max(...hotDays.map(d => d.temperatureMax));
      alerts.push({
        type: maxTemp > 35 ? "Heatwave Warning" : "High Temperature Alert",
        severity: maxTemp > 35 ? "warning" : "info",
        location: locationName,
        message: `Temperatures up to ${Math.round(maxTemp)}°C expected. ${maxTemp > 35 ? "Ensure adequate irrigation and provide shade for livestock." : "Monitor crop water needs closely."}`,
        time: "Updated just now",
        icon: Thermometer,
      });
    }

    // Check for frost risk
    const coldDays = weather.daily.filter(d => d.temperatureMin < 10);
    if (coldDays.length > 0) {
      const minTemp = Math.min(...coldDays.map(d => d.temperatureMin));
      alerts.push({
        type: minTemp < 5 ? "Frost Risk" : "Cool Night Alert",
        severity: minTemp < 5 ? "warning" : "info",
        location: locationName,
        message: `Low temperatures down to ${Math.round(minTemp)}°C expected. ${minTemp < 5 ? "Protect frost-sensitive crops and young livestock." : "Consider covering sensitive seedlings."}`,
        time: "Updated just now",
        icon: Snowflake,
      });
    }

    // Check for wind conditions
    if (weather.current.windSpeed > 20) {
      alerts.push({
        type: weather.current.windSpeed > 40 ? "Strong Wind Warning" : "Wind Advisory",
        severity: weather.current.windSpeed > 40 ? "warning" : "info",
        location: locationName,
        message: `Current wind speed ${Math.round(weather.current.windSpeed)} km/h. ${weather.current.windSpeed > 40 ? "Avoid spraying pesticides. Secure loose structures." : "Not ideal for spraying. Consider waiting for calmer conditions."}`,
        time: "Updated just now",
        icon: Wind,
      });
    }

    // Check for good planting conditions
    const goodDays = weather.daily.filter(d =>
      d.precipitationProbability < 40 &&
      d.temperatureMax < 33 &&
      d.temperatureMin > 12
    );
    if (goodDays.length >= 2) {
      alerts.push({
        type: "Optimal Planting Window",
        severity: "info",
        location: locationName,
        message: `${goodDays.length} days of favorable conditions ahead. Soil moisture and temperatures ideal for planting.`,
        time: "Updated just now",
        icon: CloudSun,
      });
    }

    // Check for dry conditions (good for harvesting/spraying)
    const dryDays = weather.daily.filter(d => d.precipitationProbability < 20);
    if (dryDays.length >= 3 && weather.current.windSpeed < 15) {
      alerts.push({
        type: "Optimal Spray Window",
        severity: "info",
        location: locationName,
        message: `Low wind (${Math.round(weather.current.windSpeed)} km/h) and ${dryDays.length} dry days ahead. Ideal for pesticide or herbicide application.`,
        time: "Updated just now",
        icon: Droplets,
      });
    }

    // Check humidity for disease risk
    if (weather.current.humidity > 80) {
      alerts.push({
        type: "High Humidity Alert",
        severity: "info",
        location: locationName,
        message: `Humidity at ${weather.current.humidity}%. Increased risk of fungal diseases. Monitor crops for early signs and consider preventive treatment.`,
        time: "Updated just now",
        icon: Droplets,
      });
    }

    return alerts;
  };

  const activeAlerts = generateActiveAlerts();

  if (isLoading) {
    return (
      <section id="alerts" className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Skeleton className="h-6 w-32 mx-auto mb-4" />
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 mb-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <Skeleton className="h-48" />
        </div>
      </section>
    );
  }

  return (
    <section id="alerts" className="py-8 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Badge variant="outline">
              <Bell className="w-3 h-3 mr-1" />
              Smart Alerts
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => refetch()}
              className="h-6 px-2"
              disabled={isFetching}
            >
              <RefreshCw className={`w-3 h-3 mr-1 ${isFetching ? "animate-spin" : ""}`} />
              {isFetching ? "Updating..." : "Refresh"}
            </Button>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
            Never Miss Critical Weather Events
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
            Real-time alerts based on your location's weather. Auto-updates every 5 minutes.
          </p>
        </div>

        {/* Alert Types Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 mb-8">
          {alertTypes.map((alert) => (
            <Card key={alert.title} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div
                  className={`w-14 h-14 rounded-full ${alert.color}/20 flex items-center justify-center mx-auto mb-4`}
                >
                  <alert.icon className={`w-7 h-7 ${alert.textColor}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{alert.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{alert.trigger}</p>
                <div className="flex items-center justify-center gap-1 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-primary font-medium">{alert.leadTime}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active Alerts */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-chart-4" />
                Active Alerts for Your Region
              </CardTitle>
              <Badge className="flex items-center gap-1">
                {isFetching ? <RefreshCw className="w-3 h-3 animate-spin" /> : null}
                Live
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeAlerts.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-chart-1 mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">All Clear!</h3>
                <p className="text-muted-foreground">
                  No weather alerts for your area. Conditions look favorable for farming.
                </p>
              </div>
            ) : (
              activeAlerts.map((alert, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-l-4 ${alert.severity === "warning"
                    ? "bg-chart-4/10 border-chart-4"
                    : "bg-chart-1/10 border-chart-1"
                    }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={alert.severity === "warning" ? "destructive" : "secondary"}
                        className={
                          alert.severity === "warning"
                            ? "bg-chart-4 text-foreground"
                            : "bg-chart-1 text-foreground"
                        }
                      >
                        {alert.type}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{alert.location}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                  </div>
                  <p className="text-foreground">{alert.message}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AlertsSection;
