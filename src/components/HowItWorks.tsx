import { Badge } from "@/components/ui/badge";
import { CheckCircle2, MapPin, Bell, Sprout } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      icon: MapPin,
      title: "Set Your Location",
      description:
        "Register and pin your exact farm location on our map. We'll use this for hyper-localized ward-level forecasts.",
    },
    {
      step: 2,
      icon: Bell,
      title: "Receive Smart Alerts",
      description:
        "Get timely notifications via SMS, WhatsApp, or push alerts before critical weather events hit your area.",
    },
    {
      step: 3,
      icon: Sprout,
      title: "Make Data-Driven Decisions",
      description:
        "Use our crop-specific advisories to optimize planting, irrigation, and harvesting schedules.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Simple Process
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            How FarmCast Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes and receive your first weather alert within
            24 hours. No complex setup required.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((item, index) => (
            <div key={item.step} className="relative text-center">
              {/* Connector line (hidden on mobile, visible on md+) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}

              {/* Step number circle */}
              <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-6 group-hover:bg-primary/20 transition-colors">
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {item.step}
                </div>
                <item.icon className="w-10 h-10 text-primary" />
              </div>

              <h3 className="font-semibold text-xl text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
