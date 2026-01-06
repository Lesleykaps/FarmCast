import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Thermometer,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const WeatherDashboard = () => {
  const weeklyForecast = [
    { day: "Today", icon: Sun, high: 28, low: 16, rain: 10 },
    { day: "Tue", icon: Cloud, high: 26, low: 15, rain: 20 },
    { day: "Wed", icon: CloudRain, high: 24, low: 14, rain: 80 },
    { day: "Thu", icon: CloudRain, high: 22, low: 13, rain: 90 },
    { day: "Fri", icon: Cloud, high: 25, low: 14, rain: 30 },
    { day: "Sat", icon: Sun, high: 27, low: 15, rain: 5 },
    { day: "Sun", icon: Sun, high: 29, low: 17, rain: 0 },
  ];

  return (
    <section id="weather" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            Live Weather Data
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hyper-Localized Forecasts
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get accurate weather predictions down to ward level. Know exactly what's
            coming to your farm, not just your province.
          </p>
        </div>

        {/* Weather Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Current Conditions */}
          <Card className="md:col-span-2 bg-gradient-to-br from-primary/10 to-accent">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg text-muted-foreground">
                    Mazowe District, Mashonaland Central
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Updated 5 minutes ago
                  </p>
                </div>
                <Badge className="bg-chart-1 text-foreground">Good for Planting</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Sun className="w-20 h-20 text-chart-4" />
                  <div>
                    <p className="text-6xl font-bold text-foreground">28°</p>
                    <p className="text-muted-foreground">Feels like 30°</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-chart-3" />
                    <div>
                      <p className="text-sm text-muted-foreground">Humidity</p>
                      <p className="font-semibold text-foreground">65%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="w-5 h-5 text-chart-5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Wind</p>
                      <p className="font-semibold text-foreground">12 km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CloudRain className="w-5 h-5 text-chart-3" />
                    <div>
                      <p className="text-sm text-muted-foreground">Rain</p>
                      <p className="font-semibold text-foreground">10%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-destructive" />
                    <div>
                      <p className="text-sm text-muted-foreground">UV Index</p>
                      <p className="font-semibold text-foreground">High</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rainfall Accumulation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Rainfall This Season</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Accumulated</span>
                    <span className="font-bold text-foreground">245mm</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3">
                    <div
                      className="bg-chart-3 h-3 rounded-full"
                      style={{ width: "65%" }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    65% of average seasonal rainfall
                  </p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Next 7 days</p>
                  <p className="text-2xl font-bold text-foreground">+45mm</p>
                  <p className="text-sm text-chart-1">Expected rainfall</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 7-Day Forecast */}
        <Card>
          <CardHeader>
            <CardTitle>7-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 md:gap-4">
              {weeklyForecast.map((day, index) => (
                <div
                  key={day.day}
                  className={`text-center p-3 rounded-lg transition-colors ${
                    index === 0 ? "bg-primary/10" : "hover:bg-muted/50"
                  }`}
                >
                  <p className="font-medium text-foreground mb-2">{day.day}</p>
                  <day.icon
                    className={`w-8 h-8 mx-auto mb-2 ${
                      day.rain > 50 ? "text-chart-3" : "text-chart-4"
                    }`}
                  />
                  <div className="flex items-center justify-center gap-1 text-sm">
                    <ArrowUp className="w-3 h-3 text-destructive" />
                    <span className="text-foreground">{day.high}°</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-sm">
                    <ArrowDown className="w-3 h-3 text-chart-3" />
                    <span className="text-muted-foreground">{day.low}°</span>
                  </div>
                  <div className="mt-2 flex items-center justify-center gap-1">
                    <Droplets className="w-3 h-3 text-chart-3" />
                    <span className="text-xs text-muted-foreground">{day.rain}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default WeatherDashboard;
