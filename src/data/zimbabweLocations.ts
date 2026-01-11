// Zimbabwe Provinces and Districts
export interface Province {
    name: string;
    districts: string[];
}

export const zimbabweProvinces: Province[] = [
    {
        name: "Harare",
        districts: ["Harare Urban", "Harare Rural", "Chitungwiza", "Epworth"],
    },
    {
        name: "Bulawayo",
        districts: ["Bulawayo Urban", "Bulawayo Rural"],
    },
    {
        name: "Manicaland",
        districts: [
            "Buhera",
            "Chimanimani",
            "Chipinge",
            "Makoni",
            "Mutare",
            "Mutasa",
            "Nyanga",
        ],
    },
    {
        name: "Mashonaland Central",
        districts: [
            "Bindura",
            "Guruve",
            "Mazowe",
            "Mount Darwin",
            "Muzarabani",
            "Rushinga",
            "Shamva",
        ],
    },
    {
        name: "Mashonaland East",
        districts: [
            "Chikomba",
            "Goromonzi",
            "Hwedza",
            "Marondera",
            "Mudzi",
            "Murehwa",
            "Mutoko",
            "Seke",
            "UMP",
        ],
    },
    {
        name: "Mashonaland West",
        districts: [
            "Chegutu",
            "Hurungwe",
            "Kadoma",
            "Kariba",
            "Makonde",
            "Mhondoro-Ngezi",
            "Sanyati",
            "Zvimba",
        ],
    },
    {
        name: "Masvingo",
        districts: [
            "Bikita",
            "Chiredzi",
            "Chivi",
            "Gutu",
            "Masvingo",
            "Mwenezi",
            "Zaka",
        ],
    },
    {
        name: "Matabeleland North",
        districts: [
            "Binga",
            "Bubi",
            "Hwange",
            "Lupane",
            "Nkayi",
            "Tsholotsho",
            "Umguza",
        ],
    },
    {
        name: "Matabeleland South",
        districts: [
            "Beitbridge",
            "Bulilima",
            "Gwanda",
            "Insiza",
            "Mangwe",
            "Matobo",
            "Umzingwane",
        ],
    },
    {
        name: "Midlands",
        districts: [
            "Chirumhanzu",
            "Gokwe North",
            "Gokwe South",
            "Gweru",
            "Kwekwe",
            "Mberengwa",
            "Shurugwi",
            "Zvishavane",
        ],
    },
];

// Crop options available in Zimbabwe
export const cropOptions = [
    { id: "maize", name: "Maize", icon: "Wheat" },
    { id: "tobacco", name: "Tobacco", icon: "Leaf" },
    { id: "cotton", name: "Cotton", icon: "Sprout" },
    { id: "wheat", name: "Wheat", icon: "Wheat" },
    { id: "sorghum", name: "Sorghum", icon: "Sprout" },
    { id: "groundnuts", name: "Groundnuts", icon: "Sprout" },
    { id: "soybeans", name: "Soybeans", icon: "Leaf" },
    { id: "sunflower", name: "Sunflower", icon: "Sprout" },
    { id: "vegetables", name: "Vegetables", icon: "Leaf" },
    { id: "fruits", name: "Fruits", icon: "Sprout" },
];

// Livestock options
export const livestockOptions = [
    { id: "cattle", name: "Cattle", icon: "Beef" },
    { id: "poultry", name: "Poultry", icon: "Bird" },
    { id: "goats", name: "Goats", icon: "Activity" },
    { id: "sheep", name: "Sheep", icon: "Cloud" },
    { id: "pigs", name: "Pigs", icon: "Piggy" },
    { id: "rabbits", name: "Rabbits", icon: "Rabbit" },
];

export type FarmingType = "crops" | "livestock" | "both";
