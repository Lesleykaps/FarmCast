import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Bug,
  Droplets,
  Sprout,
  Wheat,
  Leaf,
  Bird,
  ArrowRight,
} from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { useFarmer } from "@/context/FarmerContext";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import CropGuideModal from "@/components/CropGuideModal";
import LivestockGuideModal from "@/components/LivestockGuideModal";
import AddFarmItemDialog from "@/components/AddFarmItemDialog";

const CROP_DATA: Record<
  string,
  {
    name: string;
    icon: React.ElementType;
    defaultStage: string;
    defaultWeek: number;
  }
> = {
  maize: { name: "Maize", icon: Wheat, defaultStage: "Vegetative", defaultWeek: 6 },
  tobacco: { name: "Tobacco", icon: Leaf, defaultStage: "Transplanting", defaultWeek: 2 },
  cotton: { name: "Cotton", icon: Sprout, defaultStage: "Germination", defaultWeek: 1 },
  wheat: { name: "Wheat", icon: Wheat, defaultStage: "Tillering", defaultWeek: 4 },
  sorghum: { name: "Sorghum", icon: Sprout, defaultStage: "Vegetative", defaultWeek: 5 },
  groundnuts: { name: "Groundnuts", icon: Sprout, defaultStage: "Flowering", defaultWeek: 8 },
  soybeans: { name: "Soybeans", icon: Leaf, defaultStage: "Pod Development", defaultWeek: 10 },
  sunflower: { name: "Sunflower", icon: Sprout, defaultStage: "Budding", defaultWeek: 7 },
  vegetables: { name: "Vegetables", icon: Leaf, defaultStage: "Growing", defaultWeek: 3 },
  fruits: { name: "Fruits", icon: Sprout, defaultStage: "Fruiting", defaultWeek: 12 },
};

const LIVESTOCK_DATA: Record<string, { name: string; description: string }> = {
  cattle: { name: "Cattle", description: "Beef & dairy" },
  goats: { name: "Goats", description: "Meat & milk" },
  sheep: { name: "Sheep", description: "Wool & meat" },
  pigs: { name: "Pigs", description: "Pork production" },
  chickens: { name: "Chickens", description: "Eggs & meat" },
  ducks: { name: "Ducks", description: "Eggs & meat" },
  turkeys: { name: "Turkeys", description: "Meat production" },
  rabbits: { name: "Rabbits", description: "Meat & fur" },
  donkeys: { name: "Donkeys", description: "Draft & transport" },
  horses: { name: "Horses", description: "Draft & transport" },
};

const defaultCropIds = ["maize", "tobacco", "cotton"];

