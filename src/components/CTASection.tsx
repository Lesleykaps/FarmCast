import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28 bg-foreground relative overflow-hidden">
      {/* Subtle decorative gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_110%,hsl(142_76%_36%/0.15),transparent)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 text-center relative">
        <h2 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-background mb-4">
          Start protecting your farm today
        </h2>
        <p className="text-background/60 max-w-md mx-auto mb-8">
          Join thousands of Zimbabwean crop and livestock farmers already
          making smarter, weather-informed decisions.
        </p>
        <Button
          size="lg"
          className="rounded-lg text-base px-8 gap-2 shadow-lg"
          onClick={() => navigate("/register")}
        >
          Get Started Free
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </section>
  );
};

export default CTASection;
