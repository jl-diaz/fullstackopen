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
const url =`mongodb+srv://diaz_jl:${password}@fullstackopen.rwui4fv.mongodb.net/noteApp?retryWrites=true&w=majority`

//Conexión a la base de datos
mongoose.set('strictQuery',false)
mongoose.connect(url)

//Definición del esquema y modelo de datos
const noteSchema = new mongoose.Schema({
    content: String,
    important: Boolean,
})

const Note = mongoose.model('Note', noteSchema)

/* Creacion de Nota 

//Creación de una nueva nota y guardado en la base de datos
const note = new Note({
    content: 'HTML is easy',
    important: true,
})
    
note.save().then(result => {
    console.log('note saved!')
    mongoose.connection.close()
})

*/

Note.find({}).then(result => {
    result.forEach(note => {
        console.log(note)
    })
    mongoose.connection.close()
})