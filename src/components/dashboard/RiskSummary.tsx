import { useMemo } from "react";
import { Shield, Bug, Droplets, CloudLightning } from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";
import { useWeather } from "@/hooks/useWeather";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import { generateCropGuidance } from "@/services/cropGuideAI";

type RiskLevel = "low" | "medium" | "high";

interface RiskItem {
  label: string;
  level: RiskLevel;
  description: string;
  icon: React.ElementType;
}

const RISK_COLORS: Record<RiskLevel, { bar: string; text: string; bg: string }> = {
  low: { bar: "bg-primary", text: "text-primary", bg: "bg-primary/10" },
  medium: { bar: "bg-amber-500", text: "text-amber-600", bg: "bg-amber-50" },
  high: { bar: "bg-red-500", text: "text-red-600", bg: "bg-red-50" },
};

const RISK_WIDTH: Record<RiskLevel, string> = {
  low: "w-1/3",
  medium: "w-2/3",
  high: "w-full",
};

const RiskSummary = () => {
  const { farmer } = useFarmer();

  const coordinates = useMemo(
    () =>
      getLocationCoordinates(
        farmer?.location?.province,
        farmer?.location?.district
      ),
    [farmer?.location?.province, farmer?.location?.district]
  );

  const { data: weather } = useWeather(
    coordinates.latitude,
    coordinates.longitude
  );

  const risks = useMemo((): RiskItem[] => {
    if (!weather) {
      return [
        {
          label: "Pest Risk",
          level: "low",
          description: "Loading weather data...",
          icon: Bug,
        },
        {
          label: "Disease Risk",
          level: "low",
          description: "Loading weather data...",
          icon: Droplets,
        },
        {
          label: "Weather Risk",
          level: "low",
          description: "Loading weather data...",
          icon: CloudLightning,
        },
      ];
    }

    const cropIds = farmer?.crops || [];

    // Aggregate alerts from all crops
    let pestAlerts = 0;
    let diseaseAlerts = 0;

    for (const cropId of cropIds) {
      const guidance = generateCropGuidance(
        cropId,
        weather,
        farmer?.location?.province
      );
      if (guidance) {
        pestAlerts += guidance.alerts.filter((a) => a.icon === "pest").length;
        diseaseAlerts += guidance.alerts.filter(
          (a) => a.icon === "disease"
        ).length;
      }
    }

    // Pest risk — based on humidity + temperature + crop-specific alerts
    const humidity = weather.current.humidity;
    const temp = weather.current.temperature;
    let pestLevel: RiskLevel = "low";
    let pestDesc = "Low pest pressure expected";
    if (pestAlerts > 0 || (humidity > 75 && temp > 25)) {
      pestLevel = "high";
      pestDesc = `${humidity}% humidity & ${Math.round(temp)}°C favor pest activity`;
    } else if (humidity > 65 || temp > 30) {
      pestLevel = "medium";
      pestDesc = "Moderate conditions — scout fields regularly";
    }

    // Disease risk — based on humidity + rainfall patterns
    const rainyDays = weather.daily.filter(
      (d) => d.precipitationProbability > 60
    ).length;
    let diseaseLevel: RiskLevel = "low";
    let diseaseDesc = "Low disease pressure";
    if (diseaseAlerts > 0 || (humidity > 80 && rainyDays >= 3)) {
      diseaseLevel = "high";
      diseaseDesc = `High humidity + ${rainyDays} wet days ahead`;
    } else if (humidity > 70 || rainyDays >= 2) {
      diseaseLevel = "medium";
      diseaseDesc = "Watch for fungal symptoms";
    }

    // Weather risk — based on extreme conditions
    let weatherRiskLevel: RiskLevel = "low";
    let weatherDesc = "Favorable conditions ahead";
    const extremeHeat = weather.daily.some((d) => d.temperatureMax > 35);
    const frost = weather.daily.some((d) => d.temperatureMin < 5);
    const heavyRain = weather.daily.some(
      (d) => d.precipitationProbability > 80
    );
    const extremeCount = [extremeHeat, frost, heavyRain].filter(Boolean).length;

    if (extremeCount >= 2) {
      weatherRiskLevel = "high";
      const issues = [];
      if (extremeHeat) issues.push("heat");
      if (frost) issues.push("frost");
      if (heavyRain) issues.push("heavy rain");
      weatherDesc = `Multiple threats: ${issues.join(", ")}`;
    } else if (extremeCount === 1) {
      weatherRiskLevel = "medium";
      if (extremeHeat) weatherDesc = "High temperatures expected";
      else if (frost) weatherDesc = "Frost risk in forecast";
      else if (heavyRain) weatherDesc = "Heavy rain likely";
    }

    return [
      { label: "Pest Risk", level: pestLevel, description: pestDesc, icon: Bug },
      {
        label: "Disease Risk",
        level: diseaseLevel,
        description: diseaseDesc,
        icon: Droplets,
      },
      {
        label: "Weather Risk",
        level: weatherRiskLevel,
        description: weatherDesc,
        icon: CloudLightning,
      },
    ];
  }, [weather, farmer?.crops, farmer?.location?.province]);

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-medium text-foreground">Risk Summary</h3>
      </div>

      <div className="space-y-3.5">
        {risks.map((risk) => {
          const colors = RISK_COLORS[risk.level];
          const width = RISK_WIDTH[risk.level];
          const Icon = risk.icon;

          return (
            <div key={risk.label}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs font-medium text-foreground">
                    {risk.label}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded capitalize ${colors.bg} ${colors.text}`}
                >
                  {risk.level}
                </span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-1">
                <div
                  className={`h-full rounded-full transition-all ${colors.bar} ${width}`}
                />
              </div>
              <p className="text-[10px] text-muted-foreground">
                {risk.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RiskSummary;
