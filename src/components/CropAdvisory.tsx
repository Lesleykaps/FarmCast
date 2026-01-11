import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Leaf,
  Calendar,
  Bug,
  Droplets,
  Sprout,
  Wheat,
  ArrowRight,
  Sparkles,
  Bird,
} from "lucide-react";
import farmerImage from "@/assets/farmer-mobile.jpg";
import { useWeather } from "@/hooks/useWeather";
import { useFarmer } from "@/context/FarmerContext";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import CropGuideModal from "@/components/CropGuideModal";
import LivestockGuideModal from "@/components/LivestockGuideModal";
import AddFarmItemDialog from "@/components/AddFarmItemDialog";

// Crop metadata with icons and display names
const CROP_DATA: Record<string, { name: string; icon: React.ElementType; defaultStage: string; defaultWeek: number }> = {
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

// Livestock metadata with icons and display names
const LIVESTOCK_DATA: Record<string, { name: string; description: string }> = {
  cattle: { name: "Cattle", description: "Beef & dairy production" },
  goats: { name: "Goats", description: "Meat & milk production" },
  sheep: { name: "Sheep", description: "Wool & meat production" },
  pigs: { name: "Pigs", description: "Pork production" },
  chickens: { name: "Chickens", description: "Eggs & meat production" },
  ducks: { name: "Ducks", description: "Eggs & meat production" },
  turkeys: { name: "Turkeys", description: "Meat production" },
  rabbits: { name: "Rabbits", description: "Meat & fur production" },
  donkeys: { name: "Donkeys", description: "Draft & transport" },
  horses: { name: "Horses", description: "Draft & transport" },
};

// Default crops to display when no farmer profile exists
const defaultCropIds = ["maize", "tobacco", "cotton"];

const CropAdvisory = () => {
  const { farmer } = useFarmer();

  // Get coordinates based on farmer's registered location
  const coordinates = useMemo(() => {
    return getLocationCoordinates(
      farmer?.location?.province,
      farmer?.location?.district
    );
  }, [farmer?.location?.province, farmer?.location?.district]);

  const { data: weather } = useWeather(coordinates.latitude, coordinates.longitude);

  // Determine what to show based on farming type
  const showCrops = !farmer?.farmingType || farmer.farmingType === "crops" || farmer.farmingType === "both";
  const showLivestock = farmer?.farmingType === "livestock" || farmer?.farmingType === "both";

  // Get crops from farmer profile or use defaults
  const cropIds = (farmer?.crops && farmer.crops.length > 0) ? farmer.crops : (showCrops ? defaultCropIds : []);
  const displayCrops = cropIds
    .filter(id => CROP_DATA[id])
    .map(id => ({ id, ...CROP_DATA[id] }));

  // Get livestock from farmer profile
  const livestockIds = farmer?.livestock || [];
  const displayLivestock = livestockIds
    .filter(id => LIVESTOCK_DATA[id.toLowerCase()])
    .map(id => ({ id: id.toLowerCase(), ...LIVESTOCK_DATA[id.toLowerCase()] }));

  // State for crop guide modal
  const [selectedCrop, setSelectedCrop] = useState<{ id: string; name: string } | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleOpenGuide = (cropId: string, cropName: string) => {
    setSelectedCrop({ id: cropId, name: cropName });
    setIsGuideOpen(true);
  };

  const handleCloseGuide = () => {
    setIsGuideOpen(false);
    setSelectedCrop(null);
  };

  // State for livestock guide modal
  const [selectedLivestock, setSelectedLivestock] = useState<{ id: string; name: string } | null>(null);
  const [isLivestockGuideOpen, setIsLivestockGuideOpen] = useState(false);

  const handleOpenLivestockGuide = (livestockId: string, livestockName: string) => {
    setSelectedLivestock({ id: livestockId, name: livestockName });
    setIsLivestockGuideOpen(true);
  };

  const handleCloseLivestockGuide = () => {
    setIsLivestockGuideOpen(false);
    setSelectedLivestock(null);
  };

  // State for add dialogs
  const [isAddCropOpen, setIsAddCropOpen] = useState(false);
  const [isAddLivestockOpen, setIsAddLivestockOpen] = useState(false);

  // Generate dynamic advisories based on weather
  const generateAdvisories = () => {
    const advisories = [];

    if (weather) {
      // Rain advisory
      const rainyDays = weather.daily.filter(d => d.precipitationProbability > 60);
      if (rainyDays.length > 0) {
        advisories.push({
          icon: Droplets,
          title: "Irrigation Timing",
          message: `With ${rainyDays[0].precipitationProbability}% rain probability coming up, consider skipping irrigation to avoid waterlogging.`,
          type: "water",
        });
      } else {
        advisories.push({
          icon: Droplets,
          title: "Irrigation Recommended",
          message: `Low rain probability this week. Consider irrigating your crops every 2-3 days.`,
          type: "water",
        });
      }

      // Pest advisory based on humidity
      if (weather.current.humidity > 70) {
        advisories.push({
          icon: Bug,
          title: "Pest Risk Alert",
          message: `High humidity (${weather.current.humidity}%) increases pest activity. Scout your fields daily.`,
          type: "pest",
        });
      }

      // Spray window advisory
      const goodSprayDays = weather.daily.filter(d =>
        d.precipitationProbability < 20 && weather.current.windSpeed < 15
      );
      if (goodSprayDays.length > 0) {
        const dayName = goodSprayDays[0].date.toLocaleDateString('en-US', { weekday: 'long' });
        advisories.push({
          icon: Calendar,
          title: "Optimal Spray Window",
          message: `${dayName}: Low wind, no rain expected. Ideal conditions for pesticide application.`,
          type: "calendar",
        });
      }
    } else {
      // Default advisories if no weather data
      advisories.push(
        {
          icon: Droplets,
          title: "Irrigation Timing",
          message: "Monitor soil moisture levels and irrigate when top 2 inches feel dry.",
          type: "water",
        },
        {
          icon: Bug,
          title: "Pest Monitoring",
          message: "Regular scouting recommended. Check for signs of armyworm and aphids.",
          type: "pest",
        },
        {
          icon: Calendar,
          title: "Weekly Task",
          message: "Apply fertilizer during cooler hours (early morning or late evening).",
          type: "calendar",
        }
      );
    }

    return advisories;
  };

  const advisories = generateAdvisories();

  return (
    <>
      <section id="advisory" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Farm Advisory
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Weather-Smart Farm Guidance
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Receive personalized recommendations based on your farm's activities and local weather conditions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left: Farm Tracking */}
            <div className="space-y-6">
              {/* Crops Section */}
              {showCrops && displayCrops.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sprout className="w-5 h-5 text-primary" />
                      Your Crops This Season
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {displayCrops.map((crop) => (
                      <div
                        key={crop.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <crop.icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{crop.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              Week {crop.defaultWeek} • {crop.defaultStage}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenGuide(crop.id, crop.name)}
                          className="gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          View Guide
                        </Button>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-4" onClick={() => setIsAddCropOpen(true)}>
                      + Add Another Crop
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Livestock Section */}
              {showLivestock && displayLivestock.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bird className="w-5 h-5 text-primary" />
                      Your Livestock
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {displayLivestock.map((animal) => (
                      <div
                        key={animal.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-chart-4/10 flex items-center justify-center">
                            <Bird className="w-6 h-6 text-chart-4" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{animal.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {animal.description}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenLivestockGuide(animal.id, animal.name)}
                          className="gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          View Guide
                        </Button>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-4" onClick={() => setIsAddLivestockOpen(true)}>
                      + Add Livestock
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Empty state for livestock-only farmers with no livestock */}
              {showLivestock && !showCrops && displayLivestock.length === 0 && (
                <Card>
                  <CardContent className="py-8 text-center">
                    <Bird className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h4 className="font-semibold text-foreground mb-2">No Livestock Added</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Add your livestock to get personalized care recommendations.
                    </p>
                    <Button variant="outline" onClick={() => setIsAddLivestockOpen(true)}>
                      + Add Livestock
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Advisories */}
              <div className="space-y-4">
                {advisories.map((advisory, index) => (
                  <Card key={index} className="border-l-4 border-l-primary">
                    <CardContent className="pt-4">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <advisory.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">
                            {advisory.title}
                          </h4>
                          <p className="text-muted-foreground text-sm">
                            {advisory.message}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right: Image & CTA */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={farmerImage}
                  alt="Farmer using FarmCast on mobile device"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <Badge className="mb-3 bg-primary">Works Offline</Badge>
                  <h3 className="text-2xl font-bold text-primary-foreground mb-2">
                    Access Anywhere
                  </h3>
                  <p className="text-primary-foreground/80 mb-4">
                    Our PWA works even without internet. Get critical alerts via SMS
                    in areas with limited connectivity.
                  </p>
                  <Button className="gap-2">
                    Download App
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Crop Guide Modal */}
      {selectedCrop && (
        <CropGuideModal
          isOpen={isGuideOpen}
          onClose={handleCloseGuide}
          cropId={selectedCrop.id}
          cropName={selectedCrop.name}
          weather={weather || null}
          province={farmer?.location?.province}
        />
      )}

      {/* Livestock Guide Modal */}
      {selectedLivestock && (
        <LivestockGuideModal
          isOpen={isLivestockGuideOpen}
          onClose={handleCloseLivestockGuide}
          livestockId={selectedLivestock.id}
          livestockName={selectedLivestock.name}
          weather={weather || null}
        />
      )}

      {/* Add Crop Dialog */}
      <AddFarmItemDialog
        isOpen={isAddCropOpen}
        onClose={() => setIsAddCropOpen(false)}
        type="crop"
      />

      {/* Add Livestock Dialog */}
      <AddFarmItemDialog
        isOpen={isAddLivestockOpen}
        onClose={() => setIsAddLivestockOpen(false)}
        type="livestock"
      />
    </>
  );
};

export default CropAdvisory;
