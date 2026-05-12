import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How accurate are the weather forecasts?",
    answer:
      "We combine data from multiple meteorological sources including satellite imagery and local weather stations. We achieve 85-90% accuracy for 3-day forecasts and 75-80% for 7-day forecasts — significantly higher than generic provincial forecasts.",
  },
  {
    question: "Can I receive alerts without internet?",
    answer:
      "Yes. SMS alerts work on any basic phone without internet. For smartphone users, our app caches data for offline access. WhatsApp alerts require a connection.",
  },
  {
    question: "Which languages are supported?",
    answer:
      "English, Shona, and Ndebele for all alerts and advisories. You can switch languages anytime in settings.",
  },
  {
    question: "How do I pay?",
    answer:
      "We accept EcoCash, OneMoney, bank transfers, and Visa/Mastercard. All prices are in USD. The Basic plan is free forever — no card required.",
  },
  {
    question: "Can I track multiple farm locations?",
    answer:
      "The Basic plan supports 1 location. Farmer Pro supports up to 5, and Commercial plans offer unlimited locations. Each gets its own localized forecast.",
  },
  {
    question: "How quickly do alerts arrive?",
    answer:
      "Critical alerts (frost, heavy rain, heatwave) are sent immediately when detected. SMS arrives within 1-2 minutes, WhatsApp within seconds, and push notifications are instant.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-h2 text-foreground mb-4">
              Frequently asked questions
            </h2>
            <p className="text-body">
              Can't find what you're looking for?{" "}
              <a href="mailto:support@farmcast.co.zw" className="text-primary hover:underline">
                Reach out to support
              </a>
              .
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-border"
              >
                <AccordionTrigger className="text-left text-foreground hover:no-underline py-5 text-[15px]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
