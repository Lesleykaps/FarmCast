const steps = [
  {
    number: "01",
    title: "Sign up & set your location",
    description:
      "Create an account in under a minute. Select your province and district for localized data.",
  },
  {
    number: "02",
    title: "Add your farm",
    description:
      "Tell us what you grow or raise — crops, livestock, or both. We tailor every advisory to your farm.",
  },
  {
    number: "03",
    title: "Receive alerts",
    description:
      "Get weather forecasts, crop advisories, and livestock care tips via SMS, WhatsApp, or push.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-muted">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-h2 text-foreground mb-4">How it works</h2>
          <p className="text-body max-w-lg mx-auto">
            Get started in minutes. Receive your first alert within 24 hours.
          </p>
        </div>

        {/* Steps — horizontal on desktop, stacked on mobile */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-4 max-w-4xl mx-auto relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-6 left-[16.6%] right-[16.6%] h-px bg-border" />

          {steps.map((step) => (
            <div key={step.number} className="relative text-center px-4">
              {/* Step number */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-border bg-card shadow-sm text-sm font-semibold text-foreground mb-6 relative z-10">
                {step.number}
              </div>

              <h3 className="font-medium text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
