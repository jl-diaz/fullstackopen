import axios from 'axios'

const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/'

const getCountry = (name) => {
    const request = axios.get(`${baseUrl}api/name/${name.toLowerCase()}`)
    return request.then(response => response.data)
}

const getAll = () => {
    const request = axios.get(`${baseUrl}api/all`)
    return request.then(response => response.data)
}

export default { getCountry, getAll } 