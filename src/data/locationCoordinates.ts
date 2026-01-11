// Zimbabwe location coordinates for provinces and districts
// Used to fetch weather data based on user's registered location

export interface LocationCoordinates {
    latitude: number;
    longitude: number;
}

// Province coordinates (approximate center points)
export const provinceCoordinates: Record<string, LocationCoordinates> = {
    "Harare": { latitude: -17.8292, longitude: 31.0522 },
    "Bulawayo": { latitude: -20.1325, longitude: 28.5766 },
    "Manicaland": { latitude: -18.9707, longitude: 32.6709 },
    "Mashonaland Central": { latitude: -16.7644, longitude: 31.0794 },
    "Mashonaland East": { latitude: -18.1873, longitude: 31.5871 },
    "Mashonaland West": { latitude: -17.4851, longitude: 29.7889 },
    "Masvingo": { latitude: -20.0784, longitude: 30.8277 },
    "Matabeleland North": { latitude: -18.5309, longitude: 27.0491 },
    "Matabeleland South": { latitude: -21.0556, longitude: 29.0447 },
    "Midlands": { latitude: -19.0448, longitude: 29.8179 },
};

// District coordinates (approximate center points)
export const districtCoordinates: Record<string, LocationCoordinates> = {
    // Harare
    "Harare Urban": { latitude: -17.8292, longitude: 31.0522 },
    "Harare Rural": { latitude: -17.7500, longitude: 31.0000 },
    "Chitungwiza": { latitude: -18.0127, longitude: 31.0755 },
    "Epworth": { latitude: -17.8894, longitude: 31.1436 },

    // Bulawayo
    "Bulawayo Urban": { latitude: -20.1325, longitude: 28.5766 },
    "Bulawayo Rural": { latitude: -20.2000, longitude: 28.6000 },

    // Manicaland
    "Buhera": { latitude: -19.3167, longitude: 31.8500 },
    "Chimanimani": { latitude: -19.7994, longitude: 32.8700 },
    "Chipinge": { latitude: -20.1878, longitude: 32.6225 },
    "Makoni": { latitude: -18.3667, longitude: 32.1500 },
    "Mutare": { latitude: -18.9707, longitude: 32.6709 },
    "Mutasa": { latitude: -18.5333, longitude: 32.7167 },
    "Nyanga": { latitude: -18.2167, longitude: 32.7500 },

    // Mashonaland Central
    "Bindura": { latitude: -17.3031, longitude: 31.3278 },
    "Guruve": { latitude: -16.6500, longitude: 30.6167 },
    "Mazowe": { latitude: -17.5000, longitude: 31.0333 },
    "Mount Darwin": { latitude: -16.7644, longitude: 31.5833 },
    "Muzarabani": { latitude: -16.3333, longitude: 31.2333 },
    "Rushinga": { latitude: -16.6667, longitude: 32.3333 },
    "Shamva": { latitude: -17.3167, longitude: 31.5667 },

    // Mashonaland East
    "Chikomba": { latitude: -18.8833, longitude: 31.0833 },
    "Goromonzi": { latitude: -17.7500, longitude: 31.4333 },
    "Hwedza": { latitude: -18.6333, longitude: 31.6500 },
    "Marondera": { latitude: -18.1873, longitude: 31.5871 },
    "Mudzi": { latitude: -16.8667, longitude: 32.6333 },
    "Murehwa": { latitude: -17.6333, longitude: 31.7833 },
    "Mutoko": { latitude: -17.3833, longitude: 32.2167 },
    "Seke": { latitude: -17.9667, longitude: 31.1833 },
    "UMP": { latitude: -17.0833, longitude: 32.0333 },

    // Mashonaland West
    "Chegutu": { latitude: -18.1333, longitude: 30.1333 },
    "Hurungwe": { latitude: -16.6167, longitude: 29.2500 },
    "Kadoma": { latitude: -18.3344, longitude: 29.9122 },
    "Kariba": { latitude: -16.5178, longitude: 28.8000 },
    "Makonde": { latitude: -17.3500, longitude: 30.2000 },
    "Mhondoro-Ngezi": { latitude: -18.4167, longitude: 30.0000 },
    "Sanyati": { latitude: -18.0833, longitude: 29.2167 },
    "Zvimba": { latitude: -17.6167, longitude: 30.1500 },

    // Masvingo
    "Bikita": { latitude: -19.9667, longitude: 31.6000 },
    "Chiredzi": { latitude: -21.0500, longitude: 31.6667 },
    "Chivi": { latitude: -20.4833, longitude: 30.4167 },
    "Gutu": { latitude: -19.7167, longitude: 31.0000 },
    "Masvingo": { latitude: -20.0784, longitude: 30.8277 },
    "Mwenezi": { latitude: -21.4667, longitude: 30.5000 },
    "Zaka": { latitude: -20.3333, longitude: 31.4333 },

    // Matabeleland North
    "Binga": { latitude: -17.6167, longitude: 27.3500 },
    "Bubi": { latitude: -19.7167, longitude: 28.0833 },
    "Hwange": { latitude: -18.3667, longitude: 25.9833 },
    "Lupane": { latitude: -18.9333, longitude: 27.8000 },
    "Nkayi": { latitude: -19.0000, longitude: 28.9000 },
    "Tsholotsho": { latitude: -19.7667, longitude: 27.7500 },
    "Umguza": { latitude: -19.8333, longitude: 28.3833 },

    // Matabeleland South
    "Beitbridge": { latitude: -22.2167, longitude: 30.0000 },
    "Bulilima": { latitude: -20.5500, longitude: 27.4333 },
    "Gwanda": { latitude: -20.9333, longitude: 29.0000 },
    "Insiza": { latitude: -20.1500, longitude: 29.4667 },
    "Mangwe": { latitude: -20.7167, longitude: 27.6500 },
    "Matobo": { latitude: -20.4000, longitude: 28.5167 },
    "Umzingwane": { latitude: -20.4667, longitude: 28.9000 },

    // Midlands
    "Chirumhanzu": { latitude: -19.5500, longitude: 30.3667 },
    "Gokwe North": { latitude: -17.8500, longitude: 28.3167 },
    "Gokwe South": { latitude: -18.2000, longitude: 28.9333 },
    "Gweru": { latitude: -19.4500, longitude: 29.8167 },
    "Kwekwe": { latitude: -18.9281, longitude: 29.8142 },
    "Mberengwa": { latitude: -20.2000, longitude: 29.5000 },
    "Shurugwi": { latitude: -19.6667, longitude: 30.0167 },
    "Zvishavane": { latitude: -20.3333, longitude: 30.0500 },
};

// Get coordinates for a given province and district
export function getLocationCoordinates(
    province: string | undefined,
    district: string | undefined
): LocationCoordinates {
    // Default to Harare if no location specified
    const defaultLocation = { latitude: -17.8292, longitude: 31.0522 };

    // Try district first (more specific)
    if (district && districtCoordinates[district]) {
        return districtCoordinates[district];
    }

    // Fall back to province
    if (province && provinceCoordinates[province]) {
        return provinceCoordinates[province];
    }

    return defaultLocation;
}
