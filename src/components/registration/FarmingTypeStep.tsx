import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Wheat, Bird, Layers } from "lucide-react";
import { FarmingType } from "@/data/zimbabweLocations";
import { cn } from "@/lib/utils";

interface FarmingTypeStepProps {
  farmingType: FarmingType | "";
  onFarmingTypeChange: (value: FarmingType) => void;
}

const farmingOptions = [
  {
    value: "crops" as FarmingType,
    label: "Crops Only",
    description: "Maize, tobacco, vegetables, or other crops",
    icon: Wheat,
  },
  {
    value: "livestock" as FarmingType,
    label: "Livestock Only",
    description: "Cattle, poultry, goats, or other animals",
    icon: Bird,
  },
  {
    value: "both" as FarmingType,
    label: "Mixed Farming",
    description: "Both crop farming and livestock",
    icon: Layers,
  },
];

const FarmingTypeStep = ({
  farmingType,
  onFarmingTypeChange,
}: FarmingTypeStepProps) => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-h2 text-foreground mb-1">What type of farming?</h2>
        <p className="text-sm text-muted-foreground">
          This helps us tailor your dashboard with relevant advisories.
        </p>
      </div>

      <RadioGroup
        value={farmingType}
        onValueChange={(value) => onFarmingTypeChange(value as FarmingType)}
        className="space-y-3"
      >
        {farmingOptions.map((option) => {
          const isSelected = farmingType === option.value;
          const Icon = option.icon;

          return (
            <div key={option.value}>
              <Label
                htmlFor={option.value}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors duration-150",
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-foreground/20"
                )}
              >
                <RadioGroupItem
                  value={option.value}
                  id={option.value}
                  className="sr-only"
                />
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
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
                <div className="flex-1">
                  <p className="font-medium text-foreground">{option.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-3 h-3 text-primary-foreground"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                )}
              </Label>
            </div>
          );
        })}
      </RadioGroup>
    </div>
  );
};

export default FarmingTypeStep;
