// AI-powered crop recommendation engine
// Generates dynamic guidance based on weather, location, and crop data

import {
    CROP_GUIDE_DATABASE,
    getCurrentStage,
    estimateGrowthWeek,
    getCurrentSeason,
    GrowthStage,
    CropPest,
    CropDisease,
    CropGuideEntry
} from "@/data/cropGuideData";
import { WeatherData } from "@/services/weatherApi";

export interface CropAlert {
    type: "danger" | "warning" | "info" | "success";
    title: string;
    message: string;
    icon: "pest" | "disease" | "water" | "temperature" | "general";
}

export interface CropRecommendation {
    category: "irrigation" | "fertilization" | "pest" | "disease" | "general" | "harvest";
    priority: "high" | "medium" | "low";
    title: string;
    description: string;
    timing?: string;
}

export interface WeatherAnalysis {
    isOptimal: boolean;
    temperatureStatus: "optimal" | "too_hot" | "too_cold";
    rainfallStatus: "optimal" | "too_wet" | "too_dry";
    humidityStatus: "optimal" | "too_humid" | "too_dry";
    concerns: string[];
    opportunities: string[];
}

export interface CropGuidance {
    cropId: string;
    cropName: string;
    currentWeek: number;
    totalWeeks: number;
    currentStage: {
        name: string;
        weekInStage: number;
        totalWeeksInStage: number;
        description: string;
        progress: number; // 0-100
    };
    weatherAnalysis: WeatherAnalysis;
    alerts: CropAlert[];
    recommendations: CropRecommendation[];
    weeklyChecklist: string[];
    harvestEstimate: string;
    nextStage: {
        name: string;
        weeksUntil: number;
    } | null;
}

// Main function to generate crop guidance
export function generateCropGuidance(
    cropId: string,
    weather: WeatherData | null,
    province?: string
): CropGuidance | null {
    const crop = CROP_GUIDE_DATABASE[cropId];
    if (!crop) return null;

    const currentWeek = estimateGrowthWeek(cropId);
    const stage = getCurrentStage(cropId, currentWeek);
    if (!stage) return null;

    const weatherAnalysis = analyzeWeather(weather, stage);
    const alerts = generateAlerts(crop, stage, weather, weatherAnalysis);
    const recommendations = generateRecommendations(crop, stage, weather, weatherAnalysis, currentWeek);
    const weeklyChecklist = generateChecklist(stage, weatherAnalysis, currentWeek);
    const harvestEstimate = estimateHarvest(crop, currentWeek);
    const nextStage = getNextStage(crop, currentWeek);

    const weekInStage = currentWeek - stage.weekStart + 1;
    const totalWeeksInStage = stage.weekEnd - stage.weekStart + 1;

    return {
        cropId,
        cropName: crop.name,
        currentWeek,
        totalWeeks: crop.totalGrowthWeeks,
        currentStage: {
            name: stage.name,
            weekInStage,
            totalWeeksInStage,
            description: stage.description,
            progress: Math.round((weekInStage / totalWeeksInStage) * 100)
        },
        weatherAnalysis,
        alerts,
        recommendations,
        weeklyChecklist,
        harvestEstimate,
        nextStage
    };
}

