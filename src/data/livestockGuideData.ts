// Comprehensive livestock database for Zimbabwe agriculture
// Contains health tips, vaccination schedules, common diseases, and care requirements

export interface VaccinationSchedule {
    name: string;
    frequency: string;
    timing: string;
    notes: string;
}

export interface LivestockDisease {
    name: string;
    symptoms: string[];
    prevention: string;
    treatment: string;
    urgency: "low" | "medium" | "high";
}

export interface HealthTip {
    title: string;
    description: string;
    category: "feeding" | "shelter" | "hygiene" | "breeding" | "general";
}

export interface WeatherAdvice {
    condition: "hot" | "cold" | "rainy" | "dry";
    advice: string[];
}

export interface LivestockGuideEntry {
    id: string;
    name: string;
    category: "cattle" | "poultry" | "small_stock" | "equine" | "other";
    description: string;
    lifespan: string;
    vaccinations: VaccinationSchedule[];
    diseases: LivestockDisease[];
    healthTips: HealthTip[];
    weatherAdvice: WeatherAdvice[];
    feedingGuide: {
        type: string;
        frequency: string;
        notes: string;
    }[];
    shelterRequirements: string[];
}

export const LIVESTOCK_GUIDE_DATABASE: Record<string, LivestockGuideEntry> = {
    cattle: {
        id: "cattle",
        name: "Cattle",
        category: "cattle",
        description: "Beef and dairy cattle are essential livestock in Zimbabwe, providing meat, milk, and draft power.",
        lifespan: "18-25 years",
        vaccinations: [
            {
                name: "Foot and Mouth Disease (FMD)",
                frequency: "Every 4-6 months",
                timing: "Before rainy season",
                notes: "Mandatory in Zimbabwe. Contact local veterinary office for schedules.",
            },
            {
                name: "Anthrax",
                frequency: "Annually",
                timing: "Before rainy season (September-October)",
                notes: "Critical in endemic areas. Spore-forming bacteria survives in soil.",
            },
            {
                name: "Black Quarter (Blackleg)",
                frequency: "Annually for young cattle",
                timing: "At 3-4 months, booster at 6 months",
                notes: "Common in young cattle 6-24 months. Soil-borne disease.",
            },
            {
                name: "Botulism",
                frequency: "Annually",
                timing: "Before dry season",
                notes: "Important where phosphorus deficiency leads to bone chewing.",
            },
            {
                name: "Lumpy Skin Disease",
                frequency: "Annually",
                timing: "Before rainy season",
                notes: "Spread by biting insects. Vaccinate before insect season.",
            },
        ],
        diseases: [
            {
                name: "Tick-borne diseases (Theileriosis)",
                symptoms: ["High fever", "Swollen lymph nodes", "Loss of appetite", "Weakness"],
                prevention: "Regular dipping/spraying, rotational grazing, tick-resistant breeds",
                treatment: "Consult veterinarian immediately. Buparvaquone for Theileria.",
                urgency: "high",
            },
            {
                name: "Heartwater",
                symptoms: ["High fever", "Nervous signs", "Walking in circles", "Convulsions"],
                prevention: "Tick control is essential. Vaccination available.",
                treatment: "Early tetracycline treatment. Consult vet immediately.",
                urgency: "high",
            },
            {
                name: "Mastitis",
                symptoms: ["Swollen udder", "Abnormal milk", "Fever", "Reduced milk production"],
                prevention: "Hygiene during milking, proper milking technique, dry cow therapy",
                treatment: "Intramammary antibiotics. Consult vet for severe cases.",
                urgency: "medium",
            },
            {
                name: "Bloat",
                symptoms: ["Distended left side", "Difficulty breathing", "Discomfort", "Drooling"],
                prevention: "Gradual introduction to lush pastures, avoid wet legumes",
                treatment: "Emergency - use bloat drench or trocar. Call vet immediately.",
                urgency: "high",
            },
        ],
        healthTips: [
            {
                title: "Regular Dipping Schedule",
                description: "Dip cattle every 5-7 days during rainy season, every 14 days in dry season to control ticks.",
                category: "hygiene",
            },
            {
                title: "Mineral Supplementation",
                description: "Provide mineral licks year-round, especially phosphorus and salt during dry season.",
                category: "feeding",
            },
            {
                title: "Deworming Program",
                description: "Deworm every 3 months, especially at the start and end of rainy season.",
                category: "general",
            },
            {
                title: "Clean Water Supply",
                description: "Ensure access to clean, fresh water. Cattle need 40-70 liters per day.",
                category: "feeding",
            },
            {
                title: "Hoof Care",
                description: "Check hooves regularly. Trim overgrown hooves and treat foot rot promptly.",
                category: "hygiene",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide shade structures or trees in paddocks",
                    "Ensure water is always available - increase water points",
                    "Move cattle during cooler morning and evening hours",
                    "Reduce handling and stress during peak heat",
                    "Watch for heat stress: panting, drooling, seeking shade",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Provide windbreaks and sheltered areas",
                    "Increase feed ration - cattle need more energy to stay warm",
                    "Ensure calves have dry bedding",
                    "Check for pneumonia signs in young cattle",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Increase tick control frequency",
                    "Watch for foot rot in muddy conditions",
                    "Ensure drainage in kraals and holding areas",
                    "Be vigilant for lightning during storms",
                    "Check for internal parasites - high risk period",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Supplement grazing with hay or silage",
                    "Provide phosphorus licks to prevent bone chewing",
                    "Plan water sources - may need to transport water",
                    "Reduce stocking rate if pasture is depleted",
                ],
            },
        ],
        feedingGuide: [
            { type: "Grazing", frequency: "Daily (8-12 hours)", notes: "Rotational grazing prevents overgrazing" },
            { type: "Hay/Silage", frequency: "During dry season", notes: "2-3% of body weight per day" },
            { type: "Mineral licks", frequency: "Continuous access", notes: "Phosphorus critical in dry season" },
            { type: "Water", frequency: "Always available", notes: "40-70 liters per adult per day" },
        ],
        shelterRequirements: [
            "Kraal with strong fencing and secure gates",
            "Shade structures or trees for hot weather",
            "Windbreaks for cold weather protection",
            "Dry, well-drained standing area",
            "Separate area for calving",
        ],
    },
    goats: {
        id: "goats",
        name: "Goats",
        category: "small_stock",
        description: "Hardy animals suitable for communal and commercial farming, producing meat and milk.",
        lifespan: "10-15 years",
        vaccinations: [
            {
                name: "Pulpy Kidney (Enterotoxaemia)",
                frequency: "Annually",
                timing: "Before good grazing season",
                notes: "Important when moving to lush pastures.",
            },
            {
                name: "Pasteurellosis",
                frequency: "Annually",
                timing: "Before rainy season",
                notes: "Common respiratory disease. Stress increases risk.",
            },
            {
                name: "Orf (Contagious Ecthyma)",
                frequency: "Annually in endemic areas",
                timing: "Before kidding season",
                notes: "Zoonotic - affects humans. Wear gloves.",
            },
        ],
        diseases: [
            {
                name: "Internal Parasites (worms)",
                symptoms: ["Weight loss", "Rough coat", "Pale membranes", "Bottle jaw", "Diarrhea"],
                prevention: "Rotational grazing, strategic deworming, avoid overgrazing",
                treatment: "Deworm with appropriate anthelmintic. Rotate dewormer classes.",
                urgency: "medium",
            },
            {
                name: "Pneumonia",
                symptoms: ["Coughing", "Nasal discharge", "Fever", "Difficulty breathing", "Loss of appetite"],
                prevention: "Good ventilation in housing, reduce stress, vaccinate",
                treatment: "Antibiotics from veterinarian. Keep warm and dry.",
                urgency: "high",
            },
            {
                name: "Foot Rot",
                symptoms: ["Lameness", "Swelling between toes", "Foul smell", "Reluctance to walk"],
                prevention: "Keep housing dry, foot baths, trim hooves regularly",
                treatment: "Foot bath with zinc sulfate, trim affected hooves, antibiotics if severe",
                urgency: "medium",
            },
        ],
        healthTips: [
            {
                title: "FAMACHA Scoring",
                description: "Check eye membrane color weekly to monitor anemia from worms. Pale = deworm.",
                category: "general",
            },
            {
                title: "Hoof Trimming",
                description: "Trim hooves every 6-8 weeks to prevent overgrowth and foot problems.",
                category: "hygiene",
            },
            {
                title: "Browse Feeding",
                description: "Goats prefer browse (leaves, shrubs) over grass. Provide variety.",
                category: "feeding",
            },
            {
                title: "Copper Supplementation",
                description: "Goats need more copper than sheep. Provide goat-specific minerals.",
                category: "feeding",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide shade - goats are susceptible to heat stress",
                    "Ensure water is always available and cool",
                    "Reduce handling during peak heat hours",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Provide shelter - goats hate rain and cold",
                    "Ensure dry bedding for kids",
                    "Increase feed ration in cold weather",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Keep goats dry - they are susceptible to pneumonia",
                    "Ensure good drainage in housing",
                    "Watch for increased worm burden",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Supplement browse with hay",
                    "Ensure adequate water supply",
                    "Watch for poisonous plants as good forage depletes",
                ],
            },
        ],
        feedingGuide: [
            { type: "Browse/Grazing", frequency: "Daily (6-8 hours)", notes: "Prefer shrubs and tree leaves" },
            { type: "Hay", frequency: "When pasture is poor", notes: "1-2 kg per day for adults" },
            { type: "Minerals", frequency: "Continuous access", notes: "Use goat-specific minerals (higher copper)" },
            { type: "Water", frequency: "Always available", notes: "4-8 liters per adult per day" },
        ],
        shelterRequirements: [
            "Raised platform or dry floor (goats hate wet ground)",
            "Good ventilation but no drafts",
            "Predator-proof fencing",
            "Separate kidding area",
        ],
    },
    chickens: {
        id: "chickens",
        name: "Chickens",
        category: "poultry",
        description: "Most common poultry in Zimbabwe, kept for eggs and meat production.",
        lifespan: "5-8 years",
        vaccinations: [
            {
                name: "Newcastle Disease",
                frequency: "Every 2-3 months for village chickens",
                timing: "Year-round, especially before outbreaks",
                notes: "I-2 or LaSota vaccine. Can use drinking water or eye drop method.",
            },
            {
                name: "Fowl Pox",
                frequency: "Once (wing web method)",
                timing: "6-8 weeks of age",
                notes: "Provides lifelong immunity. Don't vaccinate sick birds.",
            },
            {
                name: "Gumboro (IBD)",
                frequency: "At 2-3 weeks",
                timing: "For commercial operations",
                notes: "Important in intensive systems. Water vaccination.",
            },
        ],
        diseases: [
            {
                name: "Newcastle Disease",
                symptoms: ["Greenish diarrhea", "Twisted neck", "Difficulty breathing", "Sudden death"],
                prevention: "Vaccination every 2-3 months, biosecurity, quarantine new birds",
                treatment: "No treatment. Vaccinate survivors. Supportive care only.",
                urgency: "high",
            },
            {
                name: "Coccidiosis",
                symptoms: ["Bloody droppings", "Weakness", "Ruffled feathers", "Reduced growth"],
                prevention: "Clean dry housing, anticoccidial in feed for chicks, good litter management",
                treatment: "Amprolium or toltrazuril in water. Vitamin K supplement.",
                urgency: "high",
            },
            {
                name: "External Parasites (lice, mites)",
                symptoms: ["Feather loss", "Skin irritation", "Reduced egg production", "Pale combs"],
                prevention: "Regular dusting with pesticide powder, clean housing",
                treatment: "Carbaryl dust on birds and in housing. Repeat in 10 days.",
                urgency: "low",
            },
        ],
        healthTips: [
            {
                title: "Clean Water Daily",
                description: "Change drinking water daily. Dirty water spreads disease rapidly.",
                category: "hygiene",
            },
            {
                title: "Proper Ventilation",
                description: "Ensure good airflow in housing but avoid direct drafts on birds.",
                category: "shelter",
            },
            {
                title: "Layer Feed",
                description: "Laying hens need calcium-rich feed. Provide oyster shell for strong eggshells.",
                category: "feeding",
            },
            {
                title: "Quarantine New Birds",
                description: "Keep new birds separate for 2-3 weeks before mixing with existing flock.",
                category: "general",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide shade and good ventilation",
                    "Increase water points - chickens drink more in heat",
                    "Add electrolytes to water during heat waves",
                    "Wet the floor for cooling (but keep litter dry)",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Provide draft-free housing",
                    "Use heat lamps for chicks",
                    "Increase energy in feed",
                    "Check for frostbite on combs and wattles",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Keep housing dry - wet litter causes respiratory issues",
                    "Check roof for leaks",
                    "Increase Newcastle vaccination frequency",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Increase dust bathing areas",
                    "Ensure adequate water supply",
                    "Watch for feed spoilage in heat",
                ],
            },
        ],
        feedingGuide: [
            { type: "Layers mash/pellets", frequency: "120-150g per day for layers", notes: "16-18% protein" },
            { type: "Grower feed", frequency: "For 8-20 week birds", notes: "15-16% protein" },
            { type: "Kitchen scraps", frequency: "As supplement", notes: "Not more than 10% of diet" },
            { type: "Grit and oyster shell", frequency: "Continuous access", notes: "For digestion and calcium" },
            { type: "Water", frequency: "Always available", notes: "250-300ml per bird per day" },
        ],
        shelterRequirements: [
            "Secure predator-proof housing",
            "Perches for roosting (2.5cm diameter)",
            "Nest boxes (1 per 4-5 hens)",
            "Dry litter floor (wood shavings, dry grass)",
            "Good ventilation without drafts",
        ],
    },
    pigs: {
        id: "pigs",
        name: "Pigs",
        category: "other",
        description: "Efficient meat producers, converting feed to meat better than most livestock.",
        lifespan: "15-20 years",
        vaccinations: [
            {
                name: "African Swine Fever (ASF)",
                frequency: "No vaccine available",
                timing: "N/A",
                notes: "Prevention through strict biosecurity only. Notifiable disease.",
            },
            {
                name: "Erysipelas",
                frequency: "Annually",
                timing: "Before hot season",
                notes: "Common in pigs, causes diamond skin disease and arthritis.",
            },
            {
                name: "Mange Prevention",
                frequency: "Regular treatment",
                timing: "As needed",
                notes: "Use ivermectin injections preventatively.",
            },
        ],
        diseases: [
            {
                name: "African Swine Fever",
                symptoms: ["High fever", "Red skin blotches", "Loss of appetite", "Sudden death"],
                prevention: "Strict biosecurity, don't feed swill, control visitors and vehicles",
                treatment: "No treatment. Notify veterinary authorities immediately. Notifiable disease.",
                urgency: "high",
            },
            {
                name: "Intestinal Worms",
                symptoms: ["Poor growth", "Pot belly", "Rough coat", "Coughing (lungworms)"],
                prevention: "Regular deworming, clean housing, proper manure management",
                treatment: "Deworm with ivermectin or fenbendazole.",
                urgency: "medium",
            },
            {
                name: "Mange",
                symptoms: ["Intense itching", "Skin thickening", "Hair loss", "Crusty lesions"],
                prevention: "Ivermectin treatment of new pigs, clean housing",
                treatment: "Ivermectin injection, repeat in 14 days.",
                urgency: "medium",
            },
        ],
        healthTips: [
            {
                title: "Biosecurity",
                description: "African Swine Fever has no vaccine - strict biosecurity is your only protection.",
                category: "general",
            },
            {
                title: "Cooling Areas",
                description: "Pigs can't sweat - provide wallows or sprinklers in hot weather.",
                category: "shelter",
            },
            {
                title: "No Swill Feeding",
                description: "Never feed waste containing pork products - spreads ASF.",
                category: "feeding",
            },
            {
                title: "Clean Housing",
                description: "Remove manure daily. Pigs are actually clean animals if given space.",
                category: "hygiene",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide wallows or sprinklers - pigs can't sweat",
                    "Ensure shade at all times",
                    "Feed during cooler parts of day",
                    "Increase water availability",
                    "Watch for heat stress: panting, red skin",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Provide deep bedding (straw)",
                    "Protect piglets from drafts",
                    "Use heat lamps for newborn piglets",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Ensure housing has good drainage",
                    "Keep floors as dry as possible",
                    "Watch for respiratory issues",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Ensure adequate water supply",
                    "Create artificial wallows if natural ones dry up",
                    "Watch for dust causing respiratory issues",
                ],
            },
        ],
        feedingGuide: [
            { type: "Grower feed", frequency: "2-3% of body weight per day", notes: "16-18% protein for growing pigs" },
            { type: "Finisher feed", frequency: "2-3% of body weight", notes: "14-16% protein" },
            { type: "Sow feed", frequency: "2.5-3kg per day", notes: "Increase during lactation" },
            { type: "Water", frequency: "Always available", notes: "5-10 liters per day for adults" },
        ],
        shelterRequirements: [
            "Well-ventilated housing with shade",
            "Wallow or cooling area for hot weather",
            "Concrete or slatted floor for easy cleaning",
            "Separate farrowing area for sows",
            "Strong fencing - pigs are escape artists",
        ],
    },
    sheep: {
        id: "sheep",
        name: "Sheep",
        category: "small_stock",
        description: "Raised for wool and meat, suited to drier areas of Zimbabwe.",
        lifespan: "10-12 years",
        vaccinations: [
            {
                name: "Pulpy Kidney (Enterotoxaemia)",
                frequency: "Annually",
                timing: "Before good grazing season, ewes before lambing",
                notes: "Very important for sheep on good grazing.",
            },
            {
                name: "Pasteurellosis",
                frequency: "Annually",
                timing: "Before rainy season",
                notes: "Causes pneumonia, especially when stressed.",
            },
            {
                name: "Blue Tongue",
                frequency: "Annually in endemic areas",
                timing: "Before midge season",
                notes: "Spread by midges. Important in low-lying areas.",
            },
        ],
        diseases: [
            {
                name: "Internal Parasites",
                symptoms: ["Weight loss", "Bottle jaw", "Pale membranes", "Diarrhea"],
                prevention: "Rotational grazing, FAMACHA scoring, targeted treatment",
                treatment: "Deworm with appropriate anthelmintic. Check for resistance.",
                urgency: "high",
            },
            {
                name: "Foot Rot",
                symptoms: ["Lameness", "Foul smell", "Separation of hoof wall"],
                prevention: "Foot baths, dry ground, cull chronic cases",
                treatment: "Trim affected hooves, foot bath, antibiotics if severe.",
                urgency: "medium",
            },
            {
                name: "Orf",
                symptoms: ["Scabs around mouth, nose, udder", "Difficulty eating"],
                prevention: "Vaccination in endemic areas, quarantine new sheep",
                treatment: "Supportive care, soft feed. Usually self-limiting.",
                urgency: "low",
            },
        ],
        healthTips: [
            {
                title: "Shearing Before Summer",
                description: "Shear wool sheep before hot weather to prevent heat stress.",
                category: "general",
            },
            {
                title: "Copper Toxicity",
                description: "Sheep are very sensitive to copper. Never use cattle minerals for sheep.",
                category: "feeding",
            },
            {
                title: "Dagging",
                description: "Keep wool around tail clean to prevent fly strike.",
                category: "hygiene",
            },
            {
                title: "Predator Protection",
                description: "Sheep are vulnerable to predators. Secure kraaling at night.",
                category: "shelter",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Shear before summer if wool sheep",
                    "Provide shade and plenty of water",
                    "Watch for fly strike in dirty fleece",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Don't shear in cold weather",
                    "Provide shelter for newly shorn sheep",
                    "Protect newborn lambs from cold",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Check for foot rot regularly",
                    "Ensure dry resting areas",
                    "Watch for increased worm burden",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Supplement grazing as needed",
                    "Ensure adequate water",
                    "Watch for poisonous plants",
                ],
            },
        ],
        feedingGuide: [
            { type: "Grazing", frequency: "Daily", notes: "Sheep prefer short grass" },
            { type: "Hay", frequency: "When pasture poor", notes: "1-2 kg per day" },
            { type: "Minerals", frequency: "Continuous access", notes: "Use sheep-specific (low copper)" },
            { type: "Water", frequency: "Always available", notes: "4-8 liters per day" },
        ],
        shelterRequirements: [
            "Secure kraal for night protection from predators",
            "Shade for hot weather",
            "Windbreak for cold and wet weather",
            "Dry ground to prevent foot rot",
        ],
    },
    ducks: {
        id: "ducks",
        name: "Ducks",
        category: "poultry",
        description: "Hardy poultry that produces eggs and meat, well-suited to wet areas.",
        lifespan: "8-12 years",
        vaccinations: [
            {
                name: "Duck Viral Hepatitis",
                frequency: "Breeders annually, ducklings at 1 week",
                timing: "Before breeding season",
                notes: "Important for commercial operations.",
            },
            {
                name: "Duck Plague",
                frequency: "Annually",
                timing: "Before wet season",
                notes: "Most important duck disease. Very high mortality.",
            },
        ],
        diseases: [
            {
                name: "Duck Plague (DVE)",
                symptoms: ["Sudden death", "Bloody droppings", "Weakness", "Green droppings"],
                prevention: "Vaccination, biosecurity, avoid wild duck contact",
                treatment: "No treatment. Vaccinate survivors.",
                urgency: "high",
            },
            {
                name: "Aspergillosis",
                symptoms: ["Difficulty breathing", "Gasping", "Weight loss"],
                prevention: "Keep bedding dry, good ventilation, avoid moldy feed",
                treatment: "Difficult to treat. Antifungal medications from vet.",
                urgency: "medium",
            },
        ],
        healthTips: [
            {
                title: "Water Access",
                description: "Ducks need water deep enough to submerge their heads for cleaning.",
                category: "hygiene",
            },
            {
                title: "Niacin Requirement",
                description: "Ducklings need more niacin than chickens. Add brewer's yeast to feed.",
                category: "feeding",
            },
            {
                title: "Predator Protection",
                description: "Ducks are slower than chickens - need secure housing at night.",
                category: "shelter",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide access to water for cooling",
                    "Shade is essential",
                    "Ducks handle heat better than chickens",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Ducks are cold-hardy but protect ducklings",
                    "Ensure water doesn't freeze",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Ducks love rain but need dry resting area",
                    "Keep housing floor dry",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Ensure adequate water for bathing and drinking",
                    "Ducks need more water than chickens",
                ],
            },
        ],
        feedingGuide: [
            { type: "Duck feed or chicken feed", frequency: "100-150g per day", notes: "Add niacin for ducklings" },
            { type: "Greens", frequency: "Daily", notes: "Ducks love greens and insects" },
            { type: "Water", frequency: "Always available", notes: "Deep enough to submerge head" },
        ],
        shelterRequirements: [
            "Predator-proof housing",
            "Dry bedding area (ducks make bedding wet)",
            "No need for perches - ducks sleep on ground",
            "Access to water for bathing",
        ],
    },
    rabbits: {
        id: "rabbits",
        name: "Rabbits",
        category: "other",
        description: "Efficient meat producers requiring little space, ideal for backyard farming.",
        lifespan: "8-12 years",
        vaccinations: [
            {
                name: "Rabbit Hemorrhagic Disease",
                frequency: "Annually",
                timing: "Available in some areas",
                notes: "Check availability with local veterinary services.",
            },
        ],
        diseases: [
            {
                name: "Coccidiosis",
                symptoms: ["Diarrhea", "Weight loss", "Bloated stomach", "Death in young rabbits"],
                prevention: "Clean cages, wire floors, don't let droppings contact feed",
                treatment: "Sulfa drugs in water. Supportive care.",
                urgency: "high",
            },
            {
                name: "Ear Canker (Ear Mites)",
                symptoms: ["Head shaking", "Scratching ears", "Crusty material in ears"],
                prevention: "Regular inspection, quarantine new rabbits",
                treatment: "Ivermectin injection, clean ear gently with oil.",
                urgency: "low",
            },
            {
                name: "Heat Stress",
                symptoms: ["Panting", "Wet nose", "Lethargy", "Death"],
                prevention: "Shade, ventilation, frozen water bottles in heat",
                treatment: "Cool rabbit slowly with wet towel. Give water.",
                urgency: "high",
            },
        ],
        healthTips: [
            {
                title: "Wire Floor Cages",
                description: "Wire floors keep rabbits clean and prevent coccidiosis. Provide resting mat.",
                category: "shelter",
            },
            {
                title: "Hay is Essential",
                description: "Rabbits need unlimited hay for digestion and dental health.",
                category: "feeding",
            },
            {
                title: "Heat Sensitivity",
                description: "Rabbits are very heat sensitive. Keep cool in summer - below 30°C.",
                category: "general",
            },
            {
                title: "Check Teeth",
                description: "Overgrown teeth cause eating problems. Check weekly.",
                category: "hygiene",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Keep below 30°C - rabbits die easily from heat",
                    "Provide frozen water bottles to lie against",
                    "Mist with water, good ventilation",
                    "Move to coolest location possible",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Rabbits tolerate cold better than heat",
                    "Provide extra bedding",
                    "Protect from drafts and rain",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Keep housing dry",
                    "Protect from rain - wet rabbits get sick easily",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Ensure adequate water",
                    "Watch for heat stress",
                ],
            },
        ],
        feedingGuide: [
            { type: "Hay (grass hay)", frequency: "Unlimited", notes: "Essential for digestion and teeth" },
            { type: "Pellets", frequency: "50-100g per day", notes: "Higher for breeding does" },
            { type: "Fresh greens", frequency: "Daily", notes: "Introduce slowly, avoid cabbage family" },
            { type: "Water", frequency: "Always available", notes: "200-600ml per day" },
        ],
        shelterRequirements: [
            "Wire floor cage with resting mat",
            "Shade essential - never in direct sun",
            "Good ventilation",
            "Protection from predators including dogs",
            "Nest box for kindling does",
        ],
    },
    donkeys: {
        id: "donkeys",
        name: "Donkeys",
        category: "equine",
        description: "Hardy draft animals used for transport and farm work in Zimbabwe.",
        lifespan: "25-30 years",
        vaccinations: [
            {
                name: "African Horse Sickness",
                frequency: "Annually",
                timing: "Before rainy/midge season",
                notes: "Spread by midges. Very important in endemic areas.",
            },
            {
                name: "Tetanus",
                frequency: "Annually or after wounds",
                timing: "Spring",
                notes: "Important if donkeys get cuts or wounds.",
            },
        ],
        diseases: [
            {
                name: "African Horse Sickness",
                symptoms: ["Fever", "Swelling around eyes and head", "Difficulty breathing", "Coughing"],
                prevention: "Vaccination, stable during midge active times (dawn/dusk)",
                treatment: "No specific treatment. Supportive care. High mortality.",
                urgency: "high",
            },
            {
                name: "Laminitis",
                symptoms: ["Reluctance to move", "Hot hooves", "Standing with legs forward"],
                prevention: "Avoid overfeeding, especially grain and lush grass",
                treatment: "Veterinary emergency. Cold hosing, remove from pasture.",
                urgency: "high",
            },
        ],
        healthTips: [
            {
                title: "Hoof Care",
                description: "Donkey hooves need trimming every 6-8 weeks. They don't self-wear like wild donkeys.",
                category: "hygiene",
            },
            {
                title: "Don't Overfeed",
                description: "Donkeys are very efficient - they get fat easily. Limit good grazing.",
                category: "feeding",
            },
            {
                title: "Dental Care",
                description: "Check teeth annually. Sharp edges need rasping.",
                category: "hygiene",
            },
            {
                title: "Skin Parasites",
                description: "Check regularly for ticks and lice. Treat as needed.",
                category: "hygiene",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide shade and water",
                    "Reduce work during hottest hours",
                    "Donkeys handle heat well unless working",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Provide shelter from wind and rain",
                    "Donkeys don't tolerate wet cold well",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Provide shelter - donkeys dislike rain",
                    "Check for mud fever on legs",
                    "Vaccinate for AHS before midges appear",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Ensure water availability",
                    "Donkeys are adapted to dry conditions",
                ],
            },
        ],
        feedingGuide: [
            { type: "Rough grazing/hay", frequency: "1.5% of body weight", notes: "Donkeys need less than horses" },
            { type: "Straw", frequency: "Can replace some hay", notes: "Good for weight management" },
            { type: "Minerals", frequency: "Continuous access", notes: "Equine minerals or salt" },
            { type: "Water", frequency: "Always available", notes: "15-25 liters per day" },
        ],
        shelterRequirements: [
            "Shelter from rain and wind - donkeys hate rain",
            "Secure fencing",
            "Dry standing area",
            "Companionship - donkeys are social",
        ],
    },
    horses: {
        id: "horses",
        name: "Horses",
        category: "equine",
        description: "Used for work, transport, and recreation. Require more care than donkeys.",
        lifespan: "25-30 years",
        vaccinations: [
            {
                name: "African Horse Sickness",
                frequency: "Annually",
                timing: "Before rainy/midge season",
                notes: "Critical in Zimbabwe. High mortality in unvaccinated horses.",
            },
            {
                name: "Tetanus",
                frequency: "Annually",
                timing: "Spring",
                notes: "Essential for all horses.",
            },
            {
                name: "Rabies",
                frequency: "Annually",
                timing: "Any time",
                notes: "Important if wildlife contact possible.",
            },
        ],
        diseases: [
            {
                name: "African Horse Sickness",
                symptoms: ["Fever", "Swelling of head", "Difficulty breathing", "Frothy discharge"],
                prevention: "Vaccination, stable during midge times, insect control",
                treatment: "No specific treatment. Supportive care only. Often fatal.",
                urgency: "high",
            },
            {
                name: "Colic",
                symptoms: ["Pawing ground", "Rolling", "Looking at flank", "Not eating"],
                prevention: "Regular feeding routine, no sudden feed changes, adequate water",
                treatment: "Call vet immediately. Walk horse gently. Do not let roll excessively.",
                urgency: "high",
            },
            {
                name: "Equine Flu",
                symptoms: ["Coughing", "Nasal discharge", "Fever", "Loss of appetite"],
                prevention: "Vaccination, quarantine new horses",
                treatment: "Rest (6 weeks minimum), supportive care.",
                urgency: "medium",
            },
        ],
        healthTips: [
            {
                title: "Regular Hoof Care",
                description: "Horses need hoof trimming or shoeing every 6-8 weeks.",
                category: "hygiene",
            },
            {
                title: "Deworming Program",
                description: "Deworm every 8-12 weeks, rotating dewormer types.",
                category: "general",
            },
            {
                title: "Dental Care",
                description: "Annual dental check. Sharp edges cause eating problems.",
                category: "hygiene",
            },
            {
                title: "Gradual Feed Changes",
                description: "Any feed changes must be gradual over 7-10 days to prevent colic.",
                category: "feeding",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide shade and unlimited water",
                    "Reduce work in heat",
                    "Electrolytes for working horses",
                    "Stable during midge hours (AHS prevention)",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Blanket clipped or thin-coated horses",
                    "Ensure water isn't frozen",
                    "Increase hay (fiber generates heat)",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Provide shelter",
                    "Check for mud fever on legs",
                    "Critical time for AHS vaccination",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Dampen dusty hay",
                    "Ensure adequate water",
                    "Watch for sand colic if grazing on bare ground",
                ],
            },
        ],
        feedingGuide: [
            { type: "Hay/Grazing", frequency: "2-2.5% body weight per day", notes: "Forage is foundation of diet" },
            { type: "Concentrate", frequency: "Based on work level", notes: "Working horses need more energy" },
            { type: "Minerals/Salt", frequency: "Continuous access", notes: "Equine minerals" },
            { type: "Water", frequency: "Always available", notes: "30-50 liters per day" },
        ],
        shelterRequirements: [
            "Stable or run-in shelter",
            "Safe fencing (no barbed wire)",
            "Dry standing area",
            "Secure from theft",
        ],
    },
    turkeys: {
        id: "turkeys",
        name: "Turkeys",
        category: "poultry",
        description: "Large poultry raised primarily for meat, especially for festive occasions.",
        lifespan: "5-10 years",
        vaccinations: [
            {
                name: "Newcastle Disease",
                frequency: "Same as chickens",
                timing: "Every 2-3 months",
                notes: "Turkeys are susceptible. Use LaSota or I-2.",
            },
        ],
        diseases: [
            {
                name: "Blackhead (Histomoniasis)",
                symptoms: ["Yellow droppings", "Dark head color", "Weakness", "Droopy wings"],
                prevention: "Don't raise with chickens, control worms, clean housing",
                treatment: "Difficult. Metronidazole from vet. Prevention is key.",
                urgency: "high",
            },
            {
                name: "Respiratory Infections",
                symptoms: ["Sneezing", "Coughing", "Nasal discharge", "Swollen sinuses"],
                prevention: "Good ventilation, reduce dust, quarantine new birds",
                treatment: "Antibiotics from vet. Supportive care.",
                urgency: "medium",
            },
        ],
        healthTips: [
            {
                title: "Separate from Chickens",
                description: "Chickens carry blackhead without symptoms but it kills turkeys.",
                category: "general",
            },
            {
                title: "Higher Protein Needs",
                description: "Turkey poults need 28% protein starter feed, not chicken feed.",
                category: "feeding",
            },
            {
                title: "Perch Requirements",
                description: "Turkeys need sturdy, flat perches - not round like chickens.",
                category: "shelter",
            },
        ],
        weatherAdvice: [
            {
                condition: "hot",
                advice: [
                    "Provide shade and ventilation",
                    "Turkeys are more heat tolerant than chickens",
                    "Ensure adequate water",
                ],
            },
            {
                condition: "cold",
                advice: [
                    "Adult turkeys are cold hardy",
                    "Poults need heat like chicks",
                    "Protect from wet conditions",
                ],
            },
            {
                condition: "rainy",
                advice: [
                    "Keep poults dry",
                    "Adults can tolerate some rain if shelter available",
                ],
            },
            {
                condition: "dry",
                advice: [
                    "Ensure adequate water",
                    "Dust can cause respiratory issues",
                ],
            },
        ],
        feedingGuide: [
            { type: "Turkey starter", frequency: "Free access for poults", notes: "28% protein first 8 weeks" },
            { type: "Grower feed", frequency: "Free access", notes: "20-24% protein" },
            { type: "Water", frequency: "Always available", notes: "300-500ml per adult per day" },
        ],
        shelterRequirements: [
            "Sturdy flat perches",
            "More space than chickens (indoor and outdoor)",
            "Predator-proof housing",
            "Good ventilation",
        ],
    },
};

// Get current weather condition type
export function getWeatherCondition(temperature: number, humidity: number, precipitationProbability: number): "hot" | "cold" | "rainy" | "dry" {
    if (precipitationProbability > 60) return "rainy";
    if (temperature > 30) return "hot";
    if (temperature < 15) return "cold";
    return "dry";
}

// Get weather-specific advice for livestock
export function getWeatherAdvice(livestockId: string, temperature: number, humidity: number, precipitationProbability: number): string[] {
    const livestock = LIVESTOCK_GUIDE_DATABASE[livestockId];
    if (!livestock) return [];

    const condition = getWeatherCondition(temperature, humidity, precipitationProbability);
    const weatherAdvice = livestock.weatherAdvice.find(w => w.condition === condition);

    return weatherAdvice?.advice || [];
}

// Get upcoming vaccinations
export function getUpcomingVaccinations(livestockId: string): VaccinationSchedule[] {
    const livestock = LIVESTOCK_GUIDE_DATABASE[livestockId];
    return livestock?.vaccinations || [];
}
