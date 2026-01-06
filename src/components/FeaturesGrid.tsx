import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Smartphone,
  Users,
  BarChart3,
  Languages,
  Wifi,
} from "lucide-react";

const FeaturesGrid = () => {
  const features = [
    {
      icon: MapPin,
      title: "Ward-Level Accuracy",
      description:
        "Hyper-localized forecasts for your exact farming location, not just provincial averages.",
    },
    {
      icon: Smartphone,
      title: "Multi-Channel Delivery",
      description:
        "Receive alerts via SMS, WhatsApp, or push notifications—whatever works for you.",
    },
    {
      icon: Languages,
      title: "Local Languages",
      description:
        "Full support for English, Shona, and Ndebele so every farmer can understand.",
    },
    {
      icon: Wifi,
      title: "Offline-First PWA",
      description:
        "Access weather data and advisories even without internet connectivity.",
    },
    {
      icon: Users,
      title: "Extension Support",
      description:
        "Tools for officers to broadcast alerts and manage farmer groups efficiently.",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description:
        "Track historical patterns and correlate weather data with your yield outcomes.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            Platform Features
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need for Weather-Smart Farming
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built specifically for Zimbabwean agriculture, FarmCast addresses the
            unique challenges of rain-fed farming in a changing climate.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group hover:shadow-lg hover:border-primary/30 transition-all duration-300"
            >
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
