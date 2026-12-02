import ShowCountry from './showCountry'
import { useState } from 'react'

const infoCountries = ({ countries, selectedCountry, setSelectedCountry }) => {
    
    const handleShowCountry = (country) => {
        setSelectedCountry(country)
    }

    if (countries.length === 1) {
        return <ShowCountry country={countries[0]} />
    }
    if (selectedCountry) {
        return <ShowCountry country={selectedCountry} />
    }
    if (countries.length > 10) {
        return <p>Too many matches, specify another filter</p>
    }
    if (countries.length > 1 && countries.length <= 10) {
        return (
            <ul>
                {countries.map((country) => (
                    <li key={country.name.common}>{country.name.common}<button onClick={() => handleShowCountry(country)}>show</button></li>
                ))}
            </ul>
        )
    }
    if (countries.length === 0) {
        return <p>No countries found</p>
    }
}

export default infoCountries