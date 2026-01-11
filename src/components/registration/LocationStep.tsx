import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { zimbabweProvinces } from "@/data/zimbabweLocations";

interface LocationStepProps {
    province: string;
    district: string;
    onProvinceChange: (value: string) => void;
    onDistrictChange: (value: string) => void;
}

const LocationStep = ({
    province,
    district,
    onProvinceChange,
    onDistrictChange,
}: LocationStepProps) => {
    const selectedProvince = zimbabweProvinces.find((p) => p.name === province);
    const districts = selectedProvince?.districts || [];

    const handleProvinceChange = (value: string) => {
        onProvinceChange(value);
        onDistrictChange(""); // Reset district when province changes
    };

    return (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <div className="w-20 h-20 bg-chart-1/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-10 h-10 text-chart-1" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Where is Your Farm?
                </h2>
                <p className="text-muted-foreground">
                    We'll use this to provide hyper-localized weather forecasts for your
                    area.
                </p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="province" className="text-base font-medium">
                        Province
                    </Label>
                    <Select value={province || undefined} onValueChange={handleProvinceChange}>
                        <SelectTrigger className="h-12 text-base">
                            <SelectValue placeholder="Select your province" />
                        </SelectTrigger>
                        <SelectContent>
                            {zimbabweProvinces.map((p) => (
                                <SelectItem key={p.name} value={p.name}>
                                    {p.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="district" className="text-base font-medium">
                        District
                    </Label>
                    <Select
                        value={district || undefined}
                        onValueChange={onDistrictChange}
                        disabled={!province}
                    >
                        <SelectTrigger className="h-12 text-base">
                            <SelectValue
                                placeholder={
                                    province ? "Select your district" : "Select province first"
                                }
                            />
                        </SelectTrigger>
                        <SelectContent>
                            {districts.map((d) => (
                                <SelectItem key={d} value={d}>
                                    {d}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    );
};

export default LocationStep;
