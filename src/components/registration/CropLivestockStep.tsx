import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";
import {
  cropOptions,
  livestockOptions,
  FarmingType,
} from "@/data/zimbabweLocations";
import { cn } from "@/lib/utils";

interface CropLivestockStepProps {
  farmingType: FarmingType;
  selectedCrops: string[];
  selectedLivestock: string[];
  onCropsChange: (crops: string[]) => void;
  onLivestockChange: (livestock: string[]) => void;
}

const CropLivestockStep = ({
  farmingType,
  selectedCrops,
  selectedLivestock,
  onCropsChange,
  onLivestockChange,
}: CropLivestockStepProps) => {
  const showCrops = farmingType === "crops" || farmingType === "both";
  const showLivestock = farmingType === "livestock" || farmingType === "both";

  const handleCropToggle = (cropId: string) => {
    if (selectedCrops.includes(cropId)) {
      onCropsChange(selectedCrops.filter((c) => c !== cropId));
    } else {
      onCropsChange([...selectedCrops, cropId]);
    }
  };

  const handleLivestockToggle = (livestockId: string) => {
    if (selectedLivestock.includes(livestockId)) {
      onLivestockChange(selectedLivestock.filter((l) => l !== livestockId));
    } else {
      onLivestockChange([...selectedLivestock, livestockId]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-h2 text-foreground mb-1">What do you farm?</h2>
        <p className="text-sm text-muted-foreground">
          Select all that apply. You can change this later in settings.
        </p>
      </div>

      {showCrops && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Crops</h3>
          <div className="grid grid-cols-2 gap-2">
            {cropOptions.map((crop) => {
              const isSelected = selectedCrops.includes(crop.id);
              return (
                <Label
                  key={crop.id}
                  htmlFor={`crop-${crop.id}`}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 rounded-lg border cursor-pointer transition-colors duration-150",
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-foreground/20"
                  )}
                >
                  <Checkbox
                    id={`crop-${crop.id}`}
                    checked={isSelected}
                    onCheckedChange={() => handleCropToggle(crop.id)}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      "text-sm",
                      isSelected
                        ? "font-medium text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {crop.name}
                  </span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  )}
                </Label>
              );
            })}
          </div>
        </div>
      )}

      {showLivestock && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Livestock</h3>
          <div className="grid grid-cols-2 gap-2">
            {livestockOptions.map((animal) => {
              const isSelected = selectedLivestock.includes(animal.id);
              return (
                <Label
                  key={animal.id}
                  htmlFor={`livestock-${animal.id}`}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 rounded-lg border cursor-pointer transition-colors duration-150",
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-foreground/20"
                  )}
                >
                  <Checkbox
                    id={`livestock-${animal.id}`}
                    checked={isSelected}
                    onCheckedChange={() => handleLivestockToggle(animal.id)}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      "text-sm",
                      isSelected
                        ? "font-medium text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {animal.name}
                  </span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  )}
                </Label>
              );
            })}
          </div>
        </div>
      )}

      {selectedCrops.length === 0 && selectedLivestock.length === 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Select at least one item to continue
        </p>
      )}
    </div>
  );
};

export default CropLivestockStep;
