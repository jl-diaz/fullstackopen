import 'dotenv/config'
import express, { response } from 'express'
import morgan from 'morgan'
import cors from 'cors'
import Person from './models/person.js'

const app = express()
app.use(express.json())
app.use(express.static('dist'))
app.use(cors())

morgan.token('body', (req) => {
    return JSON.stringify(req.body)
})
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

//Obtener la informacion de la agenda
app.get('/info', (req, res, next) => {
    Person.countDocuments({})
        .then(count => {
            res.send(`
                <p>Phonebook has info for ${count} people</p>
                <p>${new Date()}</p>
            `)
        })
        .catch(error => next(error))
})

//Obtener todas las personas
app.get('/api/persons', (req, res, next) => {
    Person
        .find({})
        .then(persons => {
            res.json(persons)
        })
})

//Obtener una persona específica
app.get('/api/persons/:id', (req, res, next) => {
    Person
        .findById(req.params.id)
        .then(person => {
            if (person) {
                res.json(person)
            } else {
                res.status(404).end()
            }
        })
        .catch(error => next(error))
})

//Eliminar una persona por id
app.delete('/api/persons/:id', (req, res, next) => {
    Person.findByIdAndDelete(req.params.id)
        .then(() => {
            res.status(204).end()
        })
        .catch(error => next(error))
})

//Generar un id unico para cada persona
const generateId = () => {
    const newId = Math.floor(Math.random() * 100000)
    return newId
}

//Crear una nueva persona
app.post('/api/persons', (req, res, next) => {
    const body = req.body

    if (!body.name || !body.number) {
        return res.status(400).json({ error: 'Name or number is missing' })
    }

    const person = new Person({
        id: generateId(),
        name: body.name,
        number: body.number
    })

    person
        .save()
        .then(savedPerson => {
            res.status(201).json(savedPerson)
        })

    console.log('New person added: ', person)
})

//Actualizar una persona
app.put('/api/persons/:id', (req, res, next) => {
    const { name, number } = req.body

    const person = {
        name: name,
        number: number,
    }

    Person.findByIdAndUpdate(req.params.id, person, { new: true })
        .then(updatedPerson => {
            res.json(updatedPerson)
        })
        .catch(error => next(error))
})

//Middleware para manejar endpoints desconocidos
const unknownEndpoint = (request, response) => {
    response.status(404).send({ error: 'unknown endpoint' })
}
app.use(unknownEndpoint)

const errorHandler = (error, request, response, next) => {
    console.error(error.message)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    } 

    next(error)
}
app.use(errorHandler)

//Definicion del puerto y arranque del servidor
const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log(`Server corriendo en el puerto: ${PORT}`)
})