const CropAdvisory = () => {
  const { farmer } = useFarmer();

  const coordinates = useMemo(
    () =>
      getLocationCoordinates(
        farmer?.location?.province,
        farmer?.location?.district
      ),
    [farmer?.location?.province, farmer?.location?.district]
  );

  const { data: weather } = useWeather(coordinates.latitude, coordinates.longitude);

  const showCrops =
    !farmer?.farmingType ||
    farmer.farmingType === "crops" ||
    farmer.farmingType === "both";
  const showLivestock =
    farmer?.farmingType === "livestock" || farmer?.farmingType === "both";

  const cropIds =
    farmer?.crops && farmer.crops.length > 0
      ? farmer.crops
      : showCrops
        ? defaultCropIds
        : [];
  const displayCrops = cropIds
    .filter((id) => CROP_DATA[id])
    .map((id) => ({ id, ...CROP_DATA[id] }));

  const livestockIds = farmer?.livestock || [];
  const displayLivestock = livestockIds
    .filter((id) => LIVESTOCK_DATA[id.toLowerCase()])
    .map((id) => ({
      id: id.toLowerCase(),
      ...LIVESTOCK_DATA[id.toLowerCase()],
    }));

  // Crop guide modal
  const [selectedCrop, setSelectedCrop] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Livestock guide modal
  const [selectedLivestock, setSelectedLivestock] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [isLivestockGuideOpen, setIsLivestockGuideOpen] = useState(false);

  // Add dialogs
  const [isAddCropOpen, setIsAddCropOpen] = useState(false);
  const [isAddLivestockOpen, setIsAddLivestockOpen] = useState(false);

  // Dynamic advisories
  const advisories = useMemo(() => {
    const items = [];

    if (weather) {
      const rainyDays = weather.daily.filter(
        (d) => d.precipitationProbability > 60
      );
      if (rainyDays.length > 0) {
        items.push({
          icon: Droplets,
          title: "Skip irrigation",
          message: `${rainyDays[0].precipitationProbability}% rain coming. Avoid waterlogging.`,
        });
      } else {
        items.push({
          icon: Droplets,
          title: "Irrigate crops",
          message: "Low rain this week. Water every 2-3 days.",
        });
      }

      if (weather.current.humidity > 70) {
        items.push({
          icon: Bug,
          title: "Scout for pests",
          message: `${weather.current.humidity}% humidity raises pest activity.`,
        });
      }

      const goodSpray = weather.daily.filter(
        (d) =>
          d.precipitationProbability < 20 && weather.current.windSpeed < 15
      );
      if (goodSpray.length > 0) {
        const day = goodSpray[0].date.toLocaleDateString("en-US", {
          weekday: "long",
        });
        items.push({
          icon: Calendar,
          title: "Spray window",
          message: `${day}: low wind, no rain. Ideal for spraying.`,
        });
      }
    } else {
      items.push(
        {
          icon: Droplets,
          title: "Check soil moisture",
          message: "Irrigate when top 2 inches feel dry.",
        },
        {
          icon: Bug,
          title: "Pest monitoring",
          message: "Scout for armyworm and aphids regularly.",
        }
      );
    }

    return items;
  }, [weather]);

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-h2 text-foreground mb-1">My Farm</h2>
          <p className="text-sm text-muted-foreground">
            Crop tracking and weather-smart advisories.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column — crops & livestock */}
          <div className="lg:col-span-2 space-y-6">
            {/* Crops */}
            {showCrops && displayCrops.length > 0 && (
              <div className="rounded-xl border border-border bg-card">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground">
                    Crops This Season
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs text-muted-foreground"
                    onClick={() => setIsAddCropOpen(true)}
                  >
                    + Add
                  </Button>
                </div>
                <div className="divide-y divide-border">
                  {displayCrops.map((crop) => {
                    const Icon = crop.icon;
                    return (
                      <div
                        key={crop.id}
                        className="flex items-center justify-between px-5 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                            <Icon className="w-4 h-4 text-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {crop.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Week {crop.defaultWeek} &middot; {crop.defaultStage}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-muted-foreground gap-1"
                          onClick={() => {
                            setSelectedCrop({
                              id: crop.id,
                              name: crop.name,
                            });
                            setIsGuideOpen(true);
                          }}
                        >
                          Guide
                          <ArrowRight className="w-3 h-3" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Livestock */}
            {showLivestock && displayLivestock.length > 0 && (
              <div className="rounded-xl border border-border bg-card">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground">
                    Livestock
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs text-muted-foreground"
                    onClick={() => setIsAddLivestockOpen(true)}
                  >
                    + Add
                  </Button>
                </div>
                <div className="divide-y divide-border">
                  {displayLivestock.map((animal) => (
                    <div
                      key={animal.id}
                      className="flex items-center justify-between px-5 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                          <Bird className="w-4 h-4 text-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {animal.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {animal.description}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-muted-foreground gap-1"
                        onClick={() => {
                          setSelectedLivestock({
                            id: animal.id,
                            name: animal.name,
                          });
                          setIsLivestockGuideOpen(true);
                        }}
                      >
                        Guide
                        <ArrowRight className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty state */}
            {showLivestock &&
              !showCrops &&
              displayLivestock.length === 0 && (
                <div className="rounded-xl border border-border bg-card p-8 text-center">
                  <Bird className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm font-medium text-foreground mb-1">
                    No livestock added
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Add your livestock to get care recommendations.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-lg"
                    onClick={() => setIsAddLivestockOpen(true)}
                  >
                    + Add Livestock
                  </Button>
                </div>
              )}
          </div>

          {/* Right column — advisories */}
          <div className="space-y-3">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              This Week
            </p>
            {advisories.map((a, i) => {
              const Icon = a.icon;
              return (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground mb-0.5">
                        {a.title}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {a.message}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modals */}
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

      {selectedLivestock && (
        <LivestockGuideModal
          isOpen={isLivestockGuideOpen}
          onClose={() => {
            setIsLivestockGuideOpen(false);
            setSelectedLivestock(null);
          }}
          livestockId={selectedLivestock.id}
          livestockName={selectedLivestock.name}
          weather={weather || null}
        />
      )}

      <AddFarmItemDialog
        isOpen={isAddCropOpen}
        onClose={() => setIsAddCropOpen(false)}
        type="crop"
      />
      <AddFarmItemDialog
        isOpen={isAddLivestockOpen}
        onClose={() => setIsAddLivestockOpen(false)}
        type="livestock"
      />
    </>
  );
};

export default CropAdvisory;
