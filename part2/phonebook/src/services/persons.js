import axios from 'axios'

const baseUrl = 'http://localhost:3001/persons'

const getAll = () => {
    console.log('Fetching all persons from the server...')
    return axios.get(baseUrl).then(res => res.data)
}

const create = (newPerson) => {
    console.log('Creating a new person on the server...', newPerson)
    return axios.post(baseUrl, newPerson).then(res => res.data)
}

const deletePerson = (id) => {
    console.log('Deleting a person from the server...', id)
    return axios.delete(`${baseUrl}/${id}`)
}

const update = (id, updatedPerson) => {
    console.log('Updating a person on the server...', id, updatedPerson)
    return axios.put(`${baseUrl}/${id}`, updatedPerson).then(res => res.data)
}

export default { getAll, create, deletePerson, update }
