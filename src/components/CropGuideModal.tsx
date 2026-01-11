import { useState, useMemo } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Leaf,
    Droplets,
    Bug,
    AlertTriangle,
    CheckCircle2,
    ThermometerSun,
    CloudRain,
    Wind,
    Calendar,
    Sprout,
    TrendingUp,
    Clock,
    ShieldCheck,
    Wheat,
    Info,
    AlertCircle,
    XCircle,
} from "lucide-react";
import { generateCropGuidance, CropGuidance, CropAlert, CropRecommendation } from "@/services/cropGuideAI";
import { WeatherData } from "@/services/weatherApi";

interface CropGuideModalProps {
    isOpen: boolean;
    onClose: () => void;
    cropId: string;
    cropName: string;
    weather: WeatherData | null;
    province?: string;
}

const AlertIcon = ({ type }: { type: CropAlert["type"] }) => {
    switch (type) {
        case "danger":
            return <XCircle className="w-5 h-5 text-destructive" />;
        case "warning":
            return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
        case "success":
            return <CheckCircle2 className="w-5 h-5 text-green-500" />;
        default:
            return <Info className="w-5 h-5 text-blue-500" />;
    }
};

const CategoryIcon = ({ category }: { category: CropRecommendation["category"] }) => {
    switch (category) {
        case "irrigation":
            return <Droplets className="w-4 h-4" />;
        case "fertilization":
            return <Sprout className="w-4 h-4" />;
        case "pest":
            return <Bug className="w-4 h-4" />;
        case "disease":
            return <ShieldCheck className="w-4 h-4" />;
        case "harvest":
            return <Wheat className="w-4 h-4" />;
        default:
            return <Leaf className="w-4 h-4" />;
    }
};

const PriorityBadge = ({ priority }: { priority: CropRecommendation["priority"] }) => {
    const colors = {
        high: "bg-destructive text-destructive-foreground",
        medium: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
        low: "bg-green-500/20 text-green-700 dark:text-green-400"
    };

    return (
        <Badge className={`text-xs ${colors[priority]}`}>
            {priority}
        </Badge>
    );
};

