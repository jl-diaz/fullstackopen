import { useState, useEffect } from 'react'
import './App.css'
import countriesService from './services/countries'
import InfoCountries from './components/Countries'

function App() {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)
  
  useEffect(() => {
    countriesService
      .getAll()
      .then(data => setCountries(data))
  }, [])

  const handleFilterChange = (event) => {
    const value = event.target.value
    setFilter(value)
    setSelectedCountry(null)
  }

  const countriesToShow = filter === ''
    ? []
    : countries.filter(country => country.name.common.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div className="App">
      <p>find countries </p><input type="text" value={filter} onChange={handleFilterChange} />
      <InfoCountries countries={countriesToShow} selectedCountry={selectedCountry} setSelectedCountry={setSelectedCountry} />
    </div>
  )
}

export default App
