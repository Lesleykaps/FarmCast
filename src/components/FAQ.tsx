import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { HelpCircle } from "lucide-react";

const FAQ = () => {
    const faqs = [
        {
            question: "How accurate are the weather forecasts?",
            answer:
                "Our forecasts combine data from multiple meteorological sources including satellite imagery and local weather stations. We achieve 85-90% accuracy for 3-day forecasts and 75-80% for 7-day forecasts, which is significantly higher than generic provincial forecasts.",
        },
        {
            question: "Can I receive alerts without internet?",
            answer:
                "Yes! Our SMS alerts work on any basic phone without needing internet. For smartphone users, our Progressive Web App (PWA) caches data for offline access. WhatsApp alerts require an internet connection.",
        },
        {
            question: "Which local languages are supported?",
            answer:
                "FarmCast currently supports English, Shona, and Ndebele for all alerts and advisories. You can switch languages anytime in your settings. We're working on adding more local languages soon.",
        },
        {
            question: "How do I pay for the subscription?",
            answer:
                "We accept EcoCash, OneMoney, bank transfers, and international cards (Visa/Mastercard). All prices are in USD. The Basic plan is free forever with no credit card required.",
        },
        {
            question: "Can I track multiple farm locations?",
            answer:
                "The free Basic plan supports 1 farm location. Farmer Pro supports up to 5 locations, and Commercial plans offer unlimited locations. Each location gets its own hyper-localized forecast.",
        },
        {
            question: "How quickly will I receive alerts?",
            answer:
                "Critical alerts (frost, heavy rain, heatwave) are sent immediately when detected. SMS alerts typically arrive within 1-2 minutes, WhatsApp within seconds, and push notifications are instant.",
        },
    ];

    return (
        <section id="faq" className="py-20 bg-card">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <Badge variant="outline" className="mb-4">
                        <HelpCircle className="w-3 h-3 mr-1" />
                        FAQ
                    </Badge>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Everything you need to know about FarmCast. Can't find an answer?{" "}
                        <a href="#" className="text-primary hover:underline">
                            Contact our support team
                        </a>
                        .
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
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
