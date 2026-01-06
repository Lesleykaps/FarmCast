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
} from "lucide-react";
import farmerImage from "@/assets/farmer-mobile.jpg";

const CropAdvisory = () => {
  const crops = [
    { name: "Maize", icon: Wheat, stage: "Vegetative", week: 6 },
    { name: "Tobacco", icon: Leaf, stage: "Transplanting", week: 2 },
    { name: "Cotton", icon: Sprout, stage: "Germination", week: 1 },
  ];

  const advisories = [
    {
      icon: Droplets,
      title: "Irrigation Timing",
      message: "With 80% rain probability Wed-Thu, skip irrigation Monday-Tuesday to avoid waterlogging.",
      type: "water",
    },
    {
      icon: Bug,
      title: "Pest Risk Alert",
      message: "Fall armyworm activity expected to increase with incoming warm, humid conditions. Scout fields daily.",
      type: "pest",
    },
    {
      icon: Calendar,
      title: "Optimal Spray Window",
      message: "Friday-Saturday: Low wind (<10km/h), no rain. Ideal for pesticide application.",
      type: "calendar",
    },
  ];

  return (
    <section id="advisory" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Leaf className="w-3 h-3 mr-1" />
            Crop Advisory
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Weather-Smart Crop Guidance
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Receive personalized recommendations based on your crops' growth stages,
            local weather conditions, and historical patterns.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left: Crop Tracking */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Crops This Season</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {crops.map((crop) => (
                  <div
                    key={crop.name}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <crop.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{crop.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Week {crop.week} • {crop.stage}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      View Guide
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4">
                  + Add Another Crop
                </Button>
              </CardContent>
            </Card>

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
  );
};

export default CropAdvisory;
