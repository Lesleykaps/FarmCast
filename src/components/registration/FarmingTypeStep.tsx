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
        description: "I grow maize, tobacco, vegetables, or other crops",
        icon: Wheat,
        color: "text-chart-1",
        bgColor: "bg-chart-1/10",
    },
    {
        value: "livestock" as FarmingType,
        label: "Livestock Only",
        description: "I raise cattle, poultry, goats, or other animals",
        icon: Bird,
        color: "text-chart-4",
        bgColor: "bg-chart-4/10",
    },
    {
        value: "both" as FarmingType,
        label: "Mixed Farming",
        description: "I do both crop farming and livestock raising",
        icon: Layers,
        color: "text-primary",
        bgColor: "bg-primary/10",
    },
];

const FarmingTypeStep = ({
    farmingType,
    onFarmingTypeChange,
}: FarmingTypeStepProps) => {
    return (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <div className="w-20 h-20 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Layers className="w-10 h-10 text-chart-2" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    What Type of Farming?
                </h2>
                <p className="text-muted-foreground">
                    This helps us tailor your dashboard with relevant advisories.
                </p>
            </div>

            <RadioGroup
                value={farmingType}
                onValueChange={(value) => onFarmingTypeChange(value as FarmingType)}
                className="space-y-4"
            >
                {farmingOptions.map((option) => (
                    <div key={option.value}>
                        <Label
                            htmlFor={option.value}
                            className={cn(
                                "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                                farmingType === option.value
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                            )}
                        >
                            <RadioGroupItem
                                value={option.value}
                                id={option.value}
                                className="sr-only"
                            />
                            <div
                                className={cn(
                                    "w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0",
                                    option.bgColor
                                )}
                            >
                                <option.icon className={cn("w-7 h-7", option.color)} />
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold text-foreground text-lg">
                                    {option.label}
                                </p>
                                <p className="text-muted-foreground text-sm">
                                    {option.description}
                                </p>
                            </div>
                            {farmingType === option.value && (
                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                    <svg
                                        className="w-4 h-4 text-primary-foreground"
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
                                </div>
                            )}
                        </Label>
                    </div>
                ))}
            </RadioGroup>
        </div>
    );
};

export default FarmingTypeStep;
