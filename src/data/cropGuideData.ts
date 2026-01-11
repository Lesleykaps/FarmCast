// Comprehensive crop database for Zimbabwe agriculture
// Contains growth stages, optimal conditions, pest/disease info, and care requirements

export interface GrowthStage {
    name: string;
    weekStart: number;
    weekEnd: number;
    description: string;
    optimalTemp: { min: number; max: number };
    optimalRainfall: { min: number; max: number }; // mm per week
    optimalHumidity: { min: number; max: number };
    keyActivities: string[];
    commonIssues: string[];
}

export interface CropPest {
    name: string;
    riskConditions: {
        highHumidity?: boolean;
        highTemp?: boolean;
        lowTemp?: boolean;
        wetConditions?: boolean;
    };
    symptoms: string;
    prevention: string;
    treatment: string;
}

export interface CropDisease {
    name: string;
    riskConditions: {
        highHumidity?: boolean;
        highTemp?: boolean;
        prolongedWet?: boolean;
        tempRange?: { min: number; max: number };
    };
    symptoms: string;
    prevention: string;
    treatment: string;
}

export interface CropGuideEntry {
    id: string;
    name: string;
    scientificName: string;
    plantingSeason: {
        zimbabwe: { start: string; end: string }; // e.g., "October", "December"
    };
    totalGrowthWeeks: number;
    stages: GrowthStage[];
    pests: CropPest[];
    diseases: CropDisease[];
    fertilization: {
        stage: string;
        type: string;
        application: string;
    }[];
    irrigation: {
        stage: string;
        frequency: string;
        amount: string;
    }[];
    harvestIndicators: string[];
}

