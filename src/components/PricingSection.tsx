import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "For smallholder farmers getting started",
    features: [
      "7-day weather forecast",
      "5 SMS alerts per month",
      "1 farm location",
      "Basic crop & livestock tracking",
      "Shona & English support",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Farmer Pro",
    price: "$5",
    period: "/mo",
    description: "Full coverage for serious farmers",
    features: [
      "14-day forecast with hourly detail",
      "Unlimited SMS & WhatsApp alerts",
      "Up to 5 farm locations",
      "Crop & livestock advisories",
      "Vaccination & health reminders",
      "Historical weather data",
      "Priority support",
    ],
    popular: true,
    cta: "Start Free Trial",
  },
  {
    name: "Commercial",
    price: "$25",
    period: "/mo",
    description: "For commercial farms and agri-businesses",
    features: [
      "Everything in Farmer Pro",
      "Unlimited farm locations",
      "API access",
      "Custom alert thresholds",
      "Yield & herd analytics",
      "Dedicated account manager",
    ],
    popular: false,
    cta: "Contact Sales",
  },
];

const PricingSection = () => {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[hsl(38_40%_96%)]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-h2 text-foreground mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-body max-w-lg mx-auto">
            Start free. Upgrade when you need more. Payable via EcoCash, bank
            transfer, or card.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border p-6 flex flex-col transition-shadow duration-200 ${
                plan.popular
                  ? "border-primary bg-white ring-1 ring-primary/10 shadow-md"
                  : "border-border bg-white shadow-sm hover:shadow-md"
              }`}
            >
              {/* Popular indicator — subtle */}
              {plan.popular && (
                <span className="text-xs font-medium text-primary mb-4">
                  Most popular
                </span>
              )}

              <h3 className="font-semibold text-foreground text-lg">
                {plan.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-3xl font-semibold text-foreground tracking-tight">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full rounded-lg"
                variant={plan.popular ? "default" : "outline"}
                onClick={() => navigate("/register")}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Enterprise note */}
        <p className="text-center text-sm text-muted-foreground mt-10">
          Need a custom solution for NGOs or government programs?{" "}
          <a href="#" className="text-primary hover:underline">
            Contact us
          </a>
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
