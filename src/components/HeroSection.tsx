import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MessageSquare, Phone, Bell } from "lucide-react";
import heroImage from "@/assets/hero-farmland.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Zimbabwean farmland with maize crops"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/30 hover:bg-primary/30">
            🌍 Trusted by 10,000+ Zimbabwean farmers
          </Badge>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Weather-Smart Farming for{" "}
            <span className="text-primary">Zimbabwe</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
            Receive hyper-localized weather forecasts, crop-specific advisories, and 
            early warning alerts via SMS, WhatsApp, or app notifications. Reduce crop 
            losses and make data-driven decisions.
          </p>

          {/* Delivery Channels */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 bg-background/10 backdrop-blur px-4 py-2 rounded-full">
              <MessageSquare className="w-5 h-5 text-chart-2" />
              <span className="text-primary-foreground text-sm">WhatsApp</span>
            </div>
            <div className="flex items-center gap-2 bg-background/10 backdrop-blur px-4 py-2 rounded-full">
              <Phone className="w-5 h-5 text-chart-1" />
              <span className="text-primary-foreground text-sm">SMS</span>
            </div>
            <div className="flex items-center gap-2 bg-background/10 backdrop-blur px-4 py-2 rounded-full">
              <Bell className="w-5 h-5 text-chart-4" />
              <span className="text-primary-foreground text-sm">Push Alerts</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-base gap-2">
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base bg-background/10 border-primary-foreground/30 text-primary-foreground hover:bg-background/20"
            >
              Watch Demo
            </Button>
          </div>

          {/* Language Support */}
          <div className="mt-8 flex items-center gap-2 text-sm text-primary-foreground/60">
            <span>Available in:</span>
            <span className="font-medium text-primary-foreground">English</span>
            <span>•</span>
            <span className="font-medium text-primary-foreground">Shona</span>
            <span>•</span>
            <span className="font-medium text-primary-foreground">Ndebele</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
