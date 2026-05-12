import { useState, useMemo } from "react";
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
  CloudSun,
  CloudLightning,
  Snowflake,
  CloudFog,
  CloudDrizzle,
  RefreshCw,
  Sunrise,
  Sunset,
} from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";
import { useWeather } from "@/hooks/useWeather";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import {
  getWeatherDescription,
  DailyForecast,
} from "@/services/weatherApi";

const getWeatherIcon = (
  weatherCode: number,
  className: string = "w-6 h-6"
) => {
  const map: Record<number, React.ReactNode> = {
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
  return map[weatherCode] || <Cloud className={className} />;
};

const getDayLabel = (date: Date, index: number): string => {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  return date.toLocaleDateString("en-US", { weekday: "short" });
};

const formatTime = (iso: string): string =>
  new Date(iso).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

const WeatherDashboard = () => {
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

  const [selectedDay, setSelectedDay] = useState<DailyForecast | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const locationName = farmer?.location?.district
    ? `${farmer.location.district}, ${farmer.location.province}`
    : "Harare, Zimbabwe";

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-24" />
        <Skeleton className="h-32" />
      </div>
    );
  }

  if (!weather) return null;

  const weeklyRain = weather.daily.reduce(
    (sum, d) => sum + d.precipitationSum,
    0
  );

  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-medium text-foreground">Weather</h3>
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

      {/* Current conditions */}
      <div className="flex items-center gap-4 mb-6">
        <div className="text-muted-foreground">
          {getWeatherIcon(weather.current.weatherCode, "w-12 h-12")}
        </div>
        <div>
          <p className="text-3xl font-semibold text-foreground tracking-tight">
            {weather.current.temperature}°C
          </p>
          <p className="text-sm text-muted-foreground">
            {getWeatherDescription(weather.current.weatherCode)}
          </p>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-3 mb-6 text-center">
        <div>
          <Droplets className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">
            {weather.current.humidity}%
          </p>
          <p className="text-[11px] text-muted-foreground">Humidity</p>
        </div>
        <div>
          <Wind className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">
            {weather.current.windSpeed}
          </p>
          <p className="text-[11px] text-muted-foreground">km/h</p>
        </div>
        <div>
          <CloudRain className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">
            {weeklyRain.toFixed(0)}mm
          </p>
          <p className="text-[11px] text-muted-foreground">7-day rain</p>
        </div>
        <div>
          <Thermometer className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">
            {weather.current.uvIndex < 3
              ? "Low"
              : weather.current.uvIndex < 6
                ? "Med"
                : "High"}
          </p>
          <p className="text-[11px] text-muted-foreground">UV</p>
        </div>
      </div>

      {/* 7-day forecast — compact strip */}
      <div className="border-t border-border pt-4">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
          7-Day Forecast
        </p>
        <div className="space-y-0">
          {weather.daily.map((day, index) => (
            <button
              key={day.date.toISOString()}
              onClick={() => {
                setSelectedDay(day);
                setIsDetailOpen(true);
              }}
              className="w-full flex items-center justify-between py-2.5 px-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors text-left"
            >
              <span className="text-sm text-foreground w-20">
                {getDayLabel(day.date, index)}
              </span>
              <span className="text-muted-foreground">
                {getWeatherIcon(day.weatherCode, "w-5 h-5")}
              </span>
              <span className="text-sm text-foreground w-16 text-right">
                {day.temperatureMax}° / {day.temperatureMin}°
              </span>
              <span className="text-xs text-muted-foreground w-12 text-right">
                {day.precipitationProbability}%
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Day detail dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-lg">
              {selectedDay &&
                selectedDay.date.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
            </DialogTitle>
          </DialogHeader>
          {selectedDay && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="text-muted-foreground">
                  {getWeatherIcon(selectedDay.weatherCode, "w-14 h-14")}
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">
                    {selectedDay.temperatureMax}° / {selectedDay.temperatureMin}°
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {getWeatherDescription(selectedDay.weatherCode)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <Droplets className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">Rain</p>
                    <p className="text-sm font-medium">
                      {selectedDay.precipitationProbability}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <CloudRain className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">Amount</p>
                    <p className="text-sm font-medium">
                      {selectedDay.precipitationSum}mm
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <Sunrise className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">Sunrise</p>
                    <p className="text-sm font-medium">
                      {formatTime(selectedDay.sunrise)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <Sunset className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">Sunset</p>
                    <p className="text-sm font-medium">
                      {formatTime(selectedDay.sunset)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Farming note */}
              <div className="p-3 rounded-lg border border-border text-sm text-muted-foreground">
                {selectedDay.precipitationProbability > 70
                  ? "High rain expected. Postpone spraying and harvesting."
                  : selectedDay.temperatureMax > 35
                    ? "Extreme heat. Irrigate in the evening to reduce water loss."
                    : selectedDay.temperatureMin < 5
                      ? "Frost risk. Protect sensitive crops with covers."
                      : "Good conditions for field activities."}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default WeatherDashboard;
