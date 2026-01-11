import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Thermometer,
  ArrowUp,
  ArrowDown,
  CloudSun,
  CloudLightning,
  Snowflake,
  CloudFog,
  CloudDrizzle,
  RefreshCw,
  MapPin,
  Sunrise,
  Sunset,
  Calendar,
} from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";
import { useWeather } from "@/hooks/useWeather";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import { getPlantingCondition, getWeatherDescription, DailyForecast } from "@/services/weatherApi";

// Map weather codes to icons
const getWeatherIcon = (weatherCode: number, className: string = "w-8 h-8") => {
  const iconMap: Record<number, React.ReactNode> = {
    0: <Sun className={className} />,
    1: <Sun className={className} />,
    2: <CloudSun className={className} />,
    3: <Cloud className={className} />,
    45: <CloudFog className={className} />,
    48: <CloudFog className={className} />,
    51: <CloudDrizzle className={className} />,
    53: <CloudDrizzle className={className} />,
    55: <CloudDrizzle className={className} />,
    56: <CloudDrizzle className={className} />,
    57: <CloudDrizzle className={className} />,
    61: <CloudRain className={className} />,
    63: <CloudRain className={className} />,
    65: <CloudRain className={className} />,
    66: <CloudRain className={className} />,
    67: <CloudRain className={className} />,
    71: <Snowflake className={className} />,
    73: <Snowflake className={className} />,
    75: <Snowflake className={className} />,
    77: <Snowflake className={className} />,
    80: <CloudRain className={className} />,
    81: <CloudRain className={className} />,
    82: <CloudRain className={className} />,
    85: <Snowflake className={className} />,
    86: <Snowflake className={className} />,
    95: <CloudLightning className={className} />,
    96: <CloudLightning className={className} />,
    99: <CloudLightning className={className} />,
  };
  return iconMap[weatherCode] || <Cloud className={className} />;
};

const getDayName = (date: Date, index: number): string => {
  if (index === 0) return "Today";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[date.getDay()];
};

const getFullDayName = (date: Date): string => {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[date.getDay()];
};

const formatDate = (date: Date): string => {
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};

const formatTime = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
};

