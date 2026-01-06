import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      period: "",
      description: "For smallholder farmers getting started",
      features: [
        "7-day weather forecast",
        "Basic SMS alerts (5/month)",
        "1 farm location",
        "Shona & English support",
        "Community forum access",
      ],
      popular: false,
      cta: "Get Started Free",
    },
    {
      name: "Farmer Pro",
      price: "$5",
      period: "/month",
      description: "For serious farmers wanting full coverage",
      features: [
        "14-day forecast with hourly detail",
        "Unlimited SMS & WhatsApp alerts",
        "Up to 5 farm locations",
        "Crop-specific advisories",
        "Historical weather data",
        "Priority support",
      ],
      popular: true,
      cta: "Start 14-Day Trial",
    },
    {
      name: "Commercial",
      price: "$25",
      period: "/month",
      description: "For commercial farms and agri-businesses",
      features: [
        "Everything in Farmer Pro",
        "Unlimited farm locations",
        "API access for integration",
        "Custom alert thresholds",
        "Yield correlation analytics",
        "Dedicated account manager",
      ],
      popular: false,
      cta: "Contact Sales",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            Simple Pricing
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Plans for Every Farm Size
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Start free with essential features. Upgrade as your needs grow.
            All prices in USD, payable via EcoCash, bank transfer, or card.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${
                plan.popular
                  ? "border-2 border-primary shadow-lg scale-105"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="gap-1">
                    <Star className="w-3 h-3" />
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-xl text-foreground">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full mt-6"
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enterprise Note */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Need a custom solution for NGOs or government programs?{" "}
            <a href="#" className="text-primary font-medium hover:underline">
              Contact us for enterprise pricing
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
