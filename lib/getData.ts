"use server"
import {WeatherData} from "@/types/WeatherData";

const apiKey = process.env.WEATHER_API_KEY;

export async function getWeather(city: string){

    if (!apiKey) {
        throw new Error("API key not configured");
    }

    try {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=${apiKey}&contentType=json`;
        const response = await fetch(url);

        if (!response.ok) {
            console.error("Weather API returned error:", response.status, response.statusText);
            return null;
        }

        const data = await response.json();

        return {
            location: data.resolvedAddress,
            temperature: data.currentConditions.temp,
            conditions: data.currentConditions.conditions,
            humidity: data.currentConditions.humidity,
            windSpeed: data.currentConditions.windspeed,
        };
    } catch (error) {
        return null;
    }
}