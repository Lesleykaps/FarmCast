import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Smartphone,
  BarChart3,
  Wifi,
  CloudSun,
  Bell,
  Sprout,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import farmerImage from "@/assets/farmer-mobile.jpg";

const FeaturesGrid = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const features = [
    {
      icon: CloudSun,
      title: "Weather Forecasting",
      shortDesc: "Ward-level accuracy",
      description:
        "Get hyper-localized weather forecasts for your exact farming location, not just provincial averages. Our 7-day forecasts include temperature, rainfall probability, humidity, and wind conditions.",
      stats: "92% forecast accuracy",
    },
    {
      icon: Sprout,
      title: "Crop Health Advisory",
      shortDesc: "AI-powered recommendations",
      description:
        "Receive tailored crop management advice based on current weather conditions and your crop's growth stage. Know exactly when to irrigate, fertilize, or apply pesticides.",
      stats: "10+ crops supported",
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      shortDesc: "48-hour early warnings",
      description:
        "Get notified before critical weather events like frost, drought, heavy rain, or heatwaves. Alerts are sent via SMS, WhatsApp, or push notifications—whatever works best for you.",
      stats: "48hr advance warning",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      shortDesc: "Track historical patterns",
      description:
        "Analyze historical weather patterns and correlate with your yield outcomes. Make data-driven decisions about planting dates, crop selection, and resource allocation.",
      stats: "5+ years of data",
    },
    {
      icon: MapPin,
      title: "Location Services",
      shortDesc: "District-level precision",
      description:
        "Select your province and district for precise weather data. Our platform covers all of Zimbabwe's farming regions with specialized data for each area.",
      stats: "All 10 provinces",
    },
    {
      icon: Wifi,
      title: "Offline-First Design",
      shortDesc: "Works without internet",
      description:
        "Access your weather forecasts and advisories even without internet connectivity. Data syncs automatically when you're back online.",
      stats: "PWA technology",
    },
  ];

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Platform Features
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Precision Farming Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            FarmCast provides next-generation crop monitoring with real-time data analysis, reducing costs, optimizing resources, and maximizing crop yields through data-driven intelligence.
          </p>
        </div>

        {/* Features Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Accordion Features */}
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${expandedIndex === index
                    ? "bg-primary text-primary-foreground shadow-lg border-primary"
                    : "bg-background border-border hover:border-primary/50"
                  }`}
              >
                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${expandedIndex === index
                          ? "bg-primary-foreground/20"
                          : "bg-primary/10"
                        }`}
                    >
                      <feature.icon
                        className={`w-5 h-5 ${expandedIndex === index ? "text-primary-foreground" : "text-primary"
                          }`}
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-semibold ${expandedIndex === index ? "text-primary-foreground" : "text-foreground"
                          }`}
                      >
                        {feature.title}
                      </h3>
                      {expandedIndex !== index && (
                        <p className="text-sm text-muted-foreground">{feature.shortDesc}</p>
                      )}
                    </div>
                  </div>
                  {expandedIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-primary-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                </button>

                {expandedIndex === index && (
                  <div className="px-4 pb-4">
                    <p className="text-primary-foreground/90 mb-3 pl-14">
                      {feature.description}
                    </p>
                    <div className="pl-14">
                      <Badge className="bg-primary-foreground/20 text-primary-foreground border-0">
                        {feature.stats}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: Image Gallery */}
          <div className="relative">
            <div className="sticky top-24 space-y-4">
              {/* Main Image */}
              <Card className="overflow-hidden border-0 shadow-xl">
                <img
                  src={farmerImage}
                  alt="Farmer using FarmCast on mobile"
                  className="w-full h-80 object-cover"
                />
              </Card>

              {/* Stats Cards */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">7</p>
                    <p className="text-xs text-muted-foreground">Day Forecast</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">3</p>
                    <p className="text-xs text-muted-foreground">Languages</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">24/7</p>
                    <p className="text-xs text-muted-foreground">Monitoring</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
