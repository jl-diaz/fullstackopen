import express from 'express'
import morgan from 'morgan'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(express.static('dist'))
app.use(cors())

morgan.token('body', (req) => {
    return JSON.stringify(req.body)
})
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

//Datos de ejemplo para la agenda
let persons = [
    { 
        "id": 1,
        "name": "Arto Hellas", 
        "number": "040-123456"
    },
    { 
        "id": 2,
        "name": "Ada Lovelace", 
        "number": "39-44-5323523"
    },
    { 
        "id": 3,
        "name": "Dan Abramov", 
        "number": "12-43-234345"
    },
    { 
        "id": 4,
        "name": "Mary Poppendieck", 
        "number": "39-23-6423122"
    }
]

//Obtener la informacion de la agenda
app.get('/info', (req, res) => {
    const info = `
        <p>Phonebook has info for ${persons.length} people</p>
        <br />
        <p>${new Date()}</p> `
    res.send(info)
})

//Obtener todas las personas
app.get('/api/persons', (req, res) => {
    console.log('Persons: ', persons)
    res.json(persons)
})

//Obtener una persona específica
app.get('/api/persons/:id', (req, res) => {
    const id = Number(req.params.id)
    const person = persons.find(person => person.id === id)

    if (person) {
        res.json(person)
    } else {
        res.status(404).end()
    }

    console.log(`Person with id ${id} has been requested`)
    console.log('Person: ', person)
})

//Eliminar una persona por id
app.delete('/api/persons/:id', (req, res) => {
    const id = Number(req.params.id)
    persons = persons.filter(person => person.id !== id)
    res.status(204).end()
    console.log(`Person with id ${id} has been deleted`)
})

//Generar un id unico para cada persona
const generateId = () => {
    const newId = Math.floor(Math.random() * 100000)
    return newId
}

//Crear una nueva persona
app.post('/api/persons', (req, res) => {
    const body = req.body

    if (!body.name || !body.number) {
        return res.status(400).json({ error: 'Name or number is missing' })
    }

    if (persons.find(person => person.name === body.name)) {
        return res.status(400).json({ error: 'Name must be unique' })
    }

    if (persons.find(person => person.number === body.number)) {
        return res.status(400).json({ error: 'Number must be unique' })
    }

    const newPerson = {
        id: generateId(),
        name: body.name,
        number: body.number
    }

    persons = persons.concat(newPerson)
    res.status(201).json(newPerson)
    console.log('New person added: ', newPerson)
})

//Middleware para manejar endpoints desconocidos
const unknownEndpoint = (request, response) => {
    response.status(404).send({ error: 'unknown endpoint' })
}
app.use(unknownEndpoint)

//Definicion del puerto y arranque del servidor
const PORT = process.env.PORT || 3001
app.listen(PORT, ()=>{
    console.log(`Server corriendo en el puerto: ${PORT}`)
})