const WeatherDashboard = () => {
  const { farmer } = useFarmer();

  // Get coordinates based on farmer's registered location
  const coordinates = useMemo(() => {
    return getLocationCoordinates(
      farmer?.location?.province,
      farmer?.location?.district
    );
  }, [farmer?.location?.province, farmer?.location?.district]);

  const { data: weather, isLoading: weatherLoading, error: weatherError, refetch, isFetching } = useWeather(
    coordinates.latitude,
    coordinates.longitude,
    { refetchInterval: 1000 * 60 * 5 } // Auto-refresh every 5 minutes
  );

  const [selectedDay, setSelectedDay] = useState<DailyForecast | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Display the farmer's location or default
  const locationName = farmer?.location?.district
    ? `${farmer.location.district}, ${farmer.location.province}`
    : farmer?.location?.province || "Harare, Zimbabwe";

  const isLoading = weatherLoading;

  // Calculate seasonal rainfall
  const next7DaysRain = weather?.daily.reduce((sum, day) => sum + day.precipitationSum, 0) || 0;

  const handleRefresh = async () => {
    await refetch();
  };

  const handleDayClick = (day: DailyForecast) => {
    setSelectedDay(day);
    setIsDetailOpen(true);
  };

  if (isLoading) {
    return (
      <section id="weather" className="py-8 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Skeleton className="h-6 w-32 mx-auto mb-4" />
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
            <Skeleton className="h-4 w-96 mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Skeleton className="h-64 md:col-span-2" />
            <Skeleton className="h-64" />
          </div>
          <Skeleton className="h-48" />
        </div>
      </section>
    );
  }

  const plantingCondition = weather ? getPlantingCondition(weather.current) : null;

  return (
    <section id="weather" className="py-8 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Badge variant="outline" className="flex items-center gap-1">
              {isFetching ? <RefreshCw className="w-3 h-3 animate-spin" /> : null}
              Live Weather Data
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              className="h-6 px-2"
              disabled={isFetching}
            >
              <RefreshCw className={`w-3 h-3 mr-1 ${isFetching ? "animate-spin" : ""}`} />
              {isFetching ? "Updating..." : "Refresh"}
            </Button>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
            Hyper-Localized Forecasts
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
            Real-time weather data for your location. Auto-updates every 5 minutes.
          </p>

        </div>

        {weather && (
          <>
            {/* Weather Cards Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Current Conditions */}
              <Card className="md:col-span-2 bg-gradient-to-br from-primary/10 to-accent">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg text-foreground flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        {locationName}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {getWeatherDescription(weather.current.weatherCode)} • Updated just now
                      </p>
                    </div>
                    {plantingCondition && (
                      <Badge
                        className={
                          plantingCondition.status === "good"
                            ? "bg-chart-1 text-foreground"
                            : plantingCondition.status === "moderate"
                              ? "bg-chart-4 text-foreground"
                              : "bg-destructive text-destructive-foreground"
                        }
                      >
                        {plantingCondition.message}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={weather.current.weatherCode <= 3 ? "text-chart-4" : "text-chart-3"}>
                        {getWeatherIcon(weather.current.weatherCode, "w-20 h-20")}
                      </div>
                      <div>
                        <p className="text-5xl font-bold text-foreground">{weather.current.temperature}°</p>
                        <p className="text-muted-foreground">Feels like {weather.current.apparentTemperature}°</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-chart-3" />
                        <div>
                          <p className="text-sm text-muted-foreground">Humidity</p>
                          <p className="font-semibold text-foreground">{weather.current.humidity}%</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wind className="w-5 h-5 text-chart-5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Wind</p>
                          <p className="font-semibold text-foreground">{weather.current.windSpeed} km/h</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <CloudRain className="w-5 h-5 text-chart-3" />
                        <div>
                          <p className="text-sm text-muted-foreground">Rain</p>
                          <p className="font-semibold text-foreground">{weather.current.precipitation} mm</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-5 h-5 text-destructive" />
                        <div>
                          <p className="text-sm text-muted-foreground">UV Index</p>
                          <p className="font-semibold text-foreground">
                            {weather.current.uvIndex < 3 ? "Low" : weather.current.uvIndex < 6 ? "Moderate" : "High"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Rainfall Accumulation */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Rainfall This Week</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-muted-foreground">7-Day Total</span>
                        <span className="font-bold text-foreground">{next7DaysRain.toFixed(1)}mm</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3">
                        <div
                          className="bg-chart-3 h-3 rounded-full transition-all"
                          style={{ width: `${Math.min((next7DaysRain / 50) * 100, 100)}%` }}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Expected rainfall this week
                      </p>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-2">Highest rain chance</p>
                      {weather.daily.length > 0 && (
                        <>
                          <p className="text-2xl font-bold text-foreground">
                            {Math.max(...weather.daily.map(d => d.precipitationProbability))}%
                          </p>
                          <p className="text-sm text-chart-3">
                            {getDayName(weather.daily.find(d =>
                              d.precipitationProbability === Math.max(...weather.daily.map(dd => dd.precipitationProbability))
                            )?.date || new Date(), 0)}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 7-Day Forecast */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>7-Day Forecast</CardTitle>
                  <p className="text-sm text-muted-foreground">Click a day for details</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 md:gap-4">
                  {weather.daily.map((day, index) => (
                    <button
                      key={day.date.toISOString()}
                      onClick={() => handleDayClick(day)}
                      className={`text-center p-3 rounded-lg transition-all cursor-pointer hover:scale-105 ${index === 0 ? "bg-primary/10 ring-2 ring-primary/20" : "hover:bg-muted/50"
                        }`}
                    >
                      <p className="font-medium text-foreground mb-2">{getDayName(day.date, index)}</p>
                      <div className={day.precipitationProbability > 50 ? "text-chart-3" : "text-chart-4"}>
                        {getWeatherIcon(day.weatherCode, "w-8 h-8 mx-auto mb-2")}
                      </div>
                      <div className="flex items-center justify-center gap-1 text-sm">
                        <ArrowUp className="w-3 h-3 text-destructive" />
                        <span className="text-foreground">{day.temperatureMax}°</span>
                      </div>
                      <div className="flex items-center justify-center gap-1 text-sm">
                        <ArrowDown className="w-3 h-3 text-chart-3" />
                        <span className="text-muted-foreground">{day.temperatureMin}°</span>
                      </div>
                      <div className="mt-2 flex items-center justify-center gap-1">
                        <Droplets className="w-3 h-3 text-chart-3" />
                        <span className="text-xs text-muted-foreground">{day.precipitationProbability}%</span>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Day Detail Dialog */}
            <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    {selectedDay && getFullDayName(selectedDay.date)}
                  </DialogTitle>
                </DialogHeader>
                {selectedDay && (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{formatDate(selectedDay.date)}</p>

                    {/* Main weather */}
                    <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                      <div className={selectedDay.precipitationProbability > 50 ? "text-chart-3" : "text-chart-4"}>
                        {getWeatherIcon(selectedDay.weatherCode, "w-16 h-16")}
                      </div>
                      <div>
                        <p className="text-3xl font-bold">
                          {selectedDay.temperatureMax}° / {selectedDay.temperatureMin}°
                        </p>
                        <p className="text-muted-foreground">
                          {getWeatherDescription(selectedDay.weatherCode)}
                        </p>
                      </div>
                    </div>

                    {/* Details grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 p-3 bg-muted/20 rounded-lg">
                        <Droplets className="w-5 h-5 text-chart-3" />
                        <div>
                          <p className="text-xs text-muted-foreground">Rain Chance</p>
                          <p className="font-semibold">{selectedDay.precipitationProbability}%</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-muted/20 rounded-lg">
                        <CloudRain className="w-5 h-5 text-chart-3" />
                        <div>
                          <p className="text-xs text-muted-foreground">Precipitation</p>
                          <p className="font-semibold">{selectedDay.precipitationSum} mm</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-muted/20 rounded-lg">
                        <Sunrise className="w-5 h-5 text-chart-4" />
                        <div>
                          <p className="text-xs text-muted-foreground">Sunrise</p>
                          <p className="font-semibold">{formatTime(selectedDay.sunrise)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-muted/20 rounded-lg">
                        <Sunset className="w-5 h-5 text-chart-4" />
                        <div>
                          <p className="text-xs text-muted-foreground">Sunset</p>
                          <p className="font-semibold">{formatTime(selectedDay.sunset)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Farming advice */}
                    <div className="p-4 border border-border rounded-lg">
                      <h4 className="font-semibold mb-2">Farming Advice</h4>
                      {selectedDay.precipitationProbability > 70 ? (
                        <p className="text-sm text-muted-foreground">
                          ⚠️ High rain probability. Consider postponing pesticide application and harvesting.
                        </p>
                      ) : selectedDay.temperatureMax > 35 ? (
                        <p className="text-sm text-muted-foreground">
                          ⚠️ Very hot conditions expected. Ensure adequate irrigation and consider shade for sensitive crops.
                        </p>
                      ) : selectedDay.temperatureMin < 5 ? (
                        <p className="text-sm text-muted-foreground">
                          ⚠️ Cold temperatures expected. Protect frost-sensitive crops with covers.
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          ✅ Good conditions for most farming activities. Ideal for planting and field work.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </>
        )}
      </div>
    </section>
  );
};

export default WeatherDashboard;
