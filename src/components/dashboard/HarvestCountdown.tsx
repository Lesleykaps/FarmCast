import { useMemo } from "react";
import { Timer, Wheat, Leaf, Sprout } from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";
import { useWeather } from "@/hooks/useWeather";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import { generateCropGuidance, CropGuidance } from "@/services/cropGuideAI";

const CROP_ICONS: Record<string, React.ElementType> = {
  maize: Wheat,
  tobacco: Leaf,
  wheat: Wheat,
  cotton: Sprout,
  sorghum: Sprout,
  groundnuts: Sprout,
  soybeans: Leaf,
  sunflower: Sprout,
  vegetables: Leaf,
  fruits: Sprout,
};

const HarvestCountdown = () => {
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

  const cropData = useMemo(() => {
    return cropIds
      .map((id) => {
        const guidance = generateCropGuidance(
          id,
          weather || null,
          farmer?.location?.province
        );
        return guidance;
      })
      .filter((g): g is CropGuidance => g !== null);
  }, [cropIds, weather, farmer?.location?.province]);

  if (cropIds.length === 0 || cropData.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Timer className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">
            Harvest Countdown
          </h3>
        </div>
        <p className="text-xs text-muted-foreground">
          Add crops to see estimated harvest timelines.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Timer className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-medium text-foreground">
          Harvest Countdown
        </h3>
      </div>

      <div className="space-y-4">
        {cropData.map((crop) => {
          const Icon = CROP_ICONS[crop.cropId] || Sprout;
          const weeksRemaining = Math.max(
            0,
            crop.totalWeeks - crop.currentWeek
          );
          const overallProgress = Math.min(
            Math.round((crop.currentWeek / crop.totalWeeks) * 100),
            100
          );
          const isNearHarvest = weeksRemaining <= 3;
          const isReady = weeksRemaining <= 0;

          return (
            <div key={crop.cropId}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-foreground" />
                  <span className="text-xs font-medium text-foreground">
                    {crop.cropName}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                    isReady
                      ? "bg-primary/10 text-primary"
                      : isNearHarvest
                        ? "bg-amber-50 text-amber-600"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {crop.harvestEstimate}
                </span>
              </div>

              {/* Progress arc as a horizontal bar */}
              <div className="relative h-2 bg-muted rounded-full overflow-hidden mb-1.5">
                <div
                  className={`h-full rounded-full transition-all ${
                    isReady
                      ? "bg-primary"
                      : isNearHarvest
                        ? "bg-amber-500"
                        : "bg-primary/70"
                  }`}
                  style={{ width: `${overallProgress}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">
                  Week {crop.currentWeek} of {crop.totalWeeks}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {crop.currentStage.name}
                  {crop.nextStage
                    ? ` → ${crop.nextStage.name} in ${crop.nextStage.weeksUntil}w`
                    : ""}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HarvestCountdown;
