import mongoose from 'mongoose'; //La importante
import dns from 'node:dns'; 
dns.setServers(['8.8.8.8', '1.1.1.1']);

//Comprobar que se ha pasado la contraseña como argumento al ejecutar el script
if (process.argv.length<3) {
    console.log('give password as argument')
    process.exit(1)
}

//Declaración de variables para la conexión a la base de datos
const password = process.argv[2]
const url =`mongodb+srv://diaz_jl:${password}@fullstackopen.rwui4fv.mongodb.net/phonebookApp?retryWrites=true&w=majority`

//Conexión a la base de datos
mongoose.set('strictQuery',false)
mongoose.connect(url)

//Definición del esquema y modelo de datos
const personSchema = new mongoose.Schema({
    namePerson: String,
    numberPhone: String,
})

const Person = mongoose.model('Person', personSchema)

if (process.argv.length>4) {
    //Creación de una nueva nota y guardado en la base de datos
    const person = new Person({
        namePerson: process.argv[3],
        numberPhone: process.argv[4],
    })
        
    person.save().then(result => {
        console.log(`added ${process.argv[3]} number ${process.argv[4]} to phonebook`)
        mongoose.connection.close()
    })
}

if (process.argv.length<4) {
    //Busqueda de todas las personas
    Person
        .find({})
        .then(persons => {
            persons.forEach(person => {
            console.log(person)
        })
        mongoose.connection.close()
    })
}