function analyzeWeather(weather: WeatherData | null, stage: GrowthStage): WeatherAnalysis {
    if (!weather) {
        return {
            isOptimal: true,
            temperatureStatus: "optimal",
            rainfallStatus: "optimal",
            humidityStatus: "optimal",
            concerns: ["Weather data unavailable - using general guidance"],
            opportunities: []
        };
    }

    const temp = weather.current.temperature;
    const humidity = weather.current.humidity;
    const weeklyRain = weather.daily.slice(0, 7).reduce((sum, d) => sum + d.precipitationSum, 0);

    const concerns: string[] = [];
    const opportunities: string[] = [];

    // Temperature analysis
    let temperatureStatus: "optimal" | "too_hot" | "too_cold" = "optimal";
    if (temp < stage.optimalTemp.min) {
        temperatureStatus = "too_cold";
        concerns.push(`Current temperature (${temp}°C) is below optimal (${stage.optimalTemp.min}-${stage.optimalTemp.max}°C)`);
    } else if (temp > stage.optimalTemp.max) {
        temperatureStatus = "too_hot";
        concerns.push(`Current temperature (${temp}°C) exceeds optimal range`);
    } else {
        opportunities.push("Temperature is ideal for current growth stage");
    }

    // Rainfall analysis
    let rainfallStatus: "optimal" | "too_wet" | "too_dry" = "optimal";
    if (weeklyRain < stage.optimalRainfall.min) {
        rainfallStatus = "too_dry";
        concerns.push(`Expected rainfall (${weeklyRain.toFixed(0)}mm) is below crop needs`);
    } else if (weeklyRain > stage.optimalRainfall.max) {
        rainfallStatus = "too_wet";
        concerns.push(`High rainfall expected - watch for waterlogging and disease`);
    } else {
        opportunities.push("Rainfall pattern matches crop requirements");
    }

    // Humidity analysis
    let humidityStatus: "optimal" | "too_humid" | "too_dry" = "optimal";
    if (humidity < stage.optimalHumidity.min) {
        humidityStatus = "too_dry";
    } else if (humidity > stage.optimalHumidity.max) {
        humidityStatus = "too_humid";
        concerns.push(`High humidity (${humidity}%) increases disease and pest pressure`);
    }

    const isOptimal = temperatureStatus === "optimal" &&
        rainfallStatus === "optimal" &&
        humidityStatus === "optimal";

    if (isOptimal) {
        opportunities.push("Current conditions are optimal for your crop!");
    }

    return {
        isOptimal,
        temperatureStatus,
        rainfallStatus,
        humidityStatus,
        concerns,
        opportunities
    };
}

function generateAlerts(
    crop: CropGuideEntry,
    stage: GrowthStage,
    weather: WeatherData | null,
    analysis: WeatherAnalysis
): CropAlert[] {
    const alerts: CropAlert[] = [];

    if (!weather) return alerts;

    // Check pest risks
    for (const pest of crop.pests) {
        const isHighRisk = checkPestRisk(pest, weather);
        if (isHighRisk) {
            alerts.push({
                type: "warning",
                title: `${pest.name} Risk`,
                message: `Current conditions favor ${pest.name}. ${pest.symptoms}`,
                icon: "pest"
            });
        }
    }

    // Check disease risks
    for (const disease of crop.diseases) {
        const isHighRisk = checkDiseaseRisk(disease, weather);
        if (isHighRisk) {
            alerts.push({
                type: "danger",
                title: `${disease.name} Alert`,
                message: `High risk conditions detected. ${disease.symptoms}`,
                icon: "disease"
            });
        }
    }

    // Temperature alerts
    if (analysis.temperatureStatus === "too_hot" && weather.current.temperature > 35) {
        alerts.push({
            type: "danger",
            title: "Heat Stress Warning",
            message: `Extreme heat (${weather.current.temperature}°C) can cause permanent damage. Consider shade or extra irrigation.`,
            icon: "temperature"
        });
    } else if (analysis.temperatureStatus === "too_cold" && weather.current.temperature < 10) {
        alerts.push({
            type: "warning",
            title: "Cold Stress Warning",
            message: `Low temperatures may slow growth. Consider protective measures.`,
            icon: "temperature"
        });
    }

    // Waterlogging alert
    const next3DaysRain = weather.daily.slice(0, 3).reduce((sum, d) => sum + d.precipitationSum, 0);
    if (next3DaysRain > 80) {
        alerts.push({
            type: "warning",
            title: "Heavy Rain Expected",
            message: `${next3DaysRain.toFixed(0)}mm expected in 3 days. Ensure drainage and avoid field work.`,
            icon: "water"
        });
    }

    // Add success alert if conditions are optimal
    if (analysis.isOptimal && alerts.length === 0) {
        alerts.push({
            type: "success",
            title: "Optimal Growing Conditions",
            message: "Weather conditions are favorable for your crop. Great time for field activities!",
            icon: "general"
        });
    }

    return alerts;
}

