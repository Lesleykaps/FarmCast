import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "FarmCast warned me about frost 2 days before it hit. I saved my entire tobacco nursery.",
    name: "Tendai M.",
    detail: "Maize & Tobacco, Mazowe",
  },
  {
    quote:
      "The vaccination reminders saved my herd. I never miss a dipping schedule or vaccine date now — it's all on my phone.",
    name: "Kudakwashe D.",
    detail: "Cattle & Goats, Masvingo",
  },
  {
    quote:
      "I do mixed farming and FarmCast handles both. Crop advisories and livestock care tips in one place changed everything.",
    name: "Tatenda C.",
    detail: "Mixed Farmer, Mutare",
  },
  {
    quote:
      "SMS alerts in Ndebele make it easy. Even my grandmother plans her garden with the weather updates now.",
    name: "Grace N.",
    detail: "Cotton, Gwanda",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-h2 text-foreground mb-4">
            Trusted across <span className="text-primary">Zimbabwe</span>
          </h2>
          <p className="text-body">
            Farmers in every province rely on FarmCast to protect their
            livelihoods.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow duration-200 relative"
            >
              <Quote className="w-8 h-8 text-primary/15 absolute top-4 right-4" />
              <p className="text-foreground leading-relaxed mb-5 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-foreground block">
                    {t.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t.detail}
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
