import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
    onDistrictChange("");
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-h2 text-foreground mb-1">Where is your farm?</h2>
        <p className="text-sm text-muted-foreground">
          We use this for hyper-localized weather forecasts.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="province" className="text-sm">
            Province
          </Label>
          <Select value={province || undefined} onValueChange={handleProvinceChange}>
            <SelectTrigger className="h-10 rounded-lg">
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

        <div className="space-y-1.5">
          <Label htmlFor="district" className="text-sm">
            District
          </Label>
          <Select
            value={district || undefined}
            onValueChange={onDistrictChange}
            disabled={!province}
          >
            <SelectTrigger className="h-10 rounded-lg">
              <SelectValue
                placeholder={province ? "Select your district" : "Select province first"}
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
