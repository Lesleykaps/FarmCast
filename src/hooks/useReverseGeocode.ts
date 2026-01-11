import { useQuery } from "@tanstack/react-query";

interface GeocodingResult {
    name: string;
    admin1?: string; // State/Province
    country: string;
    latitude: number;
    longitude: number;
}

interface NominatimResponse {
    display_name: string;
    address: {
        city?: string;
        town?: string;
        village?: string;
        suburb?: string;
        county?: string;
        state?: string;
        country?: string;
    };
}

const reverseGeocode = async (
    latitude: number,
    longitude: number
): Promise<GeocodingResult> => {
    // Use Nominatim (OpenStreetMap) for reverse geocoding - free, no API key needed
    const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
        {
            headers: {
                "User-Agent": "FarmCast-Weather-App/1.0",
            },
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch location data");
    }

    const data: NominatimResponse = await response.json();

    // Extract the most relevant location name
    const address = data.address;
    const name = address.city || address.town || address.village || address.suburb || address.county || "Unknown";
    const admin1 = address.state || "";
    const country = address.country || "Zimbabwe";

    return {
        name,
        admin1,
        country,
        latitude,
        longitude,
    };
};

export const useReverseGeocode = (
    latitude: number | null,
    longitude: number | null
) => {
    return useQuery({
        queryKey: ["reverseGeocode", latitude, longitude],
        queryFn: () => reverseGeocode(latitude!, longitude!),
        enabled: latitude !== null && longitude !== null,
        staleTime: 1000 * 60 * 60, // Cache for 1 hour (location doesn't change often)
        gcTime: 1000 * 60 * 60 * 24, // Keep in cache for 24 hours
        retry: 2,
    });
};

// Helper to format location string
export const formatLocation = (
    name: string,
    admin1?: string,
    country?: string
): string => {
    const parts = [name, admin1].filter(Boolean);
    return parts.join(", ");
};

export default useReverseGeocode;
