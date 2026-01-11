import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Wheat, Leaf, Sprout, Bird } from "lucide-react";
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

const iconMap: Record<string, React.ElementType> = {
    Wheat: Wheat,
    Leaf: Leaf,
    Sprout: Sprout,
    Bird: Bird,
};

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
            <div className="text-center mb-8">
                <div className="w-20 h-20 bg-chart-3/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wheat className="w-10 h-10 text-chart-3" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    What Do You Farm?
                </h2>
                <p className="text-muted-foreground">
                    Select all that apply to get specific advisories.
                </p>
            </div>

            {showCrops && (
                <div className="space-y-3">
                    <h3 className="font-semibold text-foreground text-lg">Crops</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {cropOptions.map((crop) => {
                            const Icon = iconMap[crop.icon] || Sprout;
                            const isSelected = selectedCrops.includes(crop.id);
                            return (
                                <Label
                                    key={crop.id}
                                    htmlFor={`crop-${crop.id}`}
                                    className={cn(
                                        "flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all",
                                        isSelected
                                            ? "border-primary bg-primary/5"
                                            : "border-border hover:border-primary/50"
                                    )}
                                >
                                    <Checkbox
                                        id={`crop-${crop.id}`}
                                        checked={isSelected}
                                        onCheckedChange={() => handleCropToggle(crop.id)}
                                        className="sr-only"
                                    />
                                    <div
                                        className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center",
                                            isSelected ? "bg-primary/10" : "bg-muted"
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                "w-5 h-5",
                                                isSelected ? "text-primary" : "text-muted-foreground"
                                            )}
                                        />
                                    </div>
                                    <span
                                        className={cn(
                                            "font-medium",
                                            isSelected ? "text-foreground" : "text-muted-foreground"
                                        )}
                                    >
                                        {crop.name}
                                    </span>
                                    {isSelected && (
                                        <svg
                                            className="w-5 h-5 text-primary ml-auto"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                    )}
                                </Label>
                            );
                        })}
                    </div>
                </div>
            )}

            {showLivestock && (
                <div className="space-y-3">
                    <h3 className="font-semibold text-foreground text-lg">Livestock</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {livestockOptions.map((animal) => {
                            const isSelected = selectedLivestock.includes(animal.id);
                            return (
                                <Label
                                    key={animal.id}
                                    htmlFor={`livestock-${animal.id}`}
                                    className={cn(
                                        "flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all",
                                        isSelected
                                            ? "border-primary bg-primary/5"
                                            : "border-border hover:border-primary/50"
                                    )}
                                >
                                    <Checkbox
                                        id={`livestock-${animal.id}`}
                                        checked={isSelected}
                                        onCheckedChange={() => handleLivestockToggle(animal.id)}
                                        className="sr-only"
                                    />
                                    <div
                                        className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center",
                                            isSelected ? "bg-primary/10" : "bg-muted"
                                        )}
                                    >
                                        <Bird
                                            className={cn(
                                                "w-5 h-5",
                                                isSelected ? "text-primary" : "text-muted-foreground"
                                            )}
                                        />
                                    </div>
                                    <span
                                        className={cn(
                                            "font-medium",
                                            isSelected ? "text-foreground" : "text-muted-foreground"
                                        )}
                                    >
                                        {animal.name}
                                    </span>
                                    {isSelected && (
                                        <svg
                                            className="w-5 h-5 text-primary ml-auto"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                    )}
                                </Label>
                            );
                        })}
                    </div>
                </div>
            )}

            {selectedCrops.length === 0 && selectedLivestock.length === 0 && (
                <p className="text-sm text-chart-4 text-center">
                    Please select at least one crop or livestock type
                </p>
            )}
        </div>
    );
};

export default CropLivestockStep;
