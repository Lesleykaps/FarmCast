import {
  CloudSun,
  Sprout,
  AlertTriangle,
  MessageSquare,
  MapPin,
  Thermometer,
  Droplets,
  Snowflake,
  Bell,
  Smartphone,
  CheckCircle2,
  Bird,
  Syringe,
  Heart,
  Layers,
} from "lucide-react";

const features = [
  {
    icon: CloudSun,
    title: "Ward-Level Forecasts",
    description:
      "7-day weather forecasts localized to your exact district — not provincial averages. Temperature, rainfall probability, humidity, and wind at a glance.",
  },
  {
    icon: Sprout,
    title: "Crop-Specific Advisories",
    description:
      "AI-driven recommendations that adapt to your crop's growth stage and current weather. Know exactly when to irrigate, fertilize, or spray.",
  },
  {
    icon: Bird,
    title: "Livestock Health & Care",
    description:
      "Vaccination schedules, disease alerts, feeding guides, and weather-smart care tips for cattle, goats, poultry, and more — all tailored to Zimbabwe's climate.",
  },
  {
    icon: AlertTriangle,
    title: "Early Warning Alerts",
    description:
      "Get notified 48 hours before frost, drought, heavy rain, or heatwaves hit your area. Enough lead time to protect your crops and livestock.",
  },
  {
    icon: MessageSquare,
    title: "Multi-Channel Delivery",
    description:
      "Receive alerts however works best for you — SMS on any basic phone, WhatsApp for smartphone users, or in-app push notifications.",
  },
];

/* ── Mini-UI visuals for each feature ── */

const ForecastVisual = () => (
  <div className="animate-float rounded-xl border border-border bg-card shadow-md p-4 max-w-[280px] mx-auto">
    {/* Location header */}
    <div className="flex items-center gap-1.5 mb-3">
      <MapPin className="w-3.5 h-3.5 text-primary" />
      <span className="text-xs font-medium text-foreground">
        Mazowe, Mashonaland Central
      </span>
    </div>
    {/* Current temp */}
    <div className="flex items-center gap-3 mb-4">
      <div className="flex items-center gap-1.5">
        <Thermometer className="w-5 h-5 text-amber-500" />
        <span className="text-2xl font-semibold text-foreground">28°C</span>
      </div>
      <div className="text-[10px] text-muted-foreground leading-tight">
        <p>Partly cloudy</p>
        <p>Humidity 65%</p>
      </div>
    </div>
    {/* 3-day mini forecast */}
    <div className="grid grid-cols-3 gap-2">
      {[
        { day: "Mon", temp: "27°", rain: "10%", icon: CloudSun },
        { day: "Tue", temp: "25°", rain: "72%", icon: Droplets },
        { day: "Wed", temp: "24°", rain: "85%", icon: Droplets },
      ].map((d) => (
        <div
          key={d.day}
          className="rounded-lg bg-muted/60 p-2 text-center"
        >
          <p className="text-[10px] font-medium text-muted-foreground mb-1">
            {d.day}
          </p>
          <d.icon
            className={`w-4 h-4 mx-auto mb-1 ${d.rain === "10%" ? "text-amber-400" : "text-blue-400"}`}
          />
          <p className="text-xs font-semibold text-foreground">{d.temp}</p>
          <p className="text-[10px] text-muted-foreground">{d.rain}</p>
        </div>
      ))}
    </div>
  </div>
);

const AdvisoryVisual = () => (
  <div className="animate-float-slow max-w-[280px] mx-auto space-y-3">
    {/* Crop stage card */}
    <div className="rounded-xl border border-border bg-card shadow-md p-4">
      <div className="flex items-center gap-2 mb-2">
        <Sprout className="w-4 h-4 text-primary" />
        <span className="text-xs font-medium text-foreground">
          Maize — Week 8
        </span>
      </div>
      <div className="mb-2">
        <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
          <span>Flowering</span>
          <span>65%</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full w-[65%]" />
        </div>
      </div>
      <p className="text-[10px] text-muted-foreground">
        Critical pollination window
      </p>
    </div>
    {/* Recommendation chips */}
    <div className="rounded-lg border border-primary/20 bg-[hsl(142_40%_96%)] p-3 flex items-start gap-2 shadow-sm">
      <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-[11px] font-medium text-foreground">
          Irrigate now
        </p>
        <p className="text-[10px] text-muted-foreground">
          0% rain forecast this week
        </p>
      </div>
    </div>
    <div className="rounded-lg border border-border bg-card p-3 flex items-start gap-2 shadow-sm -mt-1 ml-2 opacity-80">
      <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-[11px] font-medium text-foreground">
          Apply fertilizer
        </p>
        <p className="text-[10px] text-muted-foreground">
          Growth stage optimal
        </p>
      </div>
    </div>
  </div>
);

