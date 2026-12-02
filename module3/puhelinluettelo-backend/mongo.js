
const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://villehakoniemi7_db_user:${encodeURIComponent(password)}@cluster0.cjc8jp1.mongodb.net/phonebook`

mongoose.set('strictQuery', false)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

mongoose.connect(url, { family: 4 })
  .then(() => {
    if (process.argv.length === 3) {
      return Person.find({}).then(persons => {
        console.log('phonebook:')

        persons.forEach(person => {
          console.log(person.name, person.number)
        })
      })
    }

    if (process.argv.length === 5) {
      const person = new Person({
        name: process.argv[3],
        number: process.argv[4],
      })

      return person.save().then(() => {
        console.log(`added ${person.name} number ${person.number} to phonebook`)
      })
    }

    console.log('Use: node mongo.js password [name number]')
  })
  .then(() => {
    mongoose.connection.close()
  })
  .catch(error => {
    console.error('Error:', error.message)
    mongoose.connection.close()
  })
