import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, MapPin } from "lucide-react";

const Testimonials = () => {
    const testimonials = [
        {
            name: "Tendai Moyo",
            location: "Mazowe, Mashonaland Central",
            crop: "Maize & Tobacco Farmer",
            quote:
                "FarmCast warned me about frost 2 days before it hit. I covered my seedlings and saved my entire tobacco nursery while my neighbors lost everything.",
            rating: 5,
            initials: "TM",
            color: "bg-primary",
        },
        {
            name: "Grace Ncube",
            location: "Gwanda, Matabeleland South",
            crop: "Cotton Farmer",
            quote:
                "The SMS alerts in Ndebele make it so easy to understand. Even my grandmother can now plan her small garden based on the weather updates.",
            rating: 5,
            initials: "GN",
            color: "bg-chart-2",
        },
        {
            name: "Tatenda Chigumira",
            location: "Mutare, Manicaland",
            crop: "Commercial Farmer",
            quote:
                "The crop-specific advisories have increased my yield by 30%. Knowing exactly when to spray and irrigate based on weather has been a game-changer.",
            rating: 5,
            initials: "TC",
            color: "bg-chart-4",
        },
        {
            name: "Rudo Mahachi",
            location: "Chegutu, Mashonaland West",
            crop: "Horticulture Farmer",
            quote:
                "The 7-day forecast is incredibly accurate. I now plan my irrigation schedule perfectly, saving water and getting better vegetable yields.",
            rating: 5,
            initials: "RM",
            color: "bg-chart-1",
        },
        {
            name: "Simba Dube",
            location: "Hwange, Matabeleland North",
            crop: "Livestock & Crop Farmer",
            quote:
                "Having both livestock and crop advisories in one app is perfect. The weather alerts help me protect both my cattle and my maize fields.",
            rating: 5,
            initials: "SD",
            color: "bg-chart-3",
        },
        {
            name: "Nyasha Moyo",
            location: "Bindura, Mashonaland Central",
            crop: "Tobacco Farmer",
            quote:
                "Using FarmCast's insights, I've optimized my curing schedule based on humidity forecasts. My tobacco quality has improved significantly.",
            rating: 5,
            initials: "NM",
            color: "bg-primary",
        },
    ];

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <Badge variant="outline" className="mb-4">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        Real Stories from the Field
                    </Badge>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Farmers Across Zimbabwe Trust FarmCast
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Hear from farmers who are reducing crop losses and increasing yields with real-time weather insights and smart farming recommendations.
                    </p>
                </div>

                {/* Testimonial Cards - 3x2 Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <Card
                            key={index}
                            className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30"
                        >
                            <CardContent className="p-6">
                                {/* Header with Avatar and Info */}
                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center flex-shrink-0`}>
                                        <span className="text-primary-foreground font-semibold text-sm">
                                            {testimonial.initials}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-foreground truncate">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-sm text-muted-foreground truncate">
                                            {testimonial.crop}
                                        </p>
                                    </div>
                                </div>

                                {/* Quote */}
                                <div className="relative mb-4">
                                    <Quote className="absolute -top-1 -left-1 w-6 h-6 text-primary/20" />
                                    <p className="text-foreground/90 pl-6 leading-relaxed text-sm">
                                        {testimonial.quote}
                                    </p>
                                </div>

                                {/* Footer with Rating and Location */}
                                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                                    <div className="flex gap-0.5">
                                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-4 h-4 text-chart-4 fill-current"
                                            />
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <MapPin className="w-3 h-3" />
                                        <span className="truncate max-w-[120px]">{testimonial.location.split(',')[0]}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
