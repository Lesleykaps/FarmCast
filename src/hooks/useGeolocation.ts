import { useState, useEffect, useCallback } from "react";

export interface GeolocationState {
    latitude: number | null;
    longitude: number | null;
    error: string | null;
    isLoading: boolean;
}

// Default coordinates: Harare, Zimbabwe
const DEFAULT_LATITUDE = -17.8292;
const DEFAULT_LONGITUDE = 31.0522;

export const useGeolocation = () => {
    const [state, setState] = useState<GeolocationState>({
        latitude: null,
        longitude: null,
        error: null,
        isLoading: true,
    });

    const getLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setState({
                latitude: DEFAULT_LATITUDE,
                longitude: DEFAULT_LONGITUDE,
                error: "Geolocation not supported. Using default location.",
                isLoading: false,
            });
            return;
        }

        setState((prev) => ({ ...prev, isLoading: true }));

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setState({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    error: null,
                    isLoading: false,
                });
            },
            (error) => {
                let errorMessage = "Unable to get location";
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = "Location permission denied. Using default location.";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = "Location unavailable. Using default location.";
                        break;
                    case error.TIMEOUT:
                        errorMessage = "Location request timed out. Using default location.";
                        break;
                }
                setState({
                    latitude: DEFAULT_LATITUDE,
                    longitude: DEFAULT_LONGITUDE,
                    error: errorMessage,
                    isLoading: false,
                });
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000, // Cache for 5 minutes
            }
        );
    }, []);

    useEffect(() => {
        getLocation();
    }, [getLocation]);

    const setManualLocation = useCallback((lat: number, lon: number) => {
        setState({
            latitude: lat,
            longitude: lon,
            error: null,
            isLoading: false,
        });
    }, []);

    return {
        ...state,
        refresh: getLocation,
        setManualLocation,
        DEFAULT_LATITUDE,
        DEFAULT_LONGITUDE,
    };
};

export default useGeolocation;
