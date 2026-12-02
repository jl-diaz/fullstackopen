import { useState, useEffect } from 'react'
import PersonService from './services/persons'
import Notification from './components/Notification'

const Filter = ({ filter, handleNameFilterChange }) => {
  return (
    <div>
      filter shown with <input value={filter} onChange={handleNameFilterChange} />
    </div>
  )
}

const PersonForm = ({ addPerson, newName, handleNameChange, newNumber, handleNumberChange }) => {
  return (
    <form onSubmit={addPerson}>
      <div>
        name: <input value={newName} onChange={handleNameChange} />
      </div>
      <div>
        number: <input value={newNumber} onChange={handleNumberChange} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

const Person = ({ person, handleDeletePerson }) => {
  return (
    <div>
      {person.name} {person.number} <button onClick={() => handleDeletePerson(person.id)}>delete</button>
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)
  const [typeNotification, setTypeNotification] = useState(null)

  useEffect(() => {
    PersonService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)

    })
  }, [])

  const filteredPersons = persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase()))

  const handleNameFilterChange = (event) => {
    setFilter(event.target.value)
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

//Añadir persona
  const addPerson = (event) => {
    event.preventDefault()
    const newPerson = { name: newName, number: newNumber}
    
    // Verificar si el nombre ya existe en la lista de personas
    if (persons.some(person => person.name === newName)) {
      // Si el nombre ya existe, preguntar al usuario si desea actualizar el número
      if (window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        const personToUpdate = persons.find(person => person.name === newName)
        const updatedPerson = { ...personToUpdate, number: newNumber }
        PersonService
          .update(personToUpdate.id, updatedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(person => person.id !== personToUpdate.id ? person : returnedPerson))
            setNewName('')
            setNewNumber('')

            setNotification(`Updated ${returnedPerson.name}'s number`)
            setTypeNotification('success')
            setTimeout(() => {
              setNotification(null)
              setTypeNotification(null)
            }, 3000)
          })
          .catch(error => {
            setNotification(`Error updating person: ${error.message}`)
            setTypeNotification('error')
            setTimeout(() => {
              setNotification(null)
              setTypeNotification(null)
            }, 3000)
            setPersons(persons.filter(person => person.id !== personToUpdate.id))
          })
      }
      return
    }

    if (persons.some(person => person.number === newNumber)) {
      setNotification(`${newNumber} is already added to phonebook`)
      setTypeNotification('error')
      setTimeout(() => {
        setNotification(null)
        setTypeNotification(null)
      }, 3000)
      return
    }

    PersonService
      .create(newPerson)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')

        setNotification(`Added ${returnedPerson.name}`)
        setTypeNotification('success')
        setTimeout(() => {
          setNotification(null)
          setTypeNotification(null)
        }, 3000)
      })
      .catch(error => {
        setNotification(`Error creating person: ${error.message}`)
        setTypeNotification('error')
        setTimeout(() => {
          setNotification(null)
          setTypeNotification(null)
        }, 3000)
      })

  }

//Eliminar persona
  const handleDeletePerson = (id) => {
    const personToDelete = persons.find(person => person.id === id)
    if (window.confirm(`Delete ${personToDelete.name}?`)) {

      PersonService
        .deletePerson(id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== id))
          setNotification(`Deleted ${personToDelete.name}`)
          setTypeNotification('success')
          setTimeout(() => {
            setNotification(null)
            setTypeNotification(null)
          }, 3000)
        })
        .catch(error => {
          setNotification(`Error deleting person: ${error.message}`)
          setTypeNotification('error')
          setTimeout(() => {
            setNotification(null)
            setTypeNotification(null)
          }, 3000)
          setPersons(persons.filter(person => person.id !== id))
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notification} type={typeNotification} />
      <Filter filter={filter} handleNameFilterChange={handleNameFilterChange} />
      <br />
      <h2>Add a new</h2>
      <PersonForm
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />
      <br />
      <h2>Numbers</h2>
      {filteredPersons.map(person => <Person key={person.id} person={person} handleDeletePerson={handleDeletePerson} />)}
    </div>
  )
}

export default App