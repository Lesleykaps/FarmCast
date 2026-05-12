import { Button } from "@/components/ui/button";
import { ArrowRight, CloudSun, Droplets, Thermometer } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Decorative background — warm radial gradient + dot pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(142_40%_96%),transparent)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, hsl(0 0% 0%) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Hero content — centered, typographic */}
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] text-foreground mb-6 animate-fade-in-up">
            Know your weather.
            <br />
            Protect your{" "}
            <span className="text-primary">harvest</span>.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-100">
            Hyper-localized forecasts, AI-powered advisories for crops and
            livestock, and early warning alerts for Zimbabwean farmers — via
            SMS, WhatsApp, or app.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16 animate-fade-in-up animation-delay-200">
            <Button
              size="lg"
              className="rounded-lg text-base px-8 gap-2 shadow-md"
              onClick={() => navigate("/register")}
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-lg text-base text-muted-foreground"
              onClick={() => {
                document
                  .getElementById("how-it-works")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              See how it works
            </Button>
          </div>
        </div>

        {/* Mini dashboard preview — floating cards */}
        <div className="max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
          <div className="relative">
            {/* Main preview card */}
            <div className="rounded-2xl border border-border bg-card shadow-lg p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-medium text-muted-foreground">
                  Live Dashboard Preview
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-muted/60 p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Thermometer className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[10px] text-muted-foreground font-medium">
                      TEMPERATURE
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">28°C</p>
                  <p className="text-[10px] text-muted-foreground">
                    Feels like 30°C
                  </p>
                </div>
                <div className="rounded-lg bg-muted/60 p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-[10px] text-muted-foreground font-medium">
                      RAIN CHANCE
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">72%</p>
                  <p className="text-[10px] text-muted-foreground">
                    Tomorrow
                  </p>
                </div>
                <div className="rounded-lg bg-muted/60 p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CloudSun className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[10px] text-muted-foreground font-medium">
                      FORECAST
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">7-Day</p>
                  <p className="text-[10px] text-muted-foreground">
                    Ward-level
                  </p>
                </div>
              </div>
            </div>

            {/* Floating notification card */}
            <div className="absolute -right-4 -bottom-6 md:-right-8 md:-bottom-8 rounded-xl border border-border bg-card shadow-lg p-3 max-w-[200px] animate-fade-in animation-delay-500">
              <div className="flex items-start gap-2">
                <div className="w-1.5 rounded-full h-8 bg-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-medium text-foreground">
                    Frost Warning
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Lows of 3°C expected Thu
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="text-center mt-16 animate-fade-in-up animation-delay-400">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <p className="text-sm font-medium text-foreground">
              10,000+ farmers across all 10 provinces
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            Harare, Bulawayo, Manicaland, Masvingo, Midlands & more
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
