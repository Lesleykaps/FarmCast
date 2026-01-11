import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, MessageSquare, Phone, Bell, Cloud, Leaf, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-farmland.jpg";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Zimbabwean farmland with maize crops"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Main Content */}
          <div className="max-w-xl">
            <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/30 hover:bg-primary/30">
              🌍 Trusted by 10,000+ Zimbabwean farmers
            </Badge>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Your Smart Partner for{" "}
              <span className="text-primary">Weather-Smart Farming</span>
            </h1>

            <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              FarmCast delivers hyper-localized weather forecasts with automated farming advisories, helping you reduce crop losses and increase yields through a smarter, data-driven approach to agriculture.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="text-base gap-2 bg-primary hover:bg-primary/90" onClick={() => navigate("/register")}>
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Book a Demo
              </Button>
            </div>

            {/* Delivery Channels */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-background/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <MessageSquare className="w-5 h-5 text-chart-2" />
                <span className="text-primary-foreground text-sm">WhatsApp</span>
              </div>
              <div className="flex items-center gap-2 bg-background/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Phone className="w-5 h-5 text-chart-1" />
                <span className="text-primary-foreground text-sm">SMS</span>
              </div>
              <div className="flex items-center gap-2 bg-background/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Bell className="w-5 h-5 text-chart-4" />
                <span className="text-primary-foreground text-sm">Push Alerts</span>
              </div>
            </div>
          </div>

          {/* Right: Info Card */}
          <div className="hidden lg:block">
            <Card className="bg-background/95 backdrop-blur-md shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-8">
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary">
                    <Cloud className="w-6 h-6 text-primary-foreground" />
                    <Leaf className="w-5 h-5 text-primary-foreground -ml-2" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">FarmCast</h3>
                    <p className="text-sm text-muted-foreground">Weather-Smart Farming Platform</p>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Ward-Level Forecasts</p>
                      <p className="text-sm text-muted-foreground">Hyper-localized weather data for your exact farming location</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Smart Crop Advisories</p>
                      <p className="text-sm text-muted-foreground">AI-powered recommendations for planting, irrigation, and harvesting</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Early Warning Alerts</p>
                      <p className="text-sm text-muted-foreground">Get notified 48hrs before frost, drought, or heavy rainfall</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Works Offline</p>
                      <p className="text-sm text-muted-foreground">Access critical data even without internet connectivity</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">92%</p>
                    <p className="text-xs text-muted-foreground">Forecast Accuracy</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">48h</p>
                    <p className="text-xs text-muted-foreground">Alert Lead Time</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">10k+</p>
                    <p className="text-xs text-muted-foreground">Active Farmers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Language Support - Bottom */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-primary-foreground/60">
          <span>Available in:</span>
          <span className="font-medium text-primary-foreground">English</span>
          <span>•</span>
          <span className="font-medium text-primary-foreground">Shona</span>
          <span>•</span>
          <span className="font-medium text-primary-foreground">Ndebele</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
