import { useState, useEffect } from 'react'
import weatherService from '../services/weather'

const showCountry = ({ country }) => {
    const [weather, setWeather] = useState(null)
    const capital = country.capital?.[0]

    useEffect(() => {
        if (!capital) return
        weatherService
            .getWeather(capital)
            .then(data => setWeather(data))
            .catch(error => console.error('Error fetching weather:', error))
    }, [capital])

        return (
            <div>
                <h1>{country.name.common}</h1> 
                <p>Capital: {country.capital}</p>
                <p>Area: {country.area}</p>
                <h3>Languages:</h3>
                <ul>
                    {Object.values(country.languages).map((language) => (
                        <li key={language}>{language}</li>
                    ))}
                </ul>
                <img src={country.flags.svg} alt={`Flag of ${country.name.common}`} />
                {weather && (
                    <div>
                        <h2>Weather in {capital}</h2>
                        <p>Temperature {weather.main.temp} Celsius</p>
                        <img
                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                            alt={weather.weather[0].description}
                        />
                        <p>Wind {weather.wind.speed} m/s</p>
                    </div>
                )}
            </div>
        )
}

export default showCountry