function checkPestRisk(pest: CropPest, weather: WeatherData): boolean {
    const conditions = pest.riskConditions;
    let riskScore = 0;

    if (conditions.highHumidity && weather.current.humidity > 75) riskScore++;
    if (conditions.highTemp && weather.current.temperature > 30) riskScore++;
    if (conditions.lowTemp && weather.current.temperature < 15) riskScore++;
    if (conditions.wetConditions && weather.current.precipitation > 0) riskScore++;

    return riskScore >= 1;
}

function checkDiseaseRisk(disease: CropDisease, weather: WeatherData): boolean {
    const conditions = disease.riskConditions;
    let riskScore = 0;

    if (conditions.highHumidity && weather.current.humidity > 80) riskScore++;
    if (conditions.prolongedWet) {
        const rainyDays = weather.daily.filter(d => d.precipitationProbability > 60).length;
        if (rainyDays >= 3) riskScore++;
    }
    if (conditions.tempRange) {
        const temp = weather.current.temperature;
        if (temp >= conditions.tempRange.min && temp <= conditions.tempRange.max) riskScore++;
    }

    return riskScore >= 2;
}

function generateRecommendations(
    crop: CropGuideEntry,
    stage: GrowthStage,
    weather: WeatherData | null,
    analysis: WeatherAnalysis,
    currentWeek: number
): CropRecommendation[] {
    const recommendations: CropRecommendation[] = [];

    // Irrigation recommendation
    const irrigationRec = getIrrigationRecommendation(crop, stage, weather, analysis);
    if (irrigationRec) recommendations.push(irrigationRec);

    // Fertilization recommendation
    const fertRec = getFertilizationRecommendation(crop, currentWeek);
    if (fertRec) recommendations.push(fertRec);

    // Pest prevention
    if (weather && weather.current.humidity > 70) {
        recommendations.push({
            category: "pest",
            priority: "medium",
            title: "Pest Scouting Required",
            description: "High humidity increases pest activity. Scout fields every 2-3 days, especially early morning.",
            timing: "This week"
        });
    }

    // Disease prevention
    if (analysis.humidityStatus === "too_humid") {
        recommendations.push({
            category: "disease",
            priority: "high",
            title: "Disease Prevention",
            description: `Consider preventive fungicide spray. Focus on ${crop.diseases[0]?.name || 'leaf diseases'}.`,
            timing: "Within 3 days"
        });
    }

    // General stage-specific activities
    stage.keyActivities.slice(0, 2).forEach(activity => {
        recommendations.push({
            category: "general",
            priority: "medium",
            title: activity,
            description: `Important activity for ${stage.name} stage.`,
            timing: "This week"
        });
    });

    // Harvest preparation if near end
    if (currentWeek >= crop.totalGrowthWeeks - 2) {
        recommendations.push({
            category: "harvest",
            priority: "high",
            title: "Prepare for Harvest",
            description: `Monitor: ${crop.harvestIndicators.slice(0, 2).join(", ")}`,
            timing: "Coming weeks"
        });
    }

    return recommendations.slice(0, 6); // Limit to 6 recommendations
}

function getIrrigationRecommendation(
    crop: CropGuideEntry,
    stage: GrowthStage,
    weather: WeatherData | null,
    analysis: WeatherAnalysis
): CropRecommendation | null {
    // Find irrigation schedule for current stage
    const stageIrrigation = crop.irrigation.find(i =>
        stage.name.toLowerCase().includes(i.stage.toLowerCase()) ||
        i.stage.toLowerCase().includes(stage.name.toLowerCase().split(' ')[0])
    ) || crop.irrigation[0];

    if (!stageIrrigation) return null;

    let description = `${stageIrrigation.frequency}, applying ${stageIrrigation.amount}`;
    let priority: "high" | "medium" | "low" = "medium";

    if (weather) {
        const rainExpected = weather.daily.slice(0, 3).some(d => d.precipitationProbability > 60);

        if (rainExpected && analysis.rainfallStatus === "optimal") {
            description = `Rain expected - skip irrigation for 2-3 days to avoid waterlogging.`;
            priority = "low";
        } else if (analysis.rainfallStatus === "too_dry") {
            description = `Dry conditions - increase irrigation to ${stageIrrigation.amount}. Water in early morning.`;
            priority = "high";
        } else if (analysis.temperatureStatus === "too_hot") {
            description = `Heat stress risk - irrigate in evening to reduce water loss. ${stageIrrigation.amount}`;
            priority = "high";
        }
    }

    return {
        category: "irrigation",
        priority,
        title: "Irrigation Schedule",
        description,
        timing: "Ongoing"
    };
}

function getFertilizationRecommendation(crop: CropGuideEntry, currentWeek: number): CropRecommendation | null {
    // Find applicable fertilization based on timing
    const applicableFert = crop.fertilization.find(f => {
        if (f.stage.includes("Planting") && currentWeek <= 2) return true;
        if (f.stage.includes("2 weeks") && currentWeek >= 2 && currentWeek <= 4) return true;
        if (f.stage.includes("3-4 weeks") && currentWeek >= 3 && currentWeek <= 5) return true;
        if (f.stage.includes("4 weeks") && currentWeek >= 4 && currentWeek <= 5) return true;
        if (f.stage.includes("6-8 weeks") && currentWeek >= 6 && currentWeek <= 9) return true;
        if (f.stage.includes("Flower") && currentWeek >= 8) return true;
        return false;
    });

    if (!applicableFert) return null;

    return {
        category: "fertilization",
        priority: "high",
        title: "Fertilizer Application Due",
        description: `Apply ${applicableFert.type}: ${applicableFert.application}`,
        timing: "This week"
    };
}

function generateChecklist(stage: GrowthStage, analysis: WeatherAnalysis, week: number): string[] {
    const checklist = [...stage.keyActivities];

    // Add weather-specific items
    if (analysis.rainfallStatus === "too_dry") {
        checklist.unshift("Check soil moisture levels");
    }
    if (analysis.humidityStatus === "too_humid") {
        checklist.unshift("Scout for disease symptoms");
    }

    // Add common issues to watch
    if (stage.commonIssues.length > 0) {
        checklist.push(`Watch for: ${stage.commonIssues[0]}`);
    }

    return checklist.slice(0, 5);
}

function estimateHarvest(crop: CropGuideEntry, currentWeek: number): string {
    const weeksRemaining = crop.totalGrowthWeeks - currentWeek;

    if (weeksRemaining <= 0) {
        return "Harvest time! Check maturity indicators.";
    } else if (weeksRemaining <= 2) {
        return `Approximately ${weeksRemaining} week${weeksRemaining > 1 ? 's' : ''} to harvest`;
    } else if (weeksRemaining <= 4) {
        return `About ${weeksRemaining} weeks remaining`;
    } else {
        const months = Math.round(weeksRemaining / 4);
        return `Approximately ${months} month${months > 1 ? 's' : ''} to harvest`;
    }
}

function getNextStage(crop: CropGuideEntry, currentWeek: number): { name: string; weeksUntil: number } | null {
    const currentStageIndex = crop.stages.findIndex(s => currentWeek >= s.weekStart && currentWeek <= s.weekEnd);

    if (currentStageIndex < 0 || currentStageIndex >= crop.stages.length - 1) {
        return null;
    }

    const nextStage = crop.stages[currentStageIndex + 1];
    const currentStage = crop.stages[currentStageIndex];
    const weeksUntil = currentStage.weekEnd - currentWeek + 1;

    return {
        name: nextStage.name,
        weeksUntil: Math.max(1, weeksUntil)
    };
}
