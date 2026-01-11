import { useQuery } from "@tanstack/react-query";
import { fetchWeatherData, WeatherData } from "@/services/weatherApi";

interface UseWeatherOptions {
    enabled?: boolean;
    refetchInterval?: number;
}

export const useWeather = (
    latitude: number | null,
    longitude: number | null,
    options: UseWeatherOptions = {}
) => {
    const { enabled = true, refetchInterval = 1000 * 60 * 5 } = options; // Default: refetch every 5 minutes

    return useQuery<WeatherData, Error>({
        queryKey: ["weather", latitude, longitude],
        queryFn: () => fetchWeatherData(latitude!, longitude!),
        enabled: enabled && latitude !== null && longitude !== null,
        staleTime: 1000 * 60 * 5, // Consider data stale after 5 minutes
        gcTime: 1000 * 60 * 30, // Keep in cache for 30 minutes
        refetchInterval,
        retry: 3,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    });
};

export default useWeather;