export const CROP_GUIDE_DATABASE: Record<string, CropGuideEntry> = {
    maize: {
        id: "maize",
        name: "Maize",
        scientificName: "Zea mays",
        plantingSeason: { zimbabwe: { start: "November", end: "December" } },
        totalGrowthWeeks: 18,
        stages: [
            {
                name: "Germination",
                weekStart: 1,
                weekEnd: 2,
                description: "Seeds sprout and emerge from soil. Critical for stand establishment.",
                optimalTemp: { min: 20, max: 30 },
                optimalRainfall: { min: 20, max: 40 },
                optimalHumidity: { min: 60, max: 80 },
                keyActivities: ["Ensure soil moisture", "Check for seed rot", "Monitor emergence uniformity"],
                commonIssues: ["Poor germination from cold soil", "Seed rot from waterlogging", "Bird damage"]
            },
            {
                name: "Vegetative (V1-V6)",
                weekStart: 3,
                weekEnd: 6,
                description: "Leaf development and root establishment. Building the plant's foundation.",
                optimalTemp: { min: 22, max: 32 },
                optimalRainfall: { min: 25, max: 50 },
                optimalHumidity: { min: 50, max: 70 },
                keyActivities: ["Apply nitrogen fertilizer", "Control early weeds", "Scout for cutworms"],
                commonIssues: ["Nitrogen deficiency", "Cutworm damage", "Weed competition"]
            },
            {
                name: "Vegetative (V7-VT)",
                weekStart: 7,
                weekEnd: 10,
                description: "Rapid growth phase. Plant determines ear size and kernel rows.",
                optimalTemp: { min: 24, max: 30 },
                optimalRainfall: { min: 30, max: 60 },
                optimalHumidity: { min: 50, max: 70 },
                keyActivities: ["Top-dress nitrogen", "Monitor for stalk borers", "Maintain weed-free field"],
                commonIssues: ["Stalk borer infestation", "Nutrient deficiency", "Drought stress"]
            },
            {
                name: "Tasseling & Silking",
                weekStart: 11,
                weekEnd: 12,
                description: "Most critical stage for yield. Pollination occurs.",
                optimalTemp: { min: 20, max: 28 },
                optimalRainfall: { min: 35, max: 70 },
                optimalHumidity: { min: 55, max: 75 },
                keyActivities: ["Ensure adequate moisture", "Do NOT stress plants", "Monitor pollination"],
                commonIssues: ["Heat stress reducing pollination", "Drought causing barren ears", "Army worm damage"]
            },
            {
                name: "Grain Fill",
                weekStart: 13,
                weekEnd: 16,
                description: "Kernels develop and fill. Yield determined during this phase.",
                optimalTemp: { min: 22, max: 30 },
                optimalRainfall: { min: 25, max: 50 },
                optimalHumidity: { min: 50, max: 70 },
                keyActivities: ["Maintain irrigation", "Scout for ear rots", "Monitor for lodging"],
                commonIssues: ["Ear rot from wet conditions", "Aflatoxin risk", "Stalk lodging"]
            },
            {
                name: "Maturity & Drying",
                weekStart: 17,
                weekEnd: 18,
                description: "Kernels reach physiological maturity and begin drying.",
                optimalTemp: { min: 20, max: 32 },
                optimalRainfall: { min: 0, max: 20 },
                optimalHumidity: { min: 40, max: 60 },
                keyActivities: ["Check kernel moisture", "Plan harvest timing", "Prepare storage"],
                commonIssues: ["Wet weather delaying harvest", "Storage pest preparation", "Lodging losses"]
            }
        ],
        pests: [
            {
                name: "Fall Armyworm",
                riskConditions: { highTemp: true, wetConditions: true },
                symptoms: "Ragged holes in leaves, larvae in whorl, frass visible",
                prevention: "Early planting, crop rotation, scout regularly",
                treatment: "Apply recommended insecticides early morning/evening. Biological controls like Bt."
            },
            {
                name: "Stalk Borer",
                riskConditions: { highHumidity: true },
                symptoms: "Dead heart, holes in stems, tunneling visible",
                prevention: "Destroy crop residues, early planting",
                treatment: "Apply granular insecticide in whorl at early stages"
            },
            {
                name: "Cutworm",
                riskConditions: { wetConditions: true },
                symptoms: "Seedlings cut at soil level, wilting plants",
                prevention: "Clean cultivation, remove weeds before planting",
                treatment: "Evening bait application, soil drench insecticides"
            }
        ],
        diseases: [
            {
                name: "Grey Leaf Spot",
                riskConditions: { highHumidity: true, prolongedWet: true, tempRange: { min: 22, max: 30 } },
                symptoms: "Rectangular grey-tan lesions on leaves",
                prevention: "Resistant varieties, crop rotation, residue management",
                treatment: "Fungicide application at early infection"
            },
            {
                name: "Northern Corn Leaf Blight",
                riskConditions: { highHumidity: true, tempRange: { min: 18, max: 27 } },
                symptoms: "Long, elliptical grey-green lesions",
                prevention: "Resistant varieties, crop rotation",
                treatment: "Foliar fungicides if caught early"
            }
        ],
        fertilization: [
            { stage: "At Planting", type: "Compound D (7:14:7)", application: "200 kg/ha in planting furrow" },
            { stage: "3-4 weeks", type: "Ammonium Nitrate (AN)", application: "150 kg/ha as side dress" },
            { stage: "6-8 weeks", type: "Ammonium Nitrate (AN)", application: "100 kg/ha as top dress" }
        ],
        irrigation: [
            { stage: "Germination", frequency: "Every 2-3 days", amount: "20-25mm per week" },
            { stage: "Vegetative", frequency: "Every 3-4 days", amount: "30-40mm per week" },
            { stage: "Tasseling/Silking", frequency: "Every 2-3 days", amount: "50-60mm per week" },
            { stage: "Grain Fill", frequency: "Every 4-5 days", amount: "35-45mm per week" }
        ],
        harvestIndicators: [
            "Black layer visible at kernel base",
            "Kernel moisture below 20%",
            "Husks completely dry and brown",
            "Milk line has disappeared"
        ]
    },
    tobacco: {
        id: "tobacco",
        name: "Tobacco",
        scientificName: "Nicotiana tabacum",
        plantingSeason: { zimbabwe: { start: "September", end: "October" } },
        totalGrowthWeeks: 16,
        stages: [
            {
                name: "Seedbed",
                weekStart: 1,
                weekEnd: 6,
                description: "Seedlings raised in protected seedbeds before transplanting.",
                optimalTemp: { min: 18, max: 28 },
                optimalRainfall: { min: 15, max: 25 },
                optimalHumidity: { min: 70, max: 85 },
                keyActivities: ["Maintain seedbed moisture", "Apply foliar feeds", "Harden seedlings before transplant"],
                commonIssues: ["Damping off disease", "Aphid infestation", "Uneven growth"]
            },
            {
                name: "Transplanting",
                weekStart: 7,
                weekEnd: 8,
                description: "Moving seedlings to main field. Critical for establishment.",
                optimalTemp: { min: 20, max: 28 },
                optimalRainfall: { min: 30, max: 50 },
                optimalHumidity: { min: 60, max: 80 },
                keyActivities: ["Transplant in cool conditions", "Apply starter fertilizer", "Water immediately"],
                commonIssues: ["Transplant shock", "Cutworm damage", "Poor establishment"]
            },
            {
                name: "Vegetative Growth",
                weekStart: 9,
                weekEnd: 12,
                description: "Rapid leaf development. Building leaf area for harvest.",
                optimalTemp: { min: 22, max: 30 },
                optimalRainfall: { min: 25, max: 45 },
                optimalHumidity: { min: 55, max: 70 },
                keyActivities: ["Apply nitrogen fertilizer", "Control suckers", "Scout for pests"],
                commonIssues: ["Nitrogen imbalance", "Aphid colonies", "Blue mould risk"]
            },
            {
                name: "Topping & Ripening",
                weekStart: 13,
                weekEnd: 14,
                description: "Remove flower heads. Leaves develop desired characteristics.",
                optimalTemp: { min: 20, max: 28 },
                optimalRainfall: { min: 15, max: 30 },
                optimalHumidity: { min: 50, max: 65 },
                keyActivities: ["Top plants", "Apply sucker control", "Begin harvest planning"],
                commonIssues: ["Sucker regrowth", "Over-ripening", "Bacterial wilt"]
            },
            {
                name: "Harvesting & Curing",
                weekStart: 15,
                weekEnd: 16,
                description: "Sequential leaf harvest and barn curing for quality.",
                optimalTemp: { min: 18, max: 30 },
                optimalRainfall: { min: 0, max: 15 },
                optimalHumidity: { min: 45, max: 60 },
                keyActivities: ["Reap at correct ripeness", "Manage curing barn conditions", "Grade carefully"],
                commonIssues: ["Barn rot from high humidity", "Over-curing", "Quality degradation"]
            }
        ],
        pests: [
            {
                name: "Tobacco Aphid",
                riskConditions: { highTemp: true },
                symptoms: "Curled leaves, honeydew, stunted growth",
                prevention: "Remove alternate hosts, use reflective mulch",
                treatment: "Systemic insecticides, neem-based products"
            },
            {
                name: "Budworm",
                riskConditions: { wetConditions: true },
                symptoms: "Holes in leaves and buds, frass visible",
                prevention: "Early detection, destroy crop residues",
                treatment: "Apply recommended larvicides"
            }
        ],
        diseases: [
            {
                name: "Blue Mould",
                riskConditions: { highHumidity: true, prolongedWet: true, tempRange: { min: 15, max: 23 } },
                symptoms: "Blue-grey fuzzy growth on leaf undersides",
                prevention: "Resistant varieties, good air circulation, fungicide program",
                treatment: "Immediate fungicide application, remove infected plants"
            },
            {
                name: "Bacterial Wilt",
                riskConditions: { highTemp: true },
                symptoms: "Wilting despite adequate water, vascular browning",
                prevention: "Crop rotation, resistant varieties, clean planting material",
                treatment: "No cure - remove and destroy affected plants"
            }
        ],
        fertilization: [
            { stage: "At Transplant", type: "Compound S", application: "300 kg/ha banded" },
            { stage: "2 weeks after transplant", type: "AN", application: "150 kg/ha" },
            { stage: "4 weeks after transplant", type: "AN", application: "100 kg/ha" }
        ],
        irrigation: [
            { stage: "Establishment", frequency: "Daily for first week", amount: "10-15mm" },
            { stage: "Vegetative", frequency: "Every 3-4 days", amount: "30-40mm per week" },
            { stage: "Ripening", frequency: "Reduce gradually", amount: "20-25mm per week" }
        ],
        harvestIndicators: [
            "Leaves turn yellow-green",
            "Leaf tips curl downward",
            "Leaves feel thick and leathery",
            "Characteristic 'ripe' smell"
        ]
    },
    cotton: {
        id: "cotton",
        name: "Cotton",
        scientificName: "Gossypium hirsutum",
        plantingSeason: { zimbabwe: { start: "November", end: "December" } },
        totalGrowthWeeks: 22,
        stages: [
            {
                name: "Germination & Emergence",
                weekStart: 1,
                weekEnd: 2,
                description: "Seed germination and seedling emergence.",
                optimalTemp: { min: 20, max: 32 },
                optimalRainfall: { min: 20, max: 35 },
                optimalHumidity: { min: 55, max: 70 },
                keyActivities: ["Ensure good soil moisture", "Monitor emergence", "Scout for seedling pests"],
                commonIssues: ["Poor stand from cold", "Seedling diseases", "Aphid attack"]
            },
            {
                name: "Vegetative",
                weekStart: 3,
                weekEnd: 8,
                description: "Leaf and stem development. Building plant structure.",
                optimalTemp: { min: 25, max: 32 },
                optimalRainfall: { min: 25, max: 50 },
                optimalHumidity: { min: 50, max: 70 },
                keyActivities: ["Apply basal fertilizer", "Control weeds", "Begin pest scouting"],
                commonIssues: ["Jassid damage", "Aphid colonies", "Nutrient deficiency"]
            },
            {
                name: "Squaring & Flowering",
                weekStart: 9,
                weekEnd: 14,
                description: "Square formation and flowering. Boll development begins.",
                optimalTemp: { min: 25, max: 30 },
                optimalRainfall: { min: 30, max: 55 },
                optimalHumidity: { min: 55, max: 70 },
                keyActivities: ["Protect squares and flowers", "Apply top-dress fertilizer", "Intensive pest management"],
                commonIssues: ["Bollworm damage", "Square shedding from stress", "Red spider mite"]
            },
            {
                name: "Boll Development",
                weekStart: 15,
                weekEnd: 18,
                description: "Bolls mature and fill with fiber.",
                optimalTemp: { min: 22, max: 32 },
                optimalRainfall: { min: 20, max: 40 },
                optimalHumidity: { min: 50, max: 65 },
                keyActivities: ["Maintain pest control", "Manage water stress", "Prepare for harvest"],
                commonIssues: ["Boll rot", "Stainer bugs", "Premature opening"]
            },
            {
                name: "Boll Opening & Harvest",
                weekStart: 19,
                weekEnd: 22,
                description: "Bolls open, exposing lint for harvest.",
                optimalTemp: { min: 20, max: 35 },
                optimalRainfall: { min: 0, max: 15 },
                optimalHumidity: { min: 40, max: 55 },
                keyActivities: ["Time harvest correctly", "Avoid rain damage to lint", "Maintain quality"],
                commonIssues: ["Rain damage to open bolls", "Stainer contamination", "Trash in lint"]
            }
        ],
        pests: [
            {
                name: "American Bollworm",
                riskConditions: { highTemp: true },
                symptoms: "Holes in squares, flowers, and bolls; frass visible",
                prevention: "Trap crops, pheromone traps, early detection",
                treatment: "Biological controls, targeted insecticides at threshold"
            },
            {
                name: "Jassid",
                riskConditions: { highTemp: true },
                symptoms: "Leaf curling, yellowing edges, hopper burn",
                prevention: "Hairy-leaved varieties, early planting",
                treatment: "Systemic insecticides when threshold reached"
            },
            {
                name: "Red Spider Mite",
                riskConditions: { highTemp: true, lowTemp: false },
                symptoms: "Bronzing of leaves, webbing on undersides",
                prevention: "Avoid dusty conditions, preserve natural enemies",
                treatment: "Acaricides, maintaining predator populations"
            }
        ],
        diseases: [
            {
                name: "Bacterial Blight",
                riskConditions: { highHumidity: true, prolongedWet: true },
                symptoms: "Angular water-soaked lesions on leaves",
                prevention: "Resistant varieties, acid-delinted seed, crop rotation",
                treatment: "Copper-based bactericides"
            }
        ],
        fertilization: [
            { stage: "At Planting", type: "Compound L", application: "200 kg/ha" },
            { stage: "At Thinning", type: "AN", application: "100 kg/ha as side dress" },
            { stage: "At First Flower", type: "AN", application: "50 kg/ha" }
        ],
        irrigation: [
            { stage: "Establishment", frequency: "Every 3-4 days", amount: "20-25mm per week" },
            { stage: "Vegetative", frequency: "Every 5-7 days", amount: "25-35mm per week" },
            { stage: "Flowering/Boll", frequency: "Every 7-10 days", amount: "40-50mm per week" },
            { stage: "Maturity", frequency: "Stop irrigation", amount: "0mm" }
        ],
        harvestIndicators: [
            "60% bolls fully open",
            "Lint fluffy and white",
            "Seeds black and hard",
            "Leaves mostly shed"
        ]
    },
    groundnuts: {
        id: "groundnuts",
        name: "Groundnuts",
        scientificName: "Arachis hypogaea",
        plantingSeason: { zimbabwe: { start: "November", end: "December" } },
        totalGrowthWeeks: 18,
        stages: [
            {
                name: "Germination",
                weekStart: 1,
                weekEnd: 2,
                description: "Seed germination and emergence.",
                optimalTemp: { min: 25, max: 32 },
                optimalRainfall: { min: 20, max: 35 },
                optimalHumidity: { min: 55, max: 70 },
                keyActivities: ["Ensure adequate moisture", "Avoid waterlogging", "Monitor emergence"],
                commonIssues: ["Seed rot", "Poor emergence from crusting", "Termite damage"]
            },
            {
                name: "Vegetative",
                weekStart: 3,
                weekEnd: 6,
                description: "Leaf development and branching.",
                optimalTemp: { min: 24, max: 30 },
                optimalRainfall: { min: 25, max: 45 },
                optimalHumidity: { min: 50, max: 70 },
                keyActivities: ["Apply gypsum", "Control weeds", "Scout for leaf diseases"],
                commonIssues: ["Leaf spot diseases", "Aphid infestation", "Nutrient deficiency"]
            },
            {
                name: "Flowering",
                weekStart: 7,
                weekEnd: 9,
                description: "Yellow flowers appear. Pegging begins.",
                optimalTemp: { min: 22, max: 28 },
                optimalRainfall: { min: 30, max: 50 },
                optimalHumidity: { min: 55, max: 70 },
                keyActivities: ["Maintain soil moisture", "Apply calcium", "Avoid soil disturbance"],
                commonIssues: ["Flower abortion from heat", "Poor pegging in hard soil", "Thrips damage"]
            },
            {
                name: "Pod Development",
                weekStart: 10,
                weekEnd: 14,
                description: "Pods develop underground. Critical calcium period.",
                optimalTemp: { min: 22, max: 28 },
                optimalRainfall: { min: 25, max: 45 },
                optimalHumidity: { min: 50, max: 65 },
                keyActivities: ["Maintain moisture", "Monitor for pod diseases", "Avoid late-season stress"],
                commonIssues: ["Pod rot", "Aflatoxin contamination", "Calcium deficiency (empty pods)"]
            },
            {
                name: "Maturity",
                weekStart: 15,
                weekEnd: 18,
                description: "Pods mature and dry down.",
                optimalTemp: { min: 20, max: 32 },
                optimalRainfall: { min: 0, max: 20 },
                optimalHumidity: { min: 40, max: 60 },
                keyActivities: ["Check pod maturity", "Plan harvest timing", "Prepare drying area"],
                commonIssues: ["Delayed harvest losses", "Aflatoxin from wet conditions", "Sprouting in field"]
            }
        ],
        pests: [
            {
                name: "Aphids",
                riskConditions: { highTemp: true },
                symptoms: "Curled leaves, honeydew, virus transmission",
                prevention: "Early planting, resistant varieties",
                treatment: "Systemic insecticides, neem products"
            },
            {
                name: "Termites",
                riskConditions: { highTemp: true },
                symptoms: "Wilting plants, damaged roots and pods",
                prevention: "Treat seeds, crop rotation",
                treatment: "Soil-applied insecticides"
            }
        ],
        diseases: [
            {
                name: "Early Leaf Spot",
                riskConditions: { highHumidity: true, prolongedWet: true },
                symptoms: "Brown circular spots with yellow halo on leaves",
                prevention: "Resistant varieties, crop rotation, residue management",
                treatment: "Fungicide sprays starting at 35-40 days"
            },
            {
                name: "Aflatoxin (Aspergillus)",
                riskConditions: { highTemp: true, highHumidity: true },
                symptoms: "Invisible contamination in kernels",
                prevention: "Avoid drought stress at pod fill, harvest on time, dry quickly",
                treatment: "Prevention only - cannot treat contaminated crop"
            }
        ],
        fertilization: [
            { stage: "At Planting", type: "Single Super Phosphate", application: "200 kg/ha (groundnuts are nitrogen-fixing)" },
            { stage: "At Flowering", type: "Gypsum", application: "400 kg/ha for calcium" }
        ],
        irrigation: [
            { stage: "Germination", frequency: "Every 3-4 days", amount: "20mm per week" },
            { stage: "Flowering", frequency: "Every 3 days", amount: "35-45mm per week" },
            { stage: "Pod Fill", frequency: "Every 4-5 days", amount: "30-40mm per week" },
            { stage: "Maturity", frequency: "Stop 2 weeks before harvest", amount: "0mm" }
        ],
        harvestIndicators: [
            "Inside of shell darkens",
            "Kernel skin turns pink/red",
            "Pod veins pronounced",
            "70% pods mature when sampled"
        ]
    },
    soybeans: {
        id: "soybeans",
        name: "Soybeans",
        scientificName: "Glycine max",
        plantingSeason: { zimbabwe: { start: "November", end: "December" } },
        totalGrowthWeeks: 16,
        stages: [
            {
                name: "Germination",
                weekStart: 1,
                weekEnd: 2,
                description: "Seed germination and cotyledon emergence.",
                optimalTemp: { min: 20, max: 30 },
                optimalRainfall: { min: 20, max: 35 },
                optimalHumidity: { min: 55, max: 70 },
                keyActivities: ["Inoculate seed with rhizobium", "Ensure good moisture", "Monitor emergence"],
                commonIssues: ["Poor nodulation", "Seed rot", "Cutworm damage"]
            },
            {
                name: "Vegetative",
                weekStart: 3,
                weekEnd: 7,
                description: "Leaf and node development.",
                optimalTemp: { min: 22, max: 30 },
                optimalRainfall: { min: 25, max: 45 },
                optimalHumidity: { min: 50, max: 70 },
                keyActivities: ["Check nodulation", "Control weeds early", "Scout for pests"],
                commonIssues: ["Poor nodulation fix", "Weed competition", "Nutrient deficiency"]
            },
            {
                name: "Flowering",
                weekStart: 8,
                weekEnd: 10,
                description: "Flowers appear in leaf axils.",
                optimalTemp: { min: 22, max: 28 },
                optimalRainfall: { min: 30, max: 50 },
                optimalHumidity: { min: 55, max: 70 },
                keyActivities: ["Maintain adequate moisture", "Control pod-sucking bugs", "Avoid stress"],
                commonIssues: ["Flower abortion from heat", "Green stink bug damage", "Drought stress"]
            },
            {
                name: "Pod Development",
                weekStart: 11,
                weekEnd: 14,
                description: "Pods form and seeds develop.",
                optimalTemp: { min: 22, max: 28 },
                optimalRainfall: { min: 25, max: 45 },
                optimalHumidity: { min: 50, max: 65 },
                keyActivities: ["Monitor for pod feeders", "Maintain irrigation", "Scout for diseases"],
                commonIssues: ["Pod shattering", "Green stink bug", "Pod rot"]
            },
            {
                name: "Maturity",
                weekStart: 15,
                weekEnd: 16,
                description: "Leaves yellow and drop. Seeds mature.",
                optimalTemp: { min: 20, max: 32 },
                optimalRainfall: { min: 0, max: 15 },
                optimalHumidity: { min: 40, max: 55 },
                keyActivities: ["Plan harvest at correct moisture", "Avoid delays", "Prepare storage"],
                commonIssues: ["Shattering losses", "Weather damage", "Quality deterioration"]
            }
        ],
        pests: [
            {
                name: "Green Stink Bug",
                riskConditions: { highTemp: true },
                symptoms: "Shriveled seeds, pod damage",
                prevention: "Border spraying, monitoring traps",
                treatment: "Insecticides at threshold levels"
            }
        ],
        diseases: [
            {
                name: "Soybean Rust",
                riskConditions: { highHumidity: true, prolongedWet: true, tempRange: { min: 18, max: 28 } },
                symptoms: "Tan to red-brown pustules on leaf undersides",
                prevention: "Resistant varieties, early planting, fungicide program",
                treatment: "Immediate fungicide application at first detection"
            }
        ],
        fertilization: [
            { stage: "At Planting", type: "Single Super Phosphate", application: "150-200 kg/ha (soybeans fix nitrogen)" },
            { stage: "Seed Treatment", type: "Rhizobium inoculant", application: "Apply to seed before planting" }
        ],
        irrigation: [
            { stage: "Germination", frequency: "Every 3-4 days", amount: "20mm per week" },
            { stage: "Flowering", frequency: "Every 3 days", amount: "40-50mm per week" },
            { stage: "Pod Fill", frequency: "Every 4 days", amount: "35-45mm per week" }
        ],
        harvestIndicators: [
            "Leaves have dropped",
            "Pods rattle when shaken",
            "Seed moisture 13-14%",
            "Stems brown and dry"
        ]
    },
    vegetables: {
        id: "vegetables",
        name: "Vegetables",
        scientificName: "Various",
        plantingSeason: { zimbabwe: { start: "Year-round", end: "Year-round" } },
        totalGrowthWeeks: 10,
        stages: [
            {
                name: "Seedling/Transplant",
                weekStart: 1,
                weekEnd: 2,
                description: "Transplanting or direct seeding and establishment.",
                optimalTemp: { min: 18, max: 28 },
                optimalRainfall: { min: 25, max: 40 },
                optimalHumidity: { min: 60, max: 80 },
                keyActivities: ["Harden seedlings", "Water immediately after transplant", "Provide shade if hot"],
                commonIssues: ["Transplant shock", "Damping off", "Cutworm damage"]
            },
            {
                name: "Vegetative Growth",
                weekStart: 3,
                weekEnd: 6,
                description: "Rapid leaf and stem development.",
                optimalTemp: { min: 20, max: 30 },
                optimalRainfall: { min: 30, max: 50 },
                optimalHumidity: { min: 55, max: 75 },
                keyActivities: ["Apply nitrogen fertilizer", "Control weeds", "Monitor for pests"],
                commonIssues: ["Aphids", "Caterpillar damage", "Nutrient deficiency"]
            },
            {
                name: "Fruiting/Harvest",
                weekStart: 7,
                weekEnd: 10,
                description: "Produce matures for harvest.",
                optimalTemp: { min: 18, max: 28 },
                optimalRainfall: { min: 25, max: 40 },
                optimalHumidity: { min: 50, max: 70 },
                keyActivities: ["Maintain consistent irrigation", "Harvest at correct maturity", "Apply potassium"],
                commonIssues: ["Blossom end rot", "Fruit fly", "Over-maturity"]
            }
        ],
        pests: [
            {
                name: "Aphids",
                riskConditions: { highTemp: true },
                symptoms: "Curled leaves, honeydew, stunted growth",
                prevention: "Reflective mulches, companion planting",
                treatment: "Insecticidal soaps, neem oil, systemic insecticides"
            },
            {
                name: "Diamond Back Moth",
                riskConditions: { highTemp: true },
                symptoms: "Windows in leaves, small green caterpillars",
                prevention: "Crop rotation, trap crops",
                treatment: "Bt-based products, careful insecticide rotation"
            }
        ],
        diseases: [
            {
                name: "Powdery Mildew",
                riskConditions: { highHumidity: true, tempRange: { min: 20, max: 28 } },
                symptoms: "White powdery coating on leaves",
                prevention: "Good air circulation, resistant varieties",
                treatment: "Sulfur-based fungicides, biological controls"
            }
        ],
        fertilization: [
            { stage: "At Planting", type: "Compound C", application: "400 kg/ha" },
            { stage: "Every 2-3 weeks", type: "LAN or AN", application: "100 kg/ha as side dress" },
            { stage: "Fruiting", type: "Potassium chloride", application: "Apply for fruit quality" }
        ],
        irrigation: [
            { stage: "All stages", frequency: "Daily to every 2 days", amount: "25-40mm per week depending on crop" }
        ],
        harvestIndicators: [
            "Produce at correct size",
            "Appropriate color development",
            "Firmness appropriate to crop",
            "Harvest in cool conditions"
        ]
    }
};