const CropGuideModal = ({ isOpen, onClose, cropId, cropName, weather, province }: CropGuideModalProps) => {
    const [activeTab, setActiveTab] = useState("overview");

    const guidance = useMemo(() => {
        if (!isOpen) return null;
        return generateCropGuidance(cropId, weather, province);
    }, [cropId, weather, province, isOpen]);

    if (!guidance) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Crop Guide</DialogTitle>
                    </DialogHeader>
                    <div className="text-center py-8 text-muted-foreground">
                        <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Guidance not available for this crop yet.</p>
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
                            <Leaf className="w-5 h-5 text-primary" />
                            {guidance.cropName} Guide
                        </DialogTitle>
                        <Badge variant="outline" className="text-sm">
                            Week {guidance.currentWeek} of {guidance.totalWeeks}
                        </Badge>
                    </div>
                </DialogHeader>

                <ScrollArea className="flex-1 pr-4">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-4 mb-4">
                            <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
                            <TabsTrigger value="recommendations" className="text-xs sm:text-sm">Actions</TabsTrigger>
                            <TabsTrigger value="alerts" className="text-xs sm:text-sm">
                                Alerts
                                {guidance.alerts.filter(a => a.type !== "success" && a.type !== "info").length > 0 && (
                                    <span className="ml-1 w-2 h-2 bg-destructive rounded-full inline-block" />
                                )}
                            </TabsTrigger>
                            <TabsTrigger value="care" className="text-xs sm:text-sm">Care Guide</TabsTrigger>
                        </TabsList>

                        {/* OVERVIEW TAB */}
                        <TabsContent value="overview" className="space-y-4 mt-0">
                            {/* Growth Stage Progress */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <TrendingUp className="w-4 h-4 text-primary" />
                                        Current Growth Stage
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-semibold text-foreground">{guidance.currentStage.name}</span>
                                            <span className="text-sm text-muted-foreground">
                                                Week {guidance.currentStage.weekInStage} of {guidance.currentStage.totalWeeksInStage}
                                            </span>
                                        </div>
                                        <Progress value={guidance.currentStage.progress} className="h-2" />
                                    </div>
                                    <p className="text-sm text-muted-foreground">{guidance.currentStage.description}</p>
                                    {guidance.nextStage && (
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
                                            <Clock className="w-4 h-4" />
                                            <span>
                                                Next stage: <span className="font-medium text-foreground">{guidance.nextStage.name}</span> in {guidance.nextStage.weeksUntil} week{guidance.nextStage.weeksUntil > 1 ? 's' : ''}
                                            </span>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Weather Analysis */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <ThermometerSun className="w-4 h-4 text-primary" />
                                        Weather Conditions
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-3 gap-4 mb-4">
                                        <div className="text-center p-3 bg-muted/30 rounded-lg">
                                            <ThermometerSun className={`w-6 h-6 mx-auto mb-1 ${guidance.weatherAnalysis.temperatureStatus === "optimal" ? "text-green-500" :
                                                    guidance.weatherAnalysis.temperatureStatus === "too_hot" ? "text-red-500" : "text-blue-500"
                                                }`} />
                                            <p className="text-xs text-muted-foreground">Temperature</p>
                                            <p className="text-sm font-medium capitalize">
                                                {guidance.weatherAnalysis.temperatureStatus.replace("_", " ")}
                                            </p>
                                        </div>
                                        <div className="text-center p-3 bg-muted/30 rounded-lg">
                                            <CloudRain className={`w-6 h-6 mx-auto mb-1 ${guidance.weatherAnalysis.rainfallStatus === "optimal" ? "text-green-500" :
                                                    guidance.weatherAnalysis.rainfallStatus === "too_wet" ? "text-blue-500" : "text-yellow-500"
                                                }`} />
                                            <p className="text-xs text-muted-foreground">Rainfall</p>
                                            <p className="text-sm font-medium capitalize">
                                                {guidance.weatherAnalysis.rainfallStatus.replace("_", " ")}
                                            </p>
                                        </div>
                                        <div className="text-center p-3 bg-muted/30 rounded-lg">
                                            <Wind className={`w-6 h-6 mx-auto mb-1 ${guidance.weatherAnalysis.humidityStatus === "optimal" ? "text-green-500" : "text-yellow-500"
                                                }`} />
                                            <p className="text-xs text-muted-foreground">Humidity</p>
                                            <p className="text-sm font-medium capitalize">
                                                {guidance.weatherAnalysis.humidityStatus.replace("_", " ")}
                                            </p>
                                        </div>
                                    </div>

                                    {guidance.weatherAnalysis.opportunities.length > 0 && (
                                        <div className="space-y-2">
                                            {guidance.weatherAnalysis.opportunities.map((opp, i) => (
                                                <div key={i} className="flex items-start gap-2 text-sm">
                                                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-muted-foreground">{opp}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {guidance.weatherAnalysis.concerns.length > 0 && (
                                        <div className="space-y-2 mt-3">
                                            {guidance.weatherAnalysis.concerns.map((concern, i) => (
                                                <div key={i} className="flex items-start gap-2 text-sm">
                                                    <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-muted-foreground">{concern}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Harvest Estimate */}
                            <Card>
                                <CardContent className="py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Harvest Estimate</p>
                                            <p className="font-semibold text-foreground">{guidance.harvestEstimate}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* RECOMMENDATIONS TAB */}
                        <TabsContent value="recommendations" className="space-y-3 mt-0">
                            {guidance.recommendations.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground">
                                    <CheckCircle2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                    <p>No urgent recommendations at this time.</p>
                                </div>
                            ) : (
                                guidance.recommendations.map((rec, index) => (
                                    <Card key={index} className="border-l-4 border-l-primary">
                                        <CardContent className="py-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                                    <CategoryIcon category={rec.category} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                        <h4 className="font-semibold text-foreground">{rec.title}</h4>
                                                        <PriorityBadge priority={rec.priority} />
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">{rec.description}</p>
                                                    {rec.timing && (
                                                        <p className="text-xs text-primary mt-2 flex items-center gap-1">
                                                            <Clock className="w-3 h-3" />
                                                            {rec.timing}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </TabsContent>

                        {/* ALERTS TAB */}
                        <TabsContent value="alerts" className="space-y-3 mt-0">
                            {guidance.alerts.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground">
                                    <ShieldCheck className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                    <p>No active alerts for your crop.</p>
                                </div>
                            ) : (
                                guidance.alerts.map((alert, index) => (
                                    <Card key={index} className={`border-l-4 ${alert.type === "danger" ? "border-l-destructive" :
                                            alert.type === "warning" ? "border-l-yellow-500" :
                                                alert.type === "success" ? "border-l-green-500" : "border-l-blue-500"
                                        }`}>
                                        <CardContent className="py-4">
                                            <div className="flex items-start gap-3">
                                                <AlertIcon type={alert.type} />
                                                <div>
                                                    <h4 className="font-semibold text-foreground">{alert.title}</h4>
                                                    <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </TabsContent>

                        {/* CARE GUIDE TAB */}
                        <TabsContent value="care" className="space-y-4 mt-0">
                            {/* Weekly Checklist */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-primary" />
                                        Weekly Checklist
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {guidance.weeklyChecklist.map((item, index) => (
                                            <li key={index} className="flex items-center gap-2 text-sm">
                                                <div className="w-5 h-5 rounded border border-primary/30 flex items-center justify-center flex-shrink-0">
                                                    <span className="text-xs text-muted-foreground">{index + 1}</span>
                                                </div>
                                                <span className="text-muted-foreground">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Stage-Specific Tips */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <Sprout className="w-4 h-4 text-primary" />
                                        {guidance.currentStage.name} Stage Tips
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground mb-4">
                                        {guidance.currentStage.description}
                                    </p>
                                    <div className="bg-primary/5 rounded-lg p-4">
                                        <h5 className="font-medium text-sm text-foreground mb-2">Key Focus Areas:</h5>
                                        <ul className="text-sm text-muted-foreground space-y-1">
                                            {guidance.weeklyChecklist.slice(0, 3).map((item, i) => (
                                                <li key={i}>• {item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

export default CropGuideModal;
