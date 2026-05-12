import { useMemo, useState } from "react";
import { Sprout, Wheat, Leaf, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFarmer } from "@/context/FarmerContext";
import { useWeather } from "@/hooks/useWeather";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import { generateCropGuidance, CropGuidance } from "@/services/cropGuideAI";
import CropGuideModal from "@/components/CropGuideModal";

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

interface CropHealthStripProps {
  onNavigateToFarm: () => void;
}

const CropHealthStrip = ({ onNavigateToFarm }: CropHealthStripProps) => {
  const { farmer } = useFarmer();
  const [selectedCrop, setSelectedCrop] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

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

  const getStatusColor = (guidance: CropGuidance) => {
    if (guidance.alerts.some((a) => a.type === "danger")) return "bg-red-500";
    if (guidance.alerts.some((a) => a.type === "warning")) return "bg-amber-500";
    return "bg-primary";
  };

  const getStatusLabel = (guidance: CropGuidance) => {
    if (guidance.alerts.some((a) => a.type === "danger")) return "At risk";
    if (guidance.alerts.some((a) => a.type === "warning")) return "Attention";
    return "Healthy";
  };

  if (cropIds.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Sprout className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">Crop Health</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Track your crops to see growth stages and health status.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="h-7 text-xs rounded-lg gap-1"
          onClick={onNavigateToFarm}
        >
          <Plus className="w-3 h-3" />
          Add Crops
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sprout className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-medium text-foreground">Crop Health</h3>
          </div>
          <span className="text-[10px] text-muted-foreground">
            {cropData.length} crop{cropData.length !== 1 ? "s" : ""} tracked
          </span>
        </div>

        <div className="space-y-3">
          {cropData.map((crop) => {
            const Icon = CROP_ICONS[crop.cropId] || Sprout;
            const statusColor = getStatusColor(crop);
            const statusLabel = getStatusLabel(crop);
            const progress = Math.round(
              (crop.currentWeek / crop.totalWeeks) * 100
            );

            return (
              <button
                key={crop.cropId}
                className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/50 transition-colors text-left"
                onClick={() => {
                  setSelectedCrop({
                    id: crop.cropId,
                    name: crop.cropName,
                  });
                  setIsGuideOpen(true);
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-foreground">
                      {crop.cropName}
                    </span>
                    <div className={`w-1.5 h-1.5 rounded-full ${statusColor}`} />
                    <span className="text-[10px] text-muted-foreground">
                      {statusLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground flex-shrink-0">
                      {crop.currentStage.name}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Crop Guide Modal */}
      {selectedCrop && (
        <CropGuideModal
          isOpen={isGuideOpen}
          onClose={() => {
            setIsGuideOpen(false);
            setSelectedCrop(null);
          }}
          cropId={selectedCrop.id}
          cropName={selectedCrop.name}
          weather={weather || null}
          province={farmer?.location?.province}
        />
      )}
    </>
  );
};

export default CropHealthStrip;