const LivestockVisual = () => (
  <div className="animate-float-delayed max-w-[280px] mx-auto space-y-3">
    {/* Livestock health card */}
    <div className="rounded-xl border border-border bg-card shadow-md p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bird className="w-4 h-4 text-amber-600" />
          <span className="text-xs font-medium text-foreground">
            Cattle — 12 head
          </span>
        </div>
        <span className="text-[9px] font-medium bg-primary/10 text-primary px-1.5 py-0.5 rounded">
          Healthy
        </span>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-[11px]">
          <Syringe className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
          <span className="text-foreground">FMD vaccine due in 2 weeks</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <Heart className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
          <span className="text-foreground">Tick dipping: every 14 days</span>
        </div>
      </div>
    </div>
    {/* Weather care tip */}
    <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 flex items-start gap-2 shadow-sm">
      <Thermometer className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-[11px] font-medium text-foreground">
          Heat advisory
        </p>
        <p className="text-[10px] text-muted-foreground">
          35°C forecast — provide shade and extra water
        </p>
      </div>
    </div>
    {/* Feeding guide chip */}
    <div className="rounded-lg border border-border bg-card p-3 flex items-start gap-2 shadow-sm ml-2 opacity-80">
      <Layers className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-[11px] font-medium text-foreground">
          Dry season feed plan
        </p>
        <p className="text-[10px] text-muted-foreground">
          Supplement with hay & mineral licks
        </p>
      </div>
    </div>
  </div>
);

const AlertsVisual = () => (
  <div className="animate-float max-w-[280px] mx-auto relative">
    {/* Badge */}
    <div className="absolute -top-2 -right-1 z-20 rounded-full bg-primary text-primary-foreground text-[9px] font-bold px-2 py-0.5 shadow-sm">
      48hrs ahead
    </div>
    {/* Background card (peeking out) */}
    <div className="rounded-xl border border-border bg-card shadow-sm p-3 pl-4 ml-3 mt-3 opacity-60">
      <div className="flex items-start gap-2">
        <div className="w-1 rounded-full h-8 bg-blue-400 flex-shrink-0" />
        <div>
          <p className="text-[11px] font-medium text-foreground">
            Heavy Rain
          </p>
          <p className="text-[10px] text-muted-foreground">
            85% chance Saturday
          </p>
        </div>
      </div>
    </div>
    {/* Foreground card */}
    <div className="rounded-xl border border-border bg-card shadow-lg p-4 -mt-6 relative z-10">
      <div className="flex items-start gap-3">
        <div className="w-1.5 rounded-full h-12 bg-amber-400 flex-shrink-0" />
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <Snowflake className="w-3.5 h-3.5 text-amber-500" />
            <p className="text-xs font-medium text-foreground">
              Frost Warning
            </p>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Lows of 3°C expected Thursday night. Protect crops and shelter livestock.
          </p>
        </div>
      </div>
    </div>
    {/* Third card peeking */}
    <div className="rounded-xl border border-border bg-card shadow-sm p-3 pl-4 ml-1.5 -mt-2 opacity-40">
      <div className="flex items-start gap-2">
        <div className="w-1 rounded-full h-6 bg-primary flex-shrink-0" />
        <div>
          <p className="text-[11px] font-medium text-foreground">
            Wind Advisory
          </p>
        </div>
      </div>
    </div>
  </div>
);

const ChannelsVisual = () => (
  <div className="animate-float-slow max-w-[260px] mx-auto">
    <div className="space-y-3">
      {/* SMS */}
      <div className="rounded-xl border border-border bg-card shadow-md p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
          <Smartphone className="w-5 h-5 text-blue-500" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-medium text-foreground">SMS</p>
          <p className="text-[10px] text-muted-foreground">
            Works on any phone
          </p>
        </div>
        <div className="w-2 h-2 rounded-full bg-primary" />
      </div>
      {/* WhatsApp */}
      <div className="rounded-xl border border-border bg-card shadow-md p-4 flex items-center gap-3 ml-4">
        <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
          <MessageSquare className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-medium text-foreground">WhatsApp</p>
          <p className="text-[10px] text-muted-foreground">
            Rich media alerts
          </p>
        </div>
        <div className="w-2 h-2 rounded-full bg-primary" />
      </div>
      {/* Push */}
      <div className="rounded-xl border border-border bg-card shadow-md p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
          <Bell className="w-5 h-5 text-amber-500" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-medium text-foreground">Push</p>
          <p className="text-[10px] text-muted-foreground">
            Instant in-app alerts
          </p>
        </div>
        <div className="w-2 h-2 rounded-full bg-primary" />
      </div>
    </div>
    {/* Label */}
    <p className="text-center text-[10px] text-muted-foreground mt-3 font-medium">
      Your choice &middot; Switch anytime
    </p>
  </div>
);

const featureVisuals = [
  ForecastVisual,
  AdvisoryVisual,
  LivestockVisual,
  AlertsVisual,
  ChannelsVisual,
];

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-h2 text-foreground mb-4">
            Everything you need to farm{" "}
            <span className="text-primary">smarter</span>
          </h2>
          <p className="text-body">
            Whether you grow crops, raise livestock, or do both — five core
            tools that work together to protect your farm through data-driven
            decision making.
          </p>
        </div>

        {/* Alternating feature rows */}
        <div className="space-y-16 md:space-y-24">
          {features.map((feature, index) => {
            const isReversed = index % 2 === 1;
            const Icon = feature.icon;
            const Visual = featureVisuals[index];

            return (
              <div
                key={feature.title}
                className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
              >
                {/* Text */}
                <div className={isReversed ? "md:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground tracking-tight mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Visual illustration */}
                <div
                  className={`p-6 md:p-8 flex items-center justify-center ${
                    isReversed ? "md:order-1" : ""
                  }`}
                >
                  <Visual />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
