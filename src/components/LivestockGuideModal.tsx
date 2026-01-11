import { useState, useMemo } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Bird,
    Syringe,
    Heart,
    Lightbulb,
    ThermometerSun,
    CloudRain,
    AlertTriangle,
    CheckCircle2,
    ShieldCheck,
    AlertCircle,
    XCircle,
    Clock,
    Utensils,
    Home,
} from "lucide-react";
import { LIVESTOCK_GUIDE_DATABASE, getWeatherCondition } from "@/data/livestockGuideData";
import { WeatherData } from "@/services/weatherApi";

interface LivestockGuideModalProps {
    isOpen: boolean;
    onClose: () => void;
    livestockId: string;
    livestockName: string;
    weather: WeatherData | null;
}

const UrgencyBadge = ({ urgency }: { urgency: "low" | "medium" | "high" }) => {
    const colors = {
        high: "bg-destructive text-destructive-foreground",
        medium: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
        low: "bg-green-500/20 text-green-700 dark:text-green-400"
    };

    return (
        <Badge className={`text-xs ${colors[urgency]}`}>
            {urgency}
        </Badge>
    );
};

const CategoryIcon = ({ category }: { category: string }) => {
    switch (category) {
        case "feeding":
            return <Utensils className="w-4 h-4" />;
        case "shelter":
            return <Home className="w-4 h-4" />;
        case "hygiene":
            return <ShieldCheck className="w-4 h-4" />;
        case "breeding":
            return <Heart className="w-4 h-4" />;
        default:
            return <Lightbulb className="w-4 h-4" />;
    }
};

