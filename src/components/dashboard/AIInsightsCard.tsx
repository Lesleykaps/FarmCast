import { useMemo } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFarmer } from "@/context/FarmerContext";
import { useWeather } from "@/hooks/useWeather";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import {
  generateCropGuidance,
  CropRecommendation,
} from "@/services/cropGuideAI";

interface AIInsightsCardProps {
  onNavigateToFarm: () => void;
}

const PRIORITY_ORDER: Record<string, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

const PRIORITY_STYLES: Record<
  string,
  { bg: string; text: string; dot: string }
> = {
  high: {
    bg: "bg-red-50",
    text: "text-red-700",
    dot: "bg-red-500",
  },
  medium: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  low: {
    bg: "bg-primary/10",
    text: "text-primary",
    dot: "bg-primary",
  },
};

const AIInsightsCard = ({ onNavigateToFarm }: AIInsightsCardProps) => {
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

  const cropIds = farmer?.crops && farmer.crops.length > 0 ? farmer.crops : [];

  const insights = useMemo(() => {
    if (cropIds.length === 0) return [];

    const allRecs: Array<CropRecommendation & { cropName: string }> = [];

    for (const cropId of cropIds) {
      const guidance = generateCropGuidance(
        cropId,
        weather || null,
        farmer?.location?.province
      );
      if (guidance) {
        guidance.recommendations.forEach((rec) => {
          allRecs.push({ ...rec, cropName: guidance.cropName });
        });
      }
    }

    // Sort by priority and take top 3
    return allRecs
      .sort(
        (a, b) =>
          (PRIORITY_ORDER[a.priority] ?? 2) -
          (PRIORITY_ORDER[b.priority] ?? 2)
      )
      .slice(0, 3);
  }, [cropIds, weather, farmer?.location?.province]);

  if (cropIds.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <h3 className="text-sm font-medium text-foreground">AI Insights</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Add crops to your farm to get AI-powered recommendations.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="h-7 text-xs rounded-lg"
          onClick={onNavigateToFarm}
        >
          Go to My Farm
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <h3 className="text-sm font-medium text-foreground">AI Insights</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-xs text-muted-foreground gap-1"
          onClick={onNavigateToFarm}
        >
          View all
          <ArrowRight className="w-3 h-3" />
        </Button>
      </div>

      {/* Insights list */}
      {insights.length > 0 ? (
        <div className="space-y-3">
          {insights.map((insight, i) => {
            const style = PRIORITY_STYLES[insight.priority] || PRIORITY_STYLES.low;
            return (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`w-1.5 rounded-full h-10 flex-shrink-0 mt-0.5 ${style.dot}`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-foreground truncate">
                      {insight.title}
                    </span>
                    <span
                      className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${style.bg} ${style.text}`}
                    >
                      {insight.priority}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {insight.description}
                  </p>
                  <span className="text-[10px] text-muted-foreground/70">
                    {insight.cropName}
                    {insight.timing ? ` · ${insight.timing}` : ""}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          No urgent recommendations right now. Conditions look good!
        </p>
      )}
    </div>
  );
};

export default AIInsightsCard;
