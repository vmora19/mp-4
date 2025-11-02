import Link from "next/link";
import Image from "next/image";
import {getWeather} from "@/lib/getData";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WeatherMain from "@/components/WeatherMain";

export default async function LosAngeles() {
    const weather = await getWeather("Los Angeles");

    return (
        <div>
            <Header/>
            <WeatherMain>
                <div style={{ 
                backgroundColor: "#22223b", 
                color: "white", 
                textAlign: "center", 
                width: "60%",
                margin: "auto",
                padding: "5% 0",
                }}>
                    <h1 style={{ 
                textAlign: "center",
                fontVariantCaps: "small-caps",
                fontSize: "calc(4px + 2vw)", 
                }}>
                    Los Angeles' Weather
                    </h1>

                    <Image 
                            src="/los-angeles.jpeg"
                            alt="los angeles skyline"
                            width={700}
                            height={700}
                            style={{
                              display: "block",
                              margin: "20px auto",  
                              borderRadius: "12px",
                              objectFit: "cover",
                            }}
                    />

                    {!weather ? (
                    <div>
                        Unable to fetch weather data. Please try again later.
                    </div>
                    ) : (
                    <div>
                        <p><strong>Location:</strong> {weather.location}</p>
                        <p><strong>Temperature:</strong> {weather.temperature}°F</p>
                        <p><strong>Conditions:</strong> {weather.conditions}</p>
                        <p><strong>Humidity:</strong> {weather.humidity}%</p>
                        <p><strong>Wind Speed:</strong> {weather.windSpeed} mph</p>
                    </div>
                    )} 
                </div>
               
            </WeatherMain>
            
            <Footer/>
        </div>
    );
}