const LivestockGuideModal = ({ isOpen, onClose, livestockId, livestockName, weather }: LivestockGuideModalProps) => {
    const [activeTab, setActiveTab] = useState("overview");

    const livestock = useMemo(() => {
        if (!isOpen) return null;
        return LIVESTOCK_GUIDE_DATABASE[livestockId];
    }, [livestockId, isOpen]);

    const currentWeatherCondition = useMemo(() => {
        if (!weather) return null;
        return getWeatherCondition(
            weather.current.temperature,
            weather.current.humidity,
            weather.daily[0]?.precipitationProbability || 0
        );
    }, [weather]);

    const weatherAdvice = useMemo(() => {
        if (!livestock || !currentWeatherCondition) return [];
        const advice = livestock.weatherAdvice.find(w => w.condition === currentWeatherCondition);
        return advice?.advice || [];
    }, [livestock, currentWeatherCondition]);

    if (!livestock) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Livestock Guide</DialogTitle>
                    </DialogHeader>
                    <div className="text-center py-8 text-muted-foreground">
                        <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Guidance not available for this livestock yet.</p>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
                <DialogHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <DialogTitle className="flex items-center gap-2 text-xl">
                            <Bird className="w-5 h-5 text-primary" />
                            {livestock.name} Care Guide
                        </DialogTitle>
                        <Badge variant="outline" className="text-sm">
                            {livestock.category.replace("_", " ")}
                        </Badge>
                    </div>
                </DialogHeader>

                <ScrollArea className="flex-1 pr-4">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-4 mb-4">
                            <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
                            <TabsTrigger value="vaccinations" className="text-xs sm:text-sm">
                                <Syringe className="w-3 h-3 mr-1 hidden sm:inline" />
                                Vaccines
                            </TabsTrigger>
                            <TabsTrigger value="health" className="text-xs sm:text-sm">
                                <Heart className="w-3 h-3 mr-1 hidden sm:inline" />
                                Health
                            </TabsTrigger>
                            <TabsTrigger value="care" className="text-xs sm:text-sm">
                                <Lightbulb className="w-3 h-3 mr-1 hidden sm:inline" />
                                Tips
                            </TabsTrigger>
                        </TabsList>

                        {/* OVERVIEW TAB */}
                        <TabsContent value="overview" className="space-y-4 mt-0">
                            {/* Description */}
                            <Card>
                                <CardContent className="pt-4">
                                    <p className="text-muted-foreground">{livestock.description}</p>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        <span className="font-medium">Lifespan:</span> {livestock.lifespan}
                                    </p>
                                </CardContent>
                            </Card>

                            {/* Weather-based Advice */}
                            {weatherAdvice.length > 0 && (
                                <Card className="border-l-4 border-l-primary">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            {currentWeatherCondition === "hot" && <ThermometerSun className="w-4 h-4 text-orange-500" />}
                                            {currentWeatherCondition === "cold" && <ThermometerSun className="w-4 h-4 text-blue-500" />}
                                            {currentWeatherCondition === "rainy" && <CloudRain className="w-4 h-4 text-blue-500" />}
                                            {currentWeatherCondition === "dry" && <ThermometerSun className="w-4 h-4 text-yellow-500" />}
                                            Current Weather Advice
                                            <Badge variant="outline" className="ml-2 capitalize">
                                                {currentWeatherCondition}
                                            </Badge>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-2">
                                            {weatherAdvice.map((advice, index) => (
                                                <li key={index} className="flex items-start gap-2 text-sm">
                                                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-muted-foreground">{advice}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Feeding Guide Summary */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <Utensils className="w-4 h-4 text-primary" />
                                        Feeding Guide
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {livestock.feedingGuide.slice(0, 4).map((item, index) => (
                                            <div key={index} className="flex justify-between items-start text-sm border-b border-border/50 pb-2 last:border-0">
                                                <div>
                                                    <span className="font-medium text-foreground">{item.type}</span>
                                                    <p className="text-xs text-muted-foreground">{item.notes}</p>
                                                </div>
                                                <Badge variant="outline" className="text-xs flex-shrink-0 ml-2">
                                                    {item.frequency}
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Shelter Requirements */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <Home className="w-4 h-4 text-primary" />
                                        Shelter Requirements
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {livestock.shelterRequirements.map((req, index) => (
                                            <li key={index} className="flex items-center gap-2 text-sm">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                                <span className="text-muted-foreground">{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* VACCINATIONS TAB */}
                        <TabsContent value="vaccinations" className="space-y-3 mt-0">
                            {livestock.vaccinations.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground">
                                    <ShieldCheck className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                    <p>No specific vaccination schedule available.</p>
                                </div>
                            ) : (
                                livestock.vaccinations.map((vaccine, index) => (
                                    <Card key={index} className="border-l-4 border-l-blue-500">
                                        <CardContent className="py-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                                    <Syringe className="w-5 h-5 text-blue-500" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-semibold text-foreground">{vaccine.name}</h4>
                                                    <div className="flex flex-wrap gap-2 mt-1 mb-2">
                                                        <Badge variant="outline" className="text-xs">
                                                            <Clock className="w-3 h-3 mr-1" />
                                                            {vaccine.frequency}
                                                        </Badge>
                                                        <Badge variant="secondary" className="text-xs">
                                                            {vaccine.timing}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">{vaccine.notes}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </TabsContent>

                        {/* HEALTH TAB */}
                        <TabsContent value="health" className="space-y-3 mt-0">
                            <p className="text-sm text-muted-foreground mb-4">
                                Common diseases affecting {livestock.name.toLowerCase()} and how to prevent and treat them.
                            </p>
                            {livestock.diseases.map((disease, index) => (
                                <Card key={index} className={`border-l-4 ${disease.urgency === "high" ? "border-l-destructive" :
                                        disease.urgency === "medium" ? "border-l-yellow-500" : "border-l-green-500"
                                    }`}>
                                    <CardContent className="py-4">
                                        <div className="flex items-start justify-between mb-2">
                                            <h4 className="font-semibold text-foreground">{disease.name}</h4>
                                            <UrgencyBadge urgency={disease.urgency} />
                                        </div>

                                        <div className="space-y-3 text-sm">
                                            <div>
                                                <p className="font-medium text-foreground flex items-center gap-1">
                                                    <AlertTriangle className="w-3 h-3" /> Symptoms
                                                </p>
                                                <p className="text-muted-foreground">
                                                    {disease.symptoms.join(", ")}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground flex items-center gap-1">
                                                    <ShieldCheck className="w-3 h-3" /> Prevention
                                                </p>
                                                <p className="text-muted-foreground">{disease.prevention}</p>
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground flex items-center gap-1">
                                                    <Heart className="w-3 h-3" /> Treatment
                                                </p>
                                                <p className="text-muted-foreground">{disease.treatment}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </TabsContent>

                        {/* CARE TIPS TAB */}
                        <TabsContent value="care" className="space-y-3 mt-0">
                            {livestock.healthTips.map((tip, index) => (
                                <Card key={index}>
                                    <CardContent className="py-4">
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                                <CategoryIcon category={tip.category} />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h4 className="font-semibold text-foreground">{tip.title}</h4>
                                                    <Badge variant="outline" className="text-xs capitalize">
                                                        {tip.category}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{tip.description}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </TabsContent>
                    </Tabs>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

export default LivestockGuideModal;