// Get current month-based season in Zimbabwe
export function getCurrentSeason(): "wet" | "dry" | "transition" {
    const month = new Date().getMonth(); // 0-11
    if (month >= 10 || month <= 3) return "wet"; // Nov-Apr
    if (month >= 5 && month <= 8) return "dry"; // Jun-Sep
    return "transition"; // May, Oct
}

// Estimate current growth week based on planting month
export function estimateGrowthWeek(cropId: string, plantingMonth?: number): number {
    const crop = CROP_GUIDE_DATABASE[cropId];
    if (!crop) return 4; // Default to week 4

    const now = new Date();
    const currentMonth = now.getMonth();

    // If no planting month provided, estimate based on typical planting season
    const plantMonth = plantingMonth ?? getTypicalPlantingMonth(cropId);

    // Calculate weeks since planting
    let monthsSincePlanting = currentMonth - plantMonth;
    if (monthsSincePlanting < 0) monthsSincePlanting += 12;

    const weeksSincePlanting = Math.floor(monthsSincePlanting * 4.33);

    // Clamp to crop's total growth weeks
    return Math.max(1, Math.min(weeksSincePlanting, crop.totalGrowthWeeks));
}

function getTypicalPlantingMonth(cropId: string): number {
    const plantingMonths: Record<string, number> = {
        maize: 10, // November
        tobacco: 8, // September
        cotton: 10, // November
        groundnuts: 10, // November
        soybeans: 10, // November
        vegetables: new Date().getMonth() - 2, // 2 months ago for vegetables
    };
    return plantingMonths[cropId] ?? 10;
}

export function getCurrentStage(cropId: string, week: number): GrowthStage | null {
    const crop = CROP_GUIDE_DATABASE[cropId];
    if (!crop) return null;

    return crop.stages.find(s => week >= s.weekStart && week <= s.weekEnd) || crop.stages[crop.stages.length - 1];
}
