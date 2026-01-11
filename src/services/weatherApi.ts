// Weather API Service using Open-Meteo
// Documentation: https://open-meteo.com/en/docs

export interface CurrentWeather {
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    windSpeed: number;
    windDirection: number;
    precipitation: number;
    weatherCode: number;
    isDay: boolean;
    uvIndex: number;
}

export interface DailyForecast {
    date: Date;
    weatherCode: number;
    temperatureMax: number;
    temperatureMin: number;
    precipitationProbability: number;
    precipitationSum: number;
    sunrise: string;
    sunset: string;
}

export interface HourlyForecast {
    time: Date;
    temperature: number;
    precipitation: number;
    precipitationProbability: number;
    weatherCode: number;
}

export interface WeatherData {
    current: CurrentWeather;
    daily: DailyForecast[];
    hourly: HourlyForecast[];
    timezone: string;
    location: {
        latitude: number;
        longitude: number;
    };
}

// WMO Weather interpretation codes
// https://open-meteo.com/en/docs#weathervariables
export const WEATHER_CODES: Record<number, { description: string; icon: string }> = {
    0: { description: "Clear sky", icon: "sun" },
    1: { description: "Mainly clear", icon: "sun" },
    2: { description: "Partly cloudy", icon: "cloud-sun" },
    3: { description: "Overcast", icon: "cloud" },
    45: { description: "Fog", icon: "cloud-fog" },
    48: { description: "Depositing rime fog", icon: "cloud-fog" },
    51: { description: "Light drizzle", icon: "cloud-drizzle" },
    53: { description: "Moderate drizzle", icon: "cloud-drizzle" },
    55: { description: "Dense drizzle", icon: "cloud-drizzle" },
    56: { description: "Light freezing drizzle", icon: "cloud-drizzle" },
    57: { description: "Dense freezing drizzle", icon: "cloud-drizzle" },
    61: { description: "Slight rain", icon: "cloud-rain" },
    63: { description: "Moderate rain", icon: "cloud-rain" },
    65: { description: "Heavy rain", icon: "cloud-rain" },
    66: { description: "Light freezing rain", icon: "cloud-rain" },
    67: { description: "Heavy freezing rain", icon: "cloud-rain" },
    71: { description: "Slight snow", icon: "snowflake" },
    73: { description: "Moderate snow", icon: "snowflake" },
    75: { description: "Heavy snow", icon: "snowflake" },
    77: { description: "Snow grains", icon: "snowflake" },
    80: { description: "Slight rain showers", icon: "cloud-rain" },
    81: { description: "Moderate rain showers", icon: "cloud-rain" },
    82: { description: "Violent rain showers", icon: "cloud-rain" },
    85: { description: "Slight snow showers", icon: "snowflake" },
    86: { description: "Heavy snow showers", icon: "snowflake" },
    95: { description: "Thunderstorm", icon: "cloud-lightning" },
    96: { description: "Thunderstorm with slight hail", icon: "cloud-lightning" },
    99: { description: "Thunderstorm with heavy hail", icon: "cloud-lightning" },
};

export const fetchWeatherData = async (
    latitude: number,
    longitude: number
): Promise<WeatherData> => {
    const baseUrl = "https://api.open-meteo.com/v1/forecast";

    const params = new URLSearchParams({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        // Current weather
        current: [
            "temperature_2m",
            "apparent_temperature",
            "relative_humidity_2m",
            "precipitation",
            "weather_code",
            "wind_speed_10m",
            "wind_direction_10m",
            "is_day",
            "uv_index",
        ].join(","),
        // Hourly forecast (next 24 hours)
        hourly: [
            "temperature_2m",
            "precipitation",
            "precipitation_probability",
            "weather_code",
        ].join(","),
        // Daily forecast (7 days)
        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_sum",
            "precipitation_probability_max",
            "sunrise",
            "sunset",
        ].join(","),
        timezone: "auto",
        forecast_days: "7",
    });

    const response = await fetch(`${baseUrl}?${params}`);

    if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();

    // Transform the response into our format
    const weatherData: WeatherData = {
        current: {
            temperature: Math.round(data.current.temperature_2m),
            apparentTemperature: Math.round(data.current.apparent_temperature),
            humidity: data.current.relative_humidity_2m,
            windSpeed: Math.round(data.current.wind_speed_10m),
            windDirection: data.current.wind_direction_10m,
            precipitation: data.current.precipitation,
            weatherCode: data.current.weather_code,
            isDay: data.current.is_day === 1,
            uvIndex: data.current.uv_index || 0,
        },
        daily: data.daily.time.map((date: string, index: number) => ({
            date: new Date(date),
            weatherCode: data.daily.weather_code[index],
            temperatureMax: Math.round(data.daily.temperature_2m_max[index]),
            temperatureMin: Math.round(data.daily.temperature_2m_min[index]),
            precipitationProbability: data.daily.precipitation_probability_max[index] || 0,
            precipitationSum: data.daily.precipitation_sum[index] || 0,
            sunrise: data.daily.sunrise[index],
            sunset: data.daily.sunset[index],
        })),
        hourly: data.hourly.time.slice(0, 24).map((time: string, index: number) => ({
            time: new Date(time),
            temperature: Math.round(data.hourly.temperature_2m[index]),
            precipitation: data.hourly.precipitation[index] || 0,
            precipitationProbability: data.hourly.precipitation_probability[index] || 0,
            weatherCode: data.hourly.weather_code[index],
        })),
        timezone: data.timezone,
        location: {
            latitude,
            longitude,
        },
    };

    return weatherData;
};

// Helper to get weather icon name based on weather code
export const getWeatherIcon = (weatherCode: number): string => {
    return WEATHER_CODES[weatherCode]?.icon || "cloud";
};

// Helper to get weather description
export const getWeatherDescription = (weatherCode: number): string => {
    return WEATHER_CODES[weatherCode]?.description || "Unknown";
};

// Helper to determine planting conditions
export const getPlantingCondition = (weather: CurrentWeather): {
    status: "good" | "moderate" | "poor";
    message: string;
} => {
    // Too hot
    if (weather.temperature > 35) {
        return { status: "poor", message: "Too Hot for Planting" };
    }
    // Too cold
    if (weather.temperature < 10) {
        return { status: "poor", message: "Too Cold for Planting" };
    }
    // Raining
    if (weather.precipitation > 5) {
        return { status: "moderate", message: "Rainy - Wait to Plant" };
    }
    // High wind
    if (weather.windSpeed > 30) {
        return { status: "moderate", message: "Windy Conditions" };
    }
    // Good conditions
    if (weather.temperature >= 18 && weather.temperature <= 30 && weather.precipitation < 2) {
        return { status: "good", message: "Good for Planting" };
    }

    return { status: "moderate", message: "Moderate Conditions